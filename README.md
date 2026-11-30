# Ehyun's Warehouse Studio

## 설치 없이 바로 사용하기

1. 이 저장소의 초록색 **Code → Download ZIP**을 누릅니다.
2. 받은 ZIP의 압축을 풉니다.
3. `delivery` 폴더의 **Ehyun-Warehouse-Studio.html**을 Chrome 또는 Edge로 엽니다.

[최신 ZIP 다운로드](https://github.com/ehyun125/Warehouse_Simulation/archive/refs/heads/main.zip) · [실행 파일 안내](delivery/README.md)

프로그램 설치나 포트 설정은 필요하지 않습니다. 이 방법은 컴퓨터에서 파일을 여는 방식이며 공개 웹사이트 배포는 아닙니다.

---

창고 설비를 파라미터형 3D로 배치하고 상품 규격에 맞춰 CAPA를 검토하는 도구입니다. 기본 화면은 창고 설계이며 기존 생산라인 시뮬레이터는 상단 **생산라인 실험실** (`/?mode=production`)에 유지됩니다.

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
