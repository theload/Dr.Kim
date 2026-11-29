# 김박사의 생각들 (개인 블로그)

GitHub Pages가 Jekyll로 자동 빌드하는 블로그입니다. 따로 빌드 설정은 없습니다.

## 구조

```
_posts/            글 (마크다운). 파일 이름: YYYY-MM-DD-영문-주소.md
assets/img/        글에 들어가는 이미지
_layouts/          화면 틀 (default, post)
_includes/         머리, 꼬리, head 태그
assets/css/        디자인 (style.css)
index.html         첫 화면 (최근 글 + 연도별 목록)
tags.html          연재(카테고리)와 키워드 모아 보기
about.md           소개
_config.yml        사이트 이름, 주소(url), 플러그인
```

## 새 글 올리기

1. `_posts/2026-12-07-영문-주소.md` 파일을 만든다.
2. 맨 위에 아래 머리말을 넣고 본문을 쓴다.

```yaml
---
title: "글 제목"
date: 2026-12-07 07:00:00 +0900
category: "어느 교육자의 일기"   # 연재 이름 (어느 교육자의 일기 / 어느 연구자의 일기 / 어느 창업가의 일기 등)
tags: ["교육", "리서치"]
description: "목록과 공유 미리보기에 나오는 한두 문장 요약"
---
```

3. 커밋하고 푸시하면 1~2분 뒤 사이트에 반영된다.

글쓰기 규칙: 짧은 문장, 겸손한 어조, 중요한 문장은 **굵게**, 단락 사이에 빈 줄. 줄표(—)는 쓰지 않는다.

## 브런치 글 옮기기

`scripts/convert.py <브런치 글 html> <영문 주소> .` 로 브런치 글을 마크다운으로 바꾼다. 이미지는 `assets/img/brunch/<글 번호>/`에 내려받는다. 옮긴 글은 머리말에 `brunch_url`이 있어 글 아래에 원문 링크가 붙는다.

## 도메인 연결

1. 도메인을 산다.
2. 저장소 Settings → Pages → Custom domain에 도메인을 넣는다 (CNAME 파일이 생긴다).
3. 도메인 업체 DNS에 GitHub Pages 주소를 연결한다.
4. `_config.yml`의 `url`을 새 도메인으로 바꾼다.
