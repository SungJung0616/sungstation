
# SungStation — UPS 고객 배송 플랫폼

고객이 계약 기반 배송 요금을 확인하고 라벨을 발급받으며, 운영사가 마크업·추가 비용·정산·배송 CS를 관리하는 플랫폼을 준비합니다.

**현재: 개발 전 프로젝트 세팅. 새 UPS 앱과 실제 API 연결은 미구현입니다.**

## 먼저 읽기

| 문서 | 내용 |
|---|---|
| [AGENTS.md](AGENTS.md) | 에이전트 작업·운영 보호·기록 규칙 |
| [현재 상태](docs/STATUS.md) | 완료 범위와 다음 작업 |
| [요구사항](docs/requirements.md) | 확정 요구와 미확정 정책 |
| [UPS API 설명](docs/ups-api-guide.md) | 인증·요율·배송·추적·정산과 필요 정보 |
| [구조 설계](docs/architecture.md) | 화면·데이터 경계·DOT 연결 방향 |
| [개발 순서](docs/roadmap.md) | 단계와 완료 기준 |
| [시작 체크리스트](docs/setup-checklist.md) | 개발 환경·계정·Git·자료 준비 |
| [개발 기록](docs/dev-log/2026-12-02-project-setup.md) | 작업 근거와 복구 |

## 작업 환경

VS Code에서 `sungstation.code-workspace`를 엽니다. 문서 준비 단계이므로 패키지 설치·서버 실행·DB 연결이 필요하지 않습니다. 새 앱의 언어·프레임워크·DB는 다음 설계 단계에서 고정합니다.

## 기존 프로젝트와의 관계

이전 Node.js / Express / MongoDB / ShipStation 초기 백엔드의 `src/`, `package.json`, lockfile은 보존합니다. 과거 소개는 [legacy README](docs/legacy/README.md)에 보존했습니다. 재사용 검토 자산이며 검증된 운영 기반은 아닙니다. 기존 `npm test`는 테스트 미설정 종료 명령입니다.

공개 저장소에는 범용 코드·설계만 올립니다. 실제 계정·요율·고객·메일·청구 데이터와 비밀은 포함하지 않습니다. GPS THE DOT과는 별도 저장소로 관리하며 향후 회사·고객 식별자 연결을 설계합니다.


## 2026-12-02 샘플 견적 화면
preview/index.html을 열면 합성 고객·서비스·박스 수에 따라 USD 견적을 볼 수 있다. 실제 API와 로그인은 후속 단계다.
