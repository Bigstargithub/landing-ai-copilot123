# AI 창업 코파일럿 랜딩페이지

초보 창업자를 위한 AI 기반 사업 가이드 랜딩페이지입니다.

## 🚀 프로젝트 소개

이 프로젝트는 창업을 준비하는 초보 창업자들에게 AI 기반 사업 가이드를 제공하는 서비스의 랜딩페이지입니다.

### 주요 기능

- **Hero 섹션**: 문제 공감과 가치 제안
- **Features 섹션**: 빠른 방향 설정, 무료/저비용 검증, 창업 로드맵 제공
- **CTA 폼**: Google Sheets 연동 리드 수집 폼
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 최적화

## 🛠️ 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (권장)

## 📦 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

`.env.local.example` 파일을 참고하여 `.env.local` 파일을 생성하세요:

```bash
cp .env.local.example .env.local
```

`.env.local` 파일에 Google Sheets Web App URL을 입력하세요:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

**Google Sheets 연동 설정 방법은 [`docs/GOOGLE_SHEETS_SETUP.md`](./docs/GOOGLE_SHEETS_SETUP.md)를 참고하세요.**

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## 📁 프로젝트 구조

```
AI_business_copilot/
├── app/
│   ├── components/
│   │   ├── Hero.tsx          # Hero 섹션
│   │   ├── Features.tsx      # Features/Value 섹션
│   │   └── CTAForm.tsx       # Google Sheets 연동 폼
│   ├── globals.css           # 글로벌 스타일
│   ├── layout.tsx            # 루트 레이아웃
│   └── page.tsx              # 메인 페이지
├── public/
│   └── logo.svg              # 로고 파일
├── docs/
│   └── GOOGLE_SHEETS_SETUP.md # Google Sheets 설정 가이드
├── .cursorrules              # 프로젝트 규칙
├── AGENTS.md                 # AI 에이전트 정의
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🎨 디자인 원칙

- **깔끔하고 집중도 높은 단일 페이지**: 사용자가 한눈에 이해할 수 있는 구조
- **충분한 여백과 대비**: 가독성을 높이는 디자인
- **모바일 우선 반응형**: 모든 디바이스에서 최적화된 경험
- **간결하고 따뜻한 한국어**: 누구나 이해할 수 있는 표현

## 🔧 커스터마이징

### 로고 변경

`public/logo.svg` 파일을 원하는 로고로 교체하세요.

### 색상 변경

`tailwind.config.ts`와 `app/globals.css`에서 색상을 커스터마이징할 수 있습니다.

### 콘텐츠 수정

각 컴포넌트 파일(`app/components/`)에서 텍스트와 내용을 수정할 수 있습니다.

## 🚀 배포

### Vercel 배포 (권장)

1. [Vercel](https://vercel.com)에 가입
2. GitHub 저장소 연결
3. 환경변수 설정 (`NEXT_PUBLIC_GOOGLE_SHEETS_URL`)
4. 배포 버튼 클릭

### 기타 플랫폼

Next.js는 다양한 플랫폼에 배포할 수 있습니다:
- Netlify
- AWS Amplify
- Google Cloud Platform
- 자체 서버 (Node.js)

## 📝 라이선스

이 프로젝트는 개인 및 상업적 용도로 자유롭게 사용할 수 있습니다.

## 🤝 기여

이슈와 풀 리퀘스트는 언제나 환영합니다!

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

