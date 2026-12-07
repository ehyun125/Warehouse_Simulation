# Ehyun's Warehouse Studio

## 웹에서 사용하기

[Ehyun's Warehouse Studio 열기](https://ehyun125.github.io/Warehouse_Simulation/)

GitHub Pages의 **main 브랜치 /docs 폴더**를 배포 원본으로 설정하고 최초 배포가 완료되면 위 주소에서 사용합니다.
웹 버전은 브라우저에서 창고 워크북을 계산하며 서버 분석 검증·생산라인 서버 기능은 포함하지 않습니다.
입력은 사용하는 브라우저에 저장합니다. 모델 JSON으로 백업하고 다른 기기로 이동하세요.

업데이트할 때 `npm run build:pages`로 실행 파일과 Pages 파일을 함께 생성한 뒤 변경사항을 main에 올립니다.
GitHub Pages가 변경된 docs/index.html을 자동으로 다시 게시합니다.

## 설치 없이 바로 사용하기

1. 이 저장소의 초록색 **Code → Download ZIP**을 누릅니다.
2. 받은 ZIP의 압축을 풉니다.
3. `delivery` 폴더의 **Ehyun-Warehouse-Studio.html**을 Chrome 또는 Edge로 엽니다.

[최신 ZIP 다운로드](https://github.com/ehyun125/Warehouse_Simulation/archive/refs/heads/main.zip) · [실행 파일 안내](delivery/README.md)

프로그램 설치나 포트 설정은 필요하지 않습니다. 이 방법은 컴퓨터에서 파일을 여는 방식이며 공개 웹사이트 배포는 아닙니다.

---

창고 SI 사업의 요구사항·데이터·설비/CAPA·배치·경제성을 다섯 업무 시트와 세 참고 시트로 연결하는 도구입니다. 기본 화면은 요구사항 시트이며 기존 생산라인 시뮬레이터는 상단 **생산라인 실험실** (`/?mode=production`)에 유지됩니다.

## v0.6 — SI 설계 근거와 도크 계획

화면 흐름은 **01 요구사항 → 02 데이터 분석 → 03 설비 선정·CAPA → 04 배치·검증 → 05 경제성**입니다. 06 백서·07 지침·08 출처는 참고 시트입니다.

- 사업·현장 환경, 서비스 목표·경계·승인·전환·예비 정책, 실제 SKU·흐름·화물 범위와 수요 환산 근거를 기록합니다.
- 평균 기준에만 피크 배수를 적용하고 성장률과 설계 여유를 분리합니다. 적용 버튼으로 요구량을 변경합니다.
- 도크는 전용·공용 부하를 나누어 산정합니다. 필요 총수를 3D 표식으로, 기존 대비 부족 수량을 CAPEX로 넘깁니다. 단가·공사 범위는 직접 입력합니다.
- URS → 설비 → TC → CAPEX 추적, 수동 FAT/SAT 증빙, IF 인수인계 정의, 최대 10개 대안 계산값 비교를 제공합니다.
- 감가상각은 회계 참고로 분리하고 교체·전환·안정화 지출을 지정 연도 현금흐름에 반영합니다.

도크 수는 `ceil(피크 차량/h × 총 점유분/대 ÷ (60 × 가용률 × 목표 점유율)) + 예비`입니다. 전용은 입출고 각각 올림, 공용은 동시 부하 합을 한 번 올림합니다. 전용 부족 수량은 입고·출고·별도 예비별로 계산하며 용도 간 여유를 상쇄하지 않습니다. 개략 수량이며 대기시간·차량 동선·기둥·구조·법규 검토는 별도입니다.

[시스템 정의서](docs/system-definition.md) · [Word 정의서](delivery/Ehyun-Warehouse-System-Definition-v0.6.docx)

동적 창고 DES와 실제 PLC 연결은 미구현입니다. TC·IF는 계획·수동 증빙 기록으로 자동 시험·검수 승인이 아닙니다. 대안 기록은 모델 복원 기능이 아니므로 재현용 JSON을 함께 보관하세요.

## v0.5 — 경제성·설비 백서·데이터 분석 지침

기존 설계 흐름에 네 시트를 추가해 총 8개로 구성했습니다.

| 시트 | 내용 |
| --- | --- |
| 05 경제성 분석 | 항목별 CAPEX, 기존/도입 후 OPEX, 추가 연간 편익, ROI·NPV·회수기간·연도별 현금흐름 |
| 06 설비 백서 | 첨부 문서 기반 95개 항목, 원문 설명·형상·장단점·SI 확인사항, 검색·분류·프로젝트 설비 추가 |
| 07 데이터 분석 지침 | 시간창·평균/P95/피크, 성장·설계 여유·운영 효율 분리, 여유율 대안 비교, 지침 저장 |
| 08 출처 및 근거 | 사용자 문서 2개, 공식 공개 문서 3개, 앱 모델·검증과 기획 제안의 확인 범위 |

02 시트는 **프로젝트 설비 사양**, 06 시트는 **백서 참고자료**로 구분합니다. 금액은 만원이며 가격·수익은 추정하지 않고 근거를 직접 입력합니다. 외부 근거는 확인한 공식 저장소의 고정 리비전에 연결합니다. [경제성·백서·데이터 지침 안내](docs/workbook-v05.md)를 참고하세요.

## 01~04 — SI 설계 흐름

1. **요구사항 정의**: 프로젝트 정보, 상품·물동량·여유율·보관량, 요구사항별 확정/가정/미확정·근거·담당.
2. **설비 특성 정리**: 설비별 역할·관련 요구 ID·사양 근거·제약, 3D와 공유하는 속도·대수·하중 편집.
3. **사양 선정 · CAPA**: 여유 포함 목표 비교, 규격 부적합 확인, 독립 병렬 가정의 필요 대수 계산.
4. **배치 · 시나리오 검토**: 기존 건축·2D/3D 편집, 1차 검토 기록, 입력 변경 감지, Markdown 검토서 저장.

입력값은 자동 저장하며 기존 JSON을 계속 불러올 수 있습니다. 실제 공유 자원·대기행렬·시간대별 재고를 계산하는 동적 창고 시뮬레이션은 후속 범위입니다. [시트별 사용법과 검토 범위](docs/si-workflow.md)를 참고하세요.

## 실행

Node.js 20.19+ 또는 22.13+가 필요합니다. 현재 Node.js 24에서 검증했습니다.

```sh
cd /workspace/Warehouse_Simulation
npm ci --cache /workspace/.npm-cache
npm run dev
```

개발 화면은 5173번, API 서버는 3001번 포트입니다. Vite가 `/api`, `/ws`를 전달합니다. 데이터베이스·비밀키·외부 계정은 필요 없습니다. 개발 모드에서는 Node watch와 Vite가 백엔드·프런트엔드 변경을 자동 반영합니다. 백엔드 재시작 시 기존 생산라인 실행은 초기화됩니다.

```sh
npm test                         # 엔진·3D 기하·상품/CAPA·HTTP/WS
npm run build                    # 배포용 정적 파일
npm start                        # 3001번에서 정적 파일 + API + WebSocket
npm run test:browser              # 창고 UI (개발 서버 실행 필요)
npm run test:browser:si           # SI 시트 연결·검토 기록·보관·모바일
npm run test:browser:workbook     # 8개 시트·ROI/NPV·백서·지침·출처
npm run test:browser:consulting   # 환경·수요·도크·추적·대안·생애주기 비용
npm run test:browser:production   # 기존 생산라인 UI
npm run test:browser:layout       # 건축·드래그·PDF·3D 가져오기·간섭
npm run export:standalone         # 외부 모듈이 필요 없는 HTML 생성
```

브라우저 검증은 `/usr/bin/chromium`을 사용하며 `CHROMIUM_PATH`, `TEST_URL`로 변경합니다. 생산라인 브라우저 테스트는 공유 실행 상태를 초기화하므로 개인 개발 인스턴스에서 실행하세요.

## 창고 설계

1. 라이브러리의 설비 카드를 눌러 추가합니다. 카드 썸네일은 실제 파라미터 모델의 3D 렌더링입니다.
2. 3D 설비나 CAPA 표의 행을 선택해 오른쪽에서 기장·폭·높이·속도·하중 등을 수정하고 **3D · CAPA 적용**을 누릅니다.
3. 이동 모드에서 설비를 드래그하거나 XYZ 화살표를 움직여 배치하고 회전 모드에서 Y축 핸들을 사용합니다. 2D 평면에서도 같은 설비를 이동할 수 있습니다. 위치 X/Y/Z와 회전 숫자로도 배치합니다. 복제·삭제·전체 보기·선택 설비 확대를 지원합니다. 표의 위/아래 버튼은 개념 경로 순서를 바꿉니다.
4. **취급 단위 · 상품 규격**에서 Box·PLT·Tote별 상품(SKU)을 추가하고 이름·길이·폭·높이·총중량을 입력합니다. 각 단위 최소 1개, 전체 최대 100개입니다.
5. BOX/PLT/TOTE와 상품 선택란으로 분석 상품을 바꿉니다. 해당 상품의 크기와 무게가 3D 화물·설비 CAPA·적합성에 반영됩니다. 한 번에 한 상품의 전용 흐름을 분석합니다.
6. **모델 저장**으로 설정과 결과를 JSON에 보관하고 **불러오기**로 복원합니다. 브라우저에도 편집 적용 시 자동 저장합니다.
7. **서버 분석 검증**은 HTTP API와 화면 계산의 일치를 확인합니다. **CAPA 태그 보기**는 계산 결과의 가상 태그를 보여줍니다.

## 설비 15종

| 분류 | 지원 설비 |
| --- | --- |
| 컨베이어 | Roller, Belt, Inclined, Declined, Curved Conveyor |
| 리프트 | PLT Lift, Box / Tote Lift |
| 보관 | PLT AS/RS (Stacker Crane), PLT Shuttle, Box Shuttle |
| 이동체 | AMR, AGF, RGV |
| 로봇 | Palletizer, Depalletizer |

제조사 CAD가 아닌 개념 형상입니다. 입력 치수로 실제 지오메트리를 재생성합니다. 병렬 대수는 독립 설비 배수로 CAPA에 반영하고 3D에는 대표 1대를 표시합니다. 공식과 모델 가정은 [창고 모델 문서](docs/warehouse.md)를 참고하세요.

## 소스 구조

```text
shared/warehouse.js          설비 카탈로그·상품·검증·CAPA 공식
shared/si-project.js         SI 조건·설비 근거·목표 비교·입력 변경 감지·검토서
shared/economics.js          CAPEX/OPEX·ROI·NPV·회수기간·현금흐름
shared/evidence.js           출처·고정 리비전·활용 범위
src/si-workflow.js           네 단계 SI 프로젝트 시트
src/equipment-whitepaper*    첨부 문서 기반 설비·시스템 백서와 형상 이미지
src/warehouse-models.js      15종 파라미터형 Three.js 모델
src/warehouse-scene.js       배치·카메라·선택·모션 예시·썸네일
src/warehouse.js            창고 UI·상품 편집·JSON·브라우저 저장
server/index.js             창고 분석 API + 기존 실시간 API/WS
server/cps.js               기존 VirtualPLC / WES / MESProjection
shared/engine.js            기존 생산라인 이산 사건 엔진
```

## 범위와 보관

건축·2D 도면·보유 3D 파일 워크플로는 [배치 편집 문서](docs/layout.md)를 참고하세요. 건물 치수·기둥 간격으로 골조를 만들고 회전 외곽 상자 기준의 정적 간섭을 검토합니다. 상세 솔리드/제품 적재/운전 궤적/구조 안전 검사는 아닙니다.

창고 CAPA는 개략 산정이며 경로 CAPA는 독립 설비의 최솟값입니다. 설비 간 정체·버퍼·충돌·차량 교통·충전·SKU 혼합·로봇의 Box↔PLT 변환은 아직 계산하지 않습니다. 3D 모션은 동작 예시입니다. 실제 PLC·외부 WES/MES와 연결하지 않았습니다.

창고 모델은 브라우저 IndexedDB에 도면 이미지·3D 파일과 함께 보관하며 서버에 공유 저장하지 않습니다. 작은 모델은 localStorage에도 복구용 사본을 저장합니다. 큰 모델은 상단 저장 표시가 완료된 뒤 새로고침하세요. JSON 파일로 백업하세요. 기존 생산라인 실행은 서버 메모리를 모든 접속자가 공유하며 서버 재시작 시 초기화됩니다. 인증·권한·감사 저장은 미구현입니다. 실제 장비 연결을 위한 구조는 [CPS 설계](docs/architecture.md)에 있습니다.
