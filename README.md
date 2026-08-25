# BluePeach Log

Notion을 CMS로 사용하고 Next.js로 만드는 개인 개발/TIL 블로그입니다.

현재 개발 중인 프로젝트이며, 기능이 추가될 때마다 README도 함께 업데이트할 예정입니다.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Notion API

## Current Features

- Notion API 연결
- `Public` 게시글 목록 조회
- slug 기반 게시글 상세 조회
- Notion 본문 block 렌더링
- Rich Text 렌더링

현재 지원 중인 Notion block:

- Paragraph
- Heading
- Bulleted List
- Numbered List
- Code
- Quote
- Divider
- Image

## Getting Started

### 1. Clone

```bash
git clone https://github.com/<YOUR_GITHUB_ID>/bluepeach-log.git
cd bluepeach-log
```

### 2. Install

```bash
npm install
```

### 3. Environment Variables

프로젝트 루트에 `.env.local` 파일을 생성합니다.

```env
NOTION_TOKEN=your_notion_integration_token
NOTION_DATA_SOURCE_ID=your_notion_data_source_id
```

`.env.local`은 Git에 커밋하지 않습니다.

### 4. Run

```bash
npm run dev
```

브라우저에서:

```text
http://localhost:3000
```

## Git Branch

개발은 `dev` 브랜치에서 진행하고, 안정된 기능은 Pull Request를 통해 `main`에 병합합니다.

```text
dev
 ↓
Pull Request
 ↓
main
```

## Status

현재 개발 중입니다.
