"""브런치 글 페이지(HTML) -> Jekyll 마크다운 글.

사용: python3 -I convert.py <post.html> <slug> <site_dir>
이미지는 site_dir/assets/img/brunch/<글번호>/ 에 내려받는다.
"""
import sys, json, os, datetime, html, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from brunchlib import load

src, slug, site = sys.argv[1], sys.argv[2], sys.argv[3]
a = load(src)
c = json.loads(a['content'])
no = a['no']
img_dir = os.path.join(site, 'assets', 'img', 'brunch', str(no))


def inline(nodes):
    out = []
    for n in nodes or []:
        t = n.get('type')
        if t == 'br':
            out.append('  \n')
        elif 'text' in n and not n.get('data'):
            out.append(n['text'])
        else:
            inner = inline(n.get('data'))
            if n.get('styleType') == 'bold' and inner.strip():
                lead = inner[:len(inner) - len(inner.lstrip())]
                trail = inner[len(inner.rstrip()):]
                inner = f"{lead}**{inner.strip()}**{trail}"
            if n.get('url') and t != 'img':
                inner = f"[{inner}]({n['url']})"
            out.append(inner)
    return ''.join(out)


def get_img(url, i):
    os.makedirs(img_dir, exist_ok=True)
    url = url.replace('http://', 'https://', 1) if url.startswith('http://t1.') else url
    ext = os.path.splitext(url.split('?')[0])[1].lower() or '.jpg'
    name = f"{i:02d}{ext}"
    path = os.path.join(img_dir, name)
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=30) as r, open(path, 'wb') as f:
            f.write(r.read())
    return f"/assets/img/brunch/{no}/{name}"


blocks, img_i, first_img, plain = [], 0, None, []
brunch_link = f"https://brunch.co.kr/@ef128b77eb74426/{no}"
for b in c['body']:
    t = b.get('type')
    if t == 'img':
        img_i += 1
        p = get_img(b['url'], img_i)
        first_img = first_img or p
        cap = (b.get('caption') or '').strip()
        blocks.append(('p', f"![{cap}]({{{{ '{p}' | relative_url }}}})" + (f"\n*{cap}*" if cap else '')))
        continue
    if t == 'hr':
        blocks.append(('p', '---'))
        continue
    if t == 'video':
        cap = html.escape((b.get('caption') or '').strip())
        src = html.escape(b['url'], quote=True)
        blocks.append(('p', f'<figure class="video"><div class="frame"><iframe src="{src}" title="{cap or "영상"}" allowfullscreen loading="lazy"></iframe></div>'
                            f'<figcaption>{cap + " · " if cap else ""}영상이 보이지 않으면 <a href="{brunch_link}">브런치 원문</a>에서 보실 수 있습니다.</figcaption></figure>'))
        continue
    text = inline(b.get('data')).strip()
    if not text.replace('  \n', '').strip():
        continue  # 빈 줄 블록: 단락 간격은 CSS가 맡음
    size = b.get('size')
    if size in ('h2', 'h1'):
        blocks.append(('p', '## ' + text.replace('**', '')))
        continue
    if size == 'h3':
        blocks.append(('p', '### ' + text.replace('**', '')))
        continue
    if t == 'bullet':
        blocks.append(('li', '- ' + text.strip()))
        plain.append(text)
        continue
    if t == 'quotation':
        text = '> ' + text.replace('  \n', '  \n> ')
    blocks.append(('p', text))
    plain.append(text.lstrip('> '))

parts = []
for kind, txt in blocks:
    if kind == 'li' and parts and parts[-1][0] == 'li':
        parts[-1] = ('li', parts[-1][1] + '\n' + txt)
    else:
        parts.append((kind, txt))
blocks = [t for _, t in parts]

pub = datetime.datetime.fromtimestamp(a['publishTime'] / 1000, datetime.timezone(datetime.timedelta(hours=9)))
tags = [k for k in (a.get('articleKeywordNameAsCsv') or '').split(',') if k]
flat = ' '.join(' '.join(x.replace('**', '').split()) for x in plain)
summary = flat
if len(summary) > 130:
    cut = summary[:130].rfind('다.')
    summary = summary[:cut + 2] if cut > 40 else summary[:120].rstrip() + '…'


def q(s):
    return json.dumps(s, ensure_ascii=False)


fm = [
    '---',
    f"title: {q(a['title'])}",
    f"date: {pub.strftime('%Y-%m-%d %H:%M:%S +0900')}",
    f"category: {q(a.get('magazineTitle') or '생각')}",
    f"tags: [{', '.join(q(t) for t in tags)}]",
    f"description: {q(summary)}",
]
if first_img:
    fm.append(f"image: {first_img}")
fm += [f"brunch_url: {brunch_link}", '---', '']

os.makedirs(os.path.join(site, '_posts'), exist_ok=True)
out = os.path.join(site, '_posts', f"{pub.strftime('%Y-%m-%d')}-{slug}.md")
with open(out, 'w', encoding='utf-8') as f:
    f.write('\n'.join(fm) + '\n\n'.join(blocks) + '\n')
print(out, len(blocks), 'blocks', img_i, 'images')
