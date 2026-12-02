# UPS API 준비와 설명

조사일: 2026-12-02, America/Los_Angeles. 공식 공개 문서 기준이며 회사 전용 계약서·계정 설정서는 미확보다. 아래 경로는 설계 참고이며 실행 코드는 없다.

## 전체 흐름

고객 로그인 → 배송 조건 입력 → UPS 계약 요율 조회 → 판매가 계산 → 고객 확정 → 라벨 발급 → 배송 추적 → 실제 UPS 청구서 수입 → 고객별 청구 확정.

고객 로그인은 우리 플랫폼 기능이다. UPS OAuth는 플랫폼 서버가 UPS에 연결하는 인증이다.

## 필요한 계정 정보

| 정보 | 용도 | 보관과 준비 |
|---|---|---|
| 개발자 앱 Client ID | 앱 식별 | 앱 생성·권한 확인 후 서버 설정 |
| Client Secret | 서버 인증 | 채팅·Git·Notion 금지. OS/승인된 서버 비밀 저장소 |
| UPS 배송 계정 번호 | 계약 운임과 운임 지급 계정 | 제한된 서버 설정, 문서에는 별칭만 |
| 앱 연결 계정·API 제품 | Rating·Shipping·Tracking 권한 | 운영사 소유·앱/계정 일치 확인 |
| 허용 국가·서비스·출발지 | 계약 적용 범위 | 별도 계약 확인, 실제 조건 공개 금지 |
| 청구 데이터 권한 | Billing Center 상세 파일 | 배송 API 인증과 별도 확인 |

운영사 소유 계정 방식은 Client Credentials를 우선 검토한다. 고객 소유 UPS 계정을 연결하는 모델로 바뀌면 별도 OAuth 흐름을 검토한다. 기존 Gateway의 인증키를 임의 복사하지 않는다. 문서·합성 개발은 키 없이 진행한다.

## API 목록

| 기능 | 메서드·경로 | 역할 |
|---|---|---|
| 인증 | POST `/security/v1/oauth/token` | Client ID/Secret Basic 인증, form `grant_type=client_credentials`, 만료 있는 Bearer 토큰 |
| 운임 | POST `/api/rating/{version}/{requestoption}` | Rate는 지정 서비스, Shop은 서비스 비교. 조회 명세 기본 버전 v2409 |
| 배송 생성 | POST `/api/shipments/{version}/ship` | 라벨·배송 식별자·박스별 운송장. 조회 명세 기본 버전 v2409 |
| 라벨 복구 | POST `/api/labels/{version}/recovery` | 기존 라벨 회수. 새 배송 생성과 구분. 버전·조건 재확인 |
| 배송 취소 | Shipping 명세의 Void 기능 | 호출 경로·버전·취소 조건은 어댑터 구현 직전 확정 |
| 배송 추적 | GET `/api/track/v1/details/{inquiryNumber}` | 상태 조회. transId·transactionSrc 헤더 |
| 주소 검증 | POST `/api/addressvalidation/{version}/{requestoption}` | 미국/푸에르토리코. CIE Street Level은 NY/CA 결과 제한 |

호스트: CIE `https://wwwcie.ups.com`, 운영 `https://onlinetools.ups.com`. 환경을 명시 지정하고 운영으로 자동 대체하지 않는다. 버전은 기능별 고정·검증하며 모든 API에 하나의 버전을 강제하지 않는다.

## 요율과 라벨 데이터

발송인(Shipper), 실제 출발지(ShipFrom), 수취인(ShipTo), 운임 지급 계정, 서비스, 박스별 포장·치수·무게·단위, 참조번호가 기본 설계 항목이다. 국제 배송은 별도 요구 검토가 필요하다.

Rating은 계약 요율 요청 설정과 권한을 확인하고 NegotiatedRateCharges를 판독한다. 일반 요율만 반환되면 계약 요율 성공으로 표시하지 않는다. 통화와 최소 화폐 단위로 금액을 관리하고 배송 당시 가격 정책 버전을 저장한다.

고객 응답에는 필요한 판매가·서비스·견적 유효기간만 제공한다. UPS 원본 응답·계약 원가·계정 비밀은 직접 노출하지 않는다.

반송 주소는 출발지·Shipper·결제 계정과 다른 요구다. 고객 지정 주소를 어느 UPS 필드로 전달할지는 서비스 규칙과 CIE 라벨 확인으로 검증한다. 임의 ReturnAddress 필드를 만들지 않는다.

라벨 생성 시간 초과는 미발급 확정이 아니다. 요청 지문·내부 실행 ID·상태를 보존하고 unknown이면 재조회/확인 전 재발급하지 않는다. transId는 추적용이며 중복 방지 보장으로 간주하지 않는다.

## 청구서는 별도 흐름

Rating은 견적이고 Shipping 응답도 최종 청구를 대체하지 않는다. 회사 계정의 청구 자동 수집 API는 이번 조사에서 확인되지 않았다. 초기 제안은 상세 파일 업로드이며 자동 수집·EDI 제공 여부는 별도 확인한다.

UPS 현재 안내는 **2026년 9월 CSV 250열→270열 변경**, 헤더 없는 270열 파일과 Billing Data Dictionary/헤더 파일을 설명한다. 과거 250열 설명을 현재 파서에 고정하지 않는다. 실제 샘플·버전·데이터 사전 확인 전 열 번호를 추측하지 않는다.

필요 자료: 동일 청구서 PDF와 상세 CSV, 가능하면 연속 2~3회분, 현재 데이터 사전/헤더 정의. 실제 자료는 private에만 보관한다. 표준화 후 계정+운송장+항목으로 고객을 연결하고 전체 합계·중복·미매칭·추가 청구·환급을 검증한다. 공통 비용을 임의 고객에게 몰아넣지 않는다.

## 공식 출처

- [OAuth](https://github.com/UPS-API/api-documentation/blob/main/OAuthClientCredentials.yaml)
- [Rating](https://github.com/UPS-API/api-documentation/blob/main/Rating.yaml)
- [Shipping](https://github.com/UPS-API/api-documentation/blob/main/Shipping.yaml)
- [Tracking](https://github.com/UPS-API/api-documentation/blob/main/Tracking.yaml)
- [Address Validation](https://github.com/UPS-API/api-documentation/blob/main/AddressValidation.yaml)
- [Billing Center·CSV 변경](https://www.ups.com/us/en/business-solutions/ups-billing)
- [재판매 조건](https://www.ups.com/us/en/support/shipping-support/shipping-special-care-regulated-items/prohibited-items)

실제 구현 시 사용 버전과 명세 Git 커밋을 고정한다. 공개 기술 문서는 계정별 계약·재판매 승인 증명이 아니다.
