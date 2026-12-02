# 변경 기록

## 2026-12-02 — UPS 플랫폼 시작 준비

기존 ShipStation 코드를 보존하고 UPS 직접 연동 사업용 문서·에이전트 규칙·VS Code workspace·개인정보 제외 규칙을 추가했다. 실행 코드·의존성·DB·운영 설정 변경 없음. 검증과 외부 반영은 [개발 기록](docs/dev-log/2026-12-02-project-setup.md) 참조.

초기 세팅 `6d11bdd`의 GitHub main 반영과 Notion 저장·재조회를 확인했다. 로컬 링크/JSON/staged 검사 통과. VS Code 창 제목 확인, 화면 캡처 미검증. 기능 개발 전 세팅 완료.

## 2026-12-02 샘플 견적 화면
preview/index.html을 열면 합성 고객·서비스·박스 수에 따라 USD 견적을 볼 수 있다. 실제 API와 로그인은 후속 단계다.

UPS Ground 공개 2026 예고표 p26 기반 무게·치수·Zone별 기본운임 견적. 고객별 10/15% 적용. GPS 계약 요율과 할증료는 미연결.
