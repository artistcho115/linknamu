# 링크나무 (Linknamu)

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스.

## 기술 스택

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- MongoDB Atlas (링크 클릭 수 저장)
- Vercel (배포)

## 시작하기

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
#    .env.local.example 을 참고해 .env.local 에 MONGODB_URI 를 입력
#    (미입력 시에도 앱은 실행되며 클릭 수만 0으로 표시됨)

# 3. 개발 서버 실행
npm run dev
```

## 클릭 수 집계

- 링크 카드를 클릭하면 `POST /api/click/[id]` 가 호출되어 MongoDB `clicks` 컬렉션에 클릭 수가 누적됩니다.
- 카드가 열릴 때 `GET /api/click/[id]` 로 현재 클릭 수를 가져옵니다.
- MongoDB 가 설정되지 않으면 집계 없이 링크 이동만 동작합니다.

## 배포

Vercel 에 push 하면 바로 배포됩니다. Vercel 프로젝트 설정에 `MONGODB_URI` 환경 변수를 등록하세요.