# UPS 플랫폼 프로젝트 초기 세팅

시작 확인: 2026-12-02T13:41:33-08:00 (America/Los_Angeles). 저장소 조사 시각이며 과거 개발 시각이 아니다.

## 목적·방식

최신 요청에 따라 기능 구현보다 프로젝트·AGENTS·API 정보·GitHub·Notion·VS Code 준비를 우선한다. 기존 sungstation 사용은 사용자 확인을 받았다.

AGENTS와 docs에 요구사항/설계/조사/미구현을 분리했다. README를 시작점으로 바꾸고 과거 소개를 docs/legacy에 보존했다. src·package.json·lockfile은 보존했다. .editorconfig와 workspace는 편집 기준, .gitignore는 실제 자료·비밀 제외다.

공개 저장소에 범용 설계만 기록한다. 메일 원문·실제 운임·배송 계정·고객 데이터는 포함하지 않는다. Gateway 화면 확인은 소스/DB 조사나 새 API 연결 검증이 아니다.

## 검증·한계

2026-12-02T13:49:47-08:00 이후 문서·설정 14파일 검사: 로컬 링크 11개 유효, workspace JSON 파싱 성공, 과거 README 내용 보존 대조 성공. 비밀키/토큰/연락처/운송장/인증 포함 DB URI 패턴 검사 발견 0건. private·환경파일·token JSON·SQLite·exports 5개 제외 사례 확인. git diff --check 성공, src/package/lockfile 변경 0건. 패턴 검사는 모든 민감정보 부재의 보증이 아니며 신규 문서 내용도 직접 검토했다.

VS Code 실행 성공 및 `SungStation · UPS Platform — README.md` 창 제목을 확인했다. 접근성 읽기 불가·스크린샷 시간 초과로 화면 배치 시각 검증은 미완료다. 런타임 테스트·UPS 요청·DB 연결·운영 발급/취소·클레임·결제·메일 발송 없음. 기존 npm test는 미설정이며 실행하지 않는다.

스테이징 검사에서 과거 README에 원래 있던 `=======` 잔여 표식과 끝 공백이 발견되어 legacy 사본에서 정리했다. 기능·기술 설명은 보존하며 원본 바이트는 기준 Git에서 복구 가능하다. 정리 후 staged 검사를 다시 수행한다.

UPS 공식 OAuth/Rating/Shipping/Tracking/AddressValidation과 Billing 안내를 조회하고 270열 변경을 반영했다. 회사 전용 앱 권한·계약·청구 샘플·데이터 사전 미확보. 키는 안전 저장 경로 준비 후 입력한다.

## 설정·복구

운영 설정·DB 변경 없음. 편집기 설정은 앱 보안 구현이 아니다. 기존 서버의 DB 연결문자열 로그를 발견해 실행 금지 선행 항목으로 기록했다.

기준 Git: a2e386e1e0be6c72dd4b8d368ffe11296b19d259. 브랜치: codex/ups-platform-setup. 복구는 별도 archive/복구 브랜치 우선, 공유 취소는 검토한 revert. 강제 푸시 금지. private 자료는 Git 복구 대상이 아니다.

## 외부 반영·커밋

GitHub 업데이트는 승인됨, 원격 확인 대기. 기존 Notion 개발 기록 대상은 404. 새 문서는 별도 비공개 초안으로 생성·확인하며 기존 자동화 설명서를 덮어쓰지 않는다. 초기 세팅 커밋 후 후속 기록에 실제 SHA와 최종 결과를 남긴다.

### 최종 확인 · 2026-12-02T13:52:43-08:00

위 대기 상태는 이 확인으로 갱신한다. 초기 세팅 커밋 `6d11bdd9f33e9bfa1f1bb00b1c643c36dd3129b3` 생성, GitHub main 일반 푸시 성공, ls-remote 동일 SHA 확인. force push·기존 이력 재작성 없음.

Notion 반영 완료: https://app.notion.com/p/42a5389c4d398151bf87ea2b10f98e6b . 식별자 `docs/ups-api-guide.md`와 실제 커밋·Client Secret 설명·다음 단계의 저장 내용을 재조회로 확인했다. 프로젝트 시작/API 설명의 별도 비공개 초안이며 기존 자동화 설명서는 수정하지 않았다. 패널 열기 요청 성공, 실제 렌더링의 시각 검증은 하지 않았다.

정리 후 staged diff --check 통과 및 추가 내용의 민감 패턴 발견 0건. 0단계 준비 완료, 1단계 기술·데이터 계약 결정이 다음 작업이다. 실제 기능 구현·연결 테스트는 아직 없다.
