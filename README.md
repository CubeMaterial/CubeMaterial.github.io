# G0dZer0 개발자 사이트

개발자 소개와 앱별 개인정보처리방침·지원 페이지, `app-ads.txt`를 제공하는 정적 사이트입니다.
Next.js 정적 export(`out/`)를 GitHub Pages에 배포합니다.

## 명령어

| 목적 | 명령어 |
| --- | --- |
| 설치 | `npm install` |
| 개발 서버 | `npm run dev` |
| 테스트 | `npm test` |
| 린트 | `npm run lint` |
| 빌드 (`out/` 생성) | `npm run build` |

## URL 구조

| 경로 | 내용 |
| --- | --- |
| `/` | 소개, 앱 목록, 문의 |
| `/apps/<slug>/` | 앱 소개, 정책 링크, 고객 지원 (스토어의 "지원 URL") |
| `/apps/<slug>/privacy/` | 개인정보처리방침 (스토어의 "개인정보처리방침 URL") |
| `/apps/<slug>/terms/` | 이용약관 (파일이 있을 때만) |
| `/apps/<slug>/account-deletion/` | 계정·데이터 삭제 안내 (Google Play 요구, 파일이 있을 때만) |
| `/app-ads.txt` | AdMob app-ads.txt |

## 앱 추가하기

1. `src/apps.ts`에 항목을 추가합니다. `slug`가 URL이 되고, `accent`는 카드와 앱 페이지에 쓰는 앱 색(아이콘의 대표 색)입니다.
   - 아이콘은 `public/apps/<slug>/icon.png`(256px 정사각형)에 둡니다. Flutter 프로젝트의 1024px 아이콘을 `sips -Z 256 <원본> --out public/apps/<slug>/icon.png`로 줄이면 됩니다. 없으면 앱 색 바탕에 첫 글자가 나옵니다.
2. `content/_template/privacy.md`를 `content/apps/<slug>/privacy.md`로 복사해 실제 수집 항목에 맞게 고칩니다.
   - `{{appName}}`, `{{developerName}}`, `{{contactEmail}}`은 빌드 때 채워집니다.
   - 이용약관·계정 삭제 안내가 필요하면 같은 폴더에 `terms.md`, `account-deletion.md`를 둡니다. 다른 이름은 `src/lib/docs.ts`의 `DOC_LABELS`에 먼저 등록해야 합니다.
3. 이 앱만 다른 문의 이메일을 쓰려면 항목에 `contactEmail`을 넣습니다. 비워 두면 사이트 기본 이메일(`CONTACT_EMAIL` 변수)을 씁니다. 앱 페이지의 고객 지원 이메일과 정책 문서의 `{{contactEmail}}`이 함께 바뀝니다.
4. 출시하면 `status: "released"`와 스토어 링크를 채웁니다. 출시된 앱에 `privacy.md`가 없으면 테스트가 실패합니다.
5. AdMob을 쓰면 `public/app-ads.txt`에 AdMob이 안내하는 줄을 추가합니다.

## 배포 (GitHub Pages)

1. 이 폴더를 GitHub 저장소로 올립니다.
   - **app-ads.txt를 쓰려면 도메인 루트에 있어야 합니다.** 저장소 이름을 `<username>.github.io`로 하거나, 커스텀 도메인을 연결하세요. 일반 저장소(`<username>.github.io/<repo>/`)에서는 app-ads.txt가 인식되지 않습니다.
2. 저장소 Settings → Pages → Source를 **GitHub Actions**로 바꿉니다.
3. Settings → Secrets and variables → Actions → **Variables**에 추가합니다.
   - `CONTACT_EMAIL`: 사이트 기본 문의 이메일 (앱별로 다르게 하려면 `src/apps.ts`의 `contactEmail`)
   - `GITHUB_PROFILE_URL`: (선택) GitHub 프로필 주소
4. `main`에 푸시하면 `.github/workflows/deploy.yml`이 테스트 → 빌드 → 배포합니다.
5. 스토어 콘솔의 개발자 웹사이트를 이 사이트 루트 주소로 등록합니다.

로컬에서 이메일을 넣어 확인하려면 `NEXT_PUBLIC_CONTACT_EMAIL=me@example.com npm run build`처럼 실행합니다.

## 디자인 메모

- 색은 `src/app/globals.css`의 `:root` 변수에 모여 있습니다. 보라빛 은색 바탕(`--silver`)에 보라 강조색(`--accent`)을 씁니다.
- 로고는 `src/components/LogoMark.tsx`, 파비콘은 `src/app/icon.svg`로 같은 모양입니다.
- 링크 공유 이미지는 `src/app/opengraph-image.png`(1200×630) 고정 파일입니다. 로고나 이름을 바꾸면 이 이미지도 다시 만들어야 합니다.
- 글꼴은 `pretendard` 패키지를 사이트에 함께 배포합니다(외부 CDN을 쓰지 않음).
