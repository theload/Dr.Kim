import re,json,html
def dez(v):
    if isinstance(v,list) and len(v)==2 and isinstance(v[0],int):
        t,x=v
        if t==1: return [dez(i) for i in x]
        if t==0 and isinstance(x,dict): return {k:dez(val) for k,val in x.items()}
        return x
    if isinstance(v,dict): return {k:dez(val) for k,val in v.items()}
    return v
def load(path):
    h=open(path,encoding='utf-8').read()
    m=re.search(r'component-export="ArticleProviderWithQuery"[^>]*?props="([^"]*)"',h)
    p={k:dez(v) for k,v in json.loads(html.unescape(m.group(1))).items()}
    return p['article']
