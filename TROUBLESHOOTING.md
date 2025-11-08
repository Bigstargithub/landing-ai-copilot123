# Google Sheets 연동 문제 해결

## 🚨 증상: 폼 제출 시 Google Sheets에 데이터가 저장되지 않음

## 🔍 원인

Google Apps Script 배포 설정에서 **"액세스 권한"**이 올바르게 설정되지 않았습니다.

## ✅ 해결 방법

### 방법 1: 기존 배포 수정

1. Google Sheets 열기
2. **확장 프로그램** → **Apps Script** 클릭
3. 상단 메뉴에서 **배포** → **배포 관리** 클릭
4. 현재 배포 항목 찾기 (URL이 표시됨)
5. 오른쪽의 ✏️ (연필) 아이콘 클릭
6. **"액세스 권한"** 확인:
   - ❌ 현재: "나만" 또는 다른 설정
   - ✅ 변경: **"모든 사용자"**
7. **배포** 버튼 클릭
8. URL은 그대로 유지됨 (환경변수 변경 불필요)

### 방법 2: 새 배포 생성

기존 배포가 문제가 있다면:

1. Google Sheets → **확장 프로그램** → **Apps Script**
2. **배포** → **새 배포** 클릭
3. **유형 선택** 옆 ⚙️ 클릭 → **웹 앱** 선택
4. 설정:
   - **설명**: "랜딩페이지 폼 v2" (선택사항)
   - **다음 사용자로 실행**: **나**
   - **액세스 권한**: **모든 사용자** ⚠️ **매우 중요!**
5. **배포** 클릭
6. 권한 승인 (이전과 동일)
7. 새로운 **웹 앱 URL** 복사

### 방법 3: 환경변수 업데이트 (새 배포 시)

새 배포를 만든 경우:

```bash
# .env.local 파일 수정
echo 'NEXT_PUBLIC_GOOGLE_SHEETS_URL=새로운_URL' > .env.local
```

그리고 개발 서버 재시작:

```bash
pkill -f "next dev"
npm run dev
```

## 🧪 테스트

### 1. 브라우저 콘솔 확인

1. http://localhost:3000 접속
2. F12 → Console 탭
3. 폼 제출 시 다음 메시지 확인:
   - 🔍 Google Sheets URL
   - 📤 전송 데이터
   - ✅ 응답 받음

### 2. Google Sheets 확인

폼 제출 후 Google Sheets에서:
- 새로운 행이 추가되었는지 확인
- 타임스탬프, 이름, 이메일, 전화번호가 올바른지 확인

## 🔧 추가 디버깅

### Apps Script 실행 로그 확인

1. Apps Script 편집기
2. 왼쪽 메뉴 **실행** 클릭
3. 최근 실행 기록 확인
4. 에러가 있다면 클릭하여 상세 내용 확인

### 수동 테스트

터미널에서 직접 POST 요청:

```bash
curl -X POST "YOUR_WEB_APP_URL" \
  -H "Content-Type: application/json" \
  -d '{"name":"테스트","email":"test@test.com","phone":"010-1234-5678","timestamp":"2024-11-08T12:00:00.000Z"}'
```

성공 시 Google Sheets에 데이터가 추가되어야 합니다.

## 📝 체크리스트

- [ ] Apps Script 코드가 올바르게 저장됨
- [ ] 배포 설정: "액세스 권한" = "모든 사용자"
- [ ] 환경변수 `.env.local`에 올바른 URL 입력
- [ ] 개발 서버 재시작 완료
- [ ] 브라우저 콘솔에 에러 없음
- [ ] Google Sheets에 헤더 행 설정됨 (타임스탬프, 이름, 이메일, 전화번호)

## 🆘 여전히 작동하지 않는다면

1. Google Sheets의 Apps Script 코드를 다시 확인
2. `docs/GOOGLE_SHEETS_SETUP.md`의 코드와 비교
3. 새로운 Google Sheets를 만들어 처음부터 다시 설정

