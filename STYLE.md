# 글쓰기·삽화 규칙 (정본)

블로그 「김박사의 생각들」 글을 쓰거나 고칠 때 이 문서 하나를 따른다. 예약 작업 '블로그 글 작성·발행'이 매번 읽는 규칙 정본이다(2026-11-30 만듦). 규칙을 바꿀 때는 이 파일만 고친다.

## 1. 어디에 무엇이 있나

| 무엇 | 어디 | 층 |
|---|---|---|
| 글감 | 오늘의 브리핑 db `topics` (https://claude.ai/artifact/KBHhsNgvMr5osWFEFjVSoH). '오늘의 할 일' 작업만 쓴다. 블로그 작업은 읽기만 한다 | 가공층 |
| 근거 문장 | 같은 db `insights` (글감의 insightIds) | 산출물 |
| 승인 전 초안과 진행 상태 | 같은 db `blog` (문서 id = 글감 id). 블로그 작업만 쓴다 | 가공층(발행 전 초안의 정본) |
| 승인 질문 | 확인함 db `inbox` (https://claude.ai/artifact/JvZhaKdXUFVcW7ZX6VdoJ9), kind question, source "블로그 초안" | 대기 구역 |
| 발행된 글 | 이 저장소 `_posts/`, 삽화는 `assets/img/posts/` | 가공층(발행된 글의 정본) |
| 블로그 사이트, 인사이트 탭 화면 | https://theload.github.io/Dr.Kim/ , 오늘의 브리핑 인사이트 탭 | 산출물 |

저장소는 공개이므로 승인 전 초안을 저장소에 커밋하지 않는다(`_drafts/`는 .gitignore).

## 2. 문체 (브런치 톤, 2026-11-19 케미 지시)

- 최대한 쉽게 쓴다. 짧은 문장, 한 문장에 정보 하나. 너무 많은 내용을 한 문장에 함축하지 않는다.
- 풍부하게 쓴다. 장면과 예시를 넣되 근거 문장에 있는 것만 쓴다.
- 겸손하게 쓴다. "~라고 생각한다", "~인 것 같다", "~했으면 좋겠다".
- 중요한 문장은 **굵게** 한다. 글 하나에 4~7곳.
- 단락 사이에 빈 줄을 넣는다(브런치에 복사해 붙이기 좋게). 단락은 1~3문장.
- 평서문 "~다" 체로 쓴다.
- 줄표(—, –)를 쓰지 않는다. 쉼표나 마침표로 끊는다.
- 소제목은 `## `로 4~6개. 글감 outline을 참고하되 그대로 베끼지 않는다.
- 분량은 한국어 3,000~4,500자.
- 첫 문단은 hook로 시작하되, hook이 근거 문장에 없는 사실(언제, 누가)을 담고 있으면 근거에 맞게 고친다.
- 끝은 단정 대신 다짐이나 질문으로 맺는다.

## 3. 사실과 개인정보

- 글의 사실(숫자, 경력, 일화, 인용)은 글감의 insightIds로 읽은 인사이트의 insight, quote에 있는 것만 쓴다. 기억이나 짐작으로 채우지 않는다. 예전 블로그 글(`_posts/`)에 있는 본인 이력은 써도 된다.
- publicOk가 false인 인사이트는 읽기만 하고 글에 쓰지 않는다.
- 학생, 학부모, 동료, 파트너의 이름과 알아볼 수 있는 단서(학년+과목+사건 조합 등)를 쓰지 않는다. "한 학생", "어느 학부모님"으로 쓴다.
- 글감의 note에 주의 문구가 있으면 따르고, 승인 카드 impact에 그 주의 문구를 그대로 적는다(예: 동료 등장 글은 본인 동의 필요).
- 녹음에 없는데 글을 위해 덧붙인 문장은 카드의 impact에 "덧붙인 문장: …"으로 모두 적는다.
- 예전 글과 이어지면 `{% post_url <파일 이름에서 .md 뺀 것> %}` 링크를 넣는다.

## 4. 머리말

```yaml
---
title: "<제목>"
category: "<글감 series: 어느 교육자의 일기 / 어느 연구자의 일기 / 어느 창업가의 일기>"
tags: ["<2~4개>"]
description: "<목록과 공유 미리보기용 1~2문장>"
image: /assets/img/posts/<slug>.svg
topic_id: <글감 id>
---
```

date는 발행할 때 붙인다. 파일 이름은 `<YYYY-MM-DD>-<slug>.md`, slug는 영어 소문자와 하이픈.

## 5. 삽화

- 글마다 1장, 본문 첫 3~4단락 뒤에 넣고 바로 아래 줄에 `*<한 줄 설명>*`을 단다.
- 사진처럼 보이는 생성 이미지를 쓰지 않는다. `scripts/illustrate`의 rough.js 손그림 선화로 그린다(`npm install` 후 `node sketch.js scenes/<글감 id>.js <out.svg>`).
- 글의 핵심 비유 하나를 사물로 그린다(예: 모래시계, 계단, 다리, 화분). 사람 얼굴, 글자, 숫자, 로고는 그리지 않는다.
- 색은 sketch.js의 PALETTE만 쓴다(먹색 선, 코발트 하나를 주인공 색으로, 모래·잎·하늘색은 보조). 흰 바탕, 1200×675.
- 장면 코드는 blog 문서의 scene 필드에 넣어 다시 그릴 수 있게 한다. 승인 전에는 저장소에 커밋하지 않는다(g01만 첫 예시로 scenes/g01.js가 있음).
- 그린 뒤 PNG로 열어 보고 겹침, 잘림, 엉뚱한 모양이 없는지 확인한다.

## 6. 승인과 발행

- 초안을 만들면 `blog/<글감 id>`에 {topicId, title, slug, status:"승인 대기", markdown, svg, scene(삽화 장면 코드), notes, cardId, round, createdAt, updatedAt, history[]}를 쓰고, 확인함에 question 카드 하나를 올린다.
- 카드: id `blog-<글감 id>-r<round>`, kind question, source "블로그 초안", status 미확인, title "블로그 초안 승인: <제목>", impact(덧붙인 문장, 주의 문구), options [{key:"승인", text:"이대로 발행 대기열에 올리기"}, {key:"반려", text:"이 글감은 블로그에 쓰지 않기"}], links [{label:"초안 읽기 (인사이트 탭)", url:"https://claude.ai/artifact/KBHhsNgvMr5osWFEFjVSoH"}]. 고칠 점은 확인함의 직접 입력으로 받는다.
- 답 처리: 승인 → status "발행 대기", approvedAt. 반려 → status "반려", markdown·svg 지움. 직접 입력 → 메모대로 고쳐 round+1로 새 카드를 올리고 status "승인 대기"(이전 카드는 consumedAt). 답을 읽은 카드에는 consumedAt, consumedNote를 남긴다.
- 예약 작업은 매일 06:41(KST)에 돈다. 06:03은 사용량 창을 여는 Timer reset 작업 자리라 쓰지 않는다.
- 발행: 월요일 실행에서 status "발행 대기" 중 approvedAt이 가장 이른 1편만 `_posts/`와 `assets/img/posts/`에 쓰고 푸시한다. 발행 뒤 사이트 주소가 열리는지 확인하고, `blog/<id>`에 status "발행됨", publishedAt, url을 쓰고 markdown·svg·scene은 지운다(저장소가 정본). 주소가 바로 열리지 않으면 status "발행 확인 필요"로 두고 다음 실행이 다시 확인한다.
- 한 번에 승인 대기 초안은 2편까지. 2편이 차 있으면 새 초안을 쓰지 않는다.
