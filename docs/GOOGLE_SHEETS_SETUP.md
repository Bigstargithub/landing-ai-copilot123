# Google Sheets 연동 설정 가이드

이 가이드는 랜딩페이지의 CTA 폼을 Google Sheets와 연동하는 방법을 단계별로 설명합니다.

## 📋 목차

1. [Google Sheets 생성](#1-google-sheets-생성)
2. [Apps Script 설정](#2-apps-script-설정)
3. [Web App 배포](#3-web-app-배포)
4. [환경변수 설정](#4-환경변수-설정)
5. [테스트](#5-테스트)

## 1. Google Sheets 생성

### 1-1. 새 스프레드시트 만들기

1. [Google Sheets](https://sheets.google.com)에 접속
2. **빈 스프레드시트** 생성
3. 스프레드시트 이름을 "AI 창업 코파일럿 리드"로 변경

### 1-2. 헤더 설정

첫 번째 행에 다음 헤더를 입력하세요:

| A | B | C | D |
|---|---|---|---|
| 타임스탬프 | 이름 | 이메일 | 전화번호 |

## 2. Apps Script 설정

### 2-1. Apps Script 편집기 열기

1. 상단 메뉴에서 **확장 프로그램** → **Apps Script** 클릭
2. 새 프로젝트 이름을 "랜딩페이지 폼 핸들러"로 변경

### 2-2. 코드 작성

기본 `Code.gs` 파일의 내용을 모두 삭제하고 아래 코드를 붙여넣으세요:

```javascript
/**
 * 랜딩페이지 폼 데이터를 Google Sheets에 저장하는 함수
 */
function doPost(e) {
  try {
    // 현재 스프레드시트 가져오기
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // POST 요청 데이터 파싱
    const data = JSON.parse(e.postData.contents);
    
    // 데이터 추출
    const timestamp = data.timestamp || new Date().toISOString();
    const name = data.name || '';
    const email = data.email || '';
    const phone = data.phone || '';
    
    // 시트에 새 행 추가
    sheet.appendRow([
      timestamp,
      name,
      email,
      phone
    ]);
    
    // 성공 응답 반환
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': '데이터가 성공적으로 저장되었습니다.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // 에러 응답 반환
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * GET 요청 테스트용 함수
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Apps Script가 정상적으로 작동하고 있습니다.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### 2-3. 코드 저장

1. 상단의 **💾 저장** 버튼 클릭 (또는 `Ctrl+S` / `Cmd+S`)
2. 프로젝트 이름 확인

## 3. Web App 배포

### 3-1. 배포 설정

1. 상단 메뉴에서 **배포** → **새 배포** 클릭
2. **유형 선택** 옆의 ⚙️ 아이콘 클릭
3. **웹 앱** 선택

### 3-2. 배포 옵션 설정

다음과 같이 설정하세요:

- **설명**: "랜딩페이지 폼 v1" (선택사항)
- **다음 사용자로 실행**: **나**
- **액세스 권한**: **모든 사용자**

⚠️ **중요**: "모든 사용자"로 설정해야 랜딩페이지에서 접근할 수 있습니다.

### 3-3. 배포 실행

1. **배포** 버튼 클릭
2. 권한 승인 창이 나타나면:
   - **액세스 권한 검토** 클릭
   - Google 계정 선택
   - **고급** 클릭 (안전하지 않은 페이지 경고가 나타날 수 있음)
   - **[프로젝트 이름](으)로 이동** 클릭
   - **허용** 클릭

### 3-4. Web App URL 복사

배포가 완료되면 **웹 앱 URL**이 표시됩니다:

```
https://script.google.com/macros/s/AKfycby.../exec
```

이 URL을 복사하세요. 이것이 환경변수에 입력할 URL입니다.

## 4. 환경변수 설정

### 4-1. .env.local 파일 생성

프로젝트 루트 디렉토리에 `.env.local` 파일을 생성하고 다음 내용을 입력하세요:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

`YOUR_DEPLOYMENT_ID` 부분을 3-4에서 복사한 실제 URL로 교체하세요.

### 4-2. 개발 서버 재시작

환경변수를 적용하려면 개발 서버를 재시작해야 합니다:

```bash
# 개발 서버 중지 (Ctrl+C)
# 개발 서버 재시작
npm run dev
```

## 5. 테스트

### 5-1. 로컬 테스트

1. 브라우저에서 [http://localhost:3000](http://localhost:3000) 접속
2. 페이지 하단의 CTA 폼으로 스크롤
3. 테스트 데이터 입력:
   - 이름: "홍길동"
   - 이메일: "test@example.com"
   - 전화번호: "010-1234-5678"
4. **무료로 시작하기** 버튼 클릭
5. "감사합니다! 곧 연락드리겠습니다." 메시지 확인

### 5-2. Google Sheets 확인

1. Google Sheets로 돌아가기
2. 새로운 행에 데이터가 추가되었는지 확인:

| 타임스탬프 | 이름 | 이메일 | 전화번호 |
|---|---|---|---|
| 2024-11-08T... | 홍길동 | test@example.com | 010-1234-5678 |

### 5-3. 문제 해결

**데이터가 저장되지 않는 경우:**

1. **환경변수 확인**: `.env.local` 파일의 URL이 정확한지 확인
2. **개발 서버 재시작**: 환경변수 변경 후 재시작 필요
3. **Apps Script 로그 확인**:
   - Apps Script 편집기 → **실행** → **실행 로그**
4. **브라우저 콘솔 확인**: F12 → Console 탭에서 에러 확인
5. **배포 권한 확인**: "모든 사용자"로 설정되어 있는지 확인

**CORS 에러가 발생하는 경우:**

- 폼 컴포넌트에서 `mode: "no-cors"`를 사용하고 있으므로 정상입니다.
- Google Sheets에 데이터가 정상적으로 저장되는지 확인하세요.

## 6. 프로덕션 배포

### 6-1. Vercel 환경변수 설정

Vercel에 배포하는 경우:

1. Vercel 대시보드 → 프로젝트 선택
2. **Settings** → **Environment Variables**
3. 새 환경변수 추가:
   - **Name**: `NEXT_PUBLIC_GOOGLE_SHEETS_URL`
   - **Value**: Google Apps Script Web App URL
   - **Environment**: Production, Preview, Development 모두 선택
4. **Save** 클릭
5. 프로젝트 재배포

### 6-2. 다른 플랫폼

다른 배포 플랫폼을 사용하는 경우, 해당 플랫폼의 환경변수 설정 방법을 참고하여 동일하게 설정하세요.

## 7. 추가 기능

### 7-1. 이메일 알림 추가

새로운 리드가 등록될 때 이메일 알림을 받고 싶다면, Apps Script 코드에 다음을 추가하세요:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    const timestamp = data.timestamp || new Date().toISOString();
    const name = data.name || '';
    const email = data.email || '';
    const phone = data.phone || '';
    
    sheet.appendRow([timestamp, name, email, phone]);
    
    // 이메일 알림 전송
    MailApp.sendEmail({
      to: "your-email@example.com", // 받을 이메일 주소
      subject: "새로운 리드 등록: " + name,
      body: `
새로운 리드가 등록되었습니다:

이름: ${name}
이메일: ${email}
전화번호: ${phone}
타임스탬프: ${timestamp}
      `
    });
    
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': '데이터가 성공적으로 저장되었습니다.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### 7-2. 데이터 검증 추가

더 강력한 데이터 검증을 원한다면:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // 필수 필드 검증
    if (!data.name || !data.email) {
      throw new Error('이름과 이메일은 필수 항목입니다.');
    }
    
    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error('유효하지 않은 이메일 형식입니다.');
    }
    
    const timestamp = data.timestamp || new Date().toISOString();
    const name = data.name;
    const email = data.email;
    const phone = data.phone || '';
    
    sheet.appendRow([timestamp, name, email, phone]);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': '데이터가 성공적으로 저장되었습니다.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 8. 보안 고려사항

### 8-1. 스팸 방지

실제 프로덕션 환경에서는 다음을 고려하세요:

- **reCAPTCHA** 추가
- **Rate Limiting** 구현
- **Honeypot 필드** 추가

### 8-2. 데이터 보호

- Google Sheets 공유 설정을 "특정 사용자"로 제한
- 민감한 정보는 암호화하여 저장
- 정기적으로 데이터 백업

## 9. 문의

설정 중 문제가 발생하면 프로젝트 이슈를 생성해주세요.

