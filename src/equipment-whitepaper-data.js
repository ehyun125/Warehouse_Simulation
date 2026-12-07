import image0 from './assets/whitepaper/image2.png';
import image1 from './assets/whitepaper/image4.png';
import image2 from './assets/whitepaper/image5.jpeg';
import image3 from './assets/whitepaper/image6.jpeg';
import image4 from './assets/whitepaper/image7.png';
import image5 from './assets/whitepaper/image8.jpeg';
import image6 from './assets/whitepaper/image9.jpeg';
import image7 from './assets/whitepaper/image11.png';
import image8 from './assets/whitepaper/image12.png';
import image9 from './assets/whitepaper/image13.png';
import image10 from './assets/whitepaper/image14.jpeg';
export const whitepaperImages={"image2.png":image0,"image4.png":image1,"image5.jpeg":image2,"image6.jpeg":image3,"image7.png":image4,"image8.jpeg":image5,"image9.jpeg":image6,"image11.png":image7,"image12.png":image8,"image13.png":image9,"image14.jpeg":image10};
export const whitepaperSource={name:"설비들에 대한 기능 및 형상.docx",version:"V1.1",date:"2026-11-20"};
export const whitepaperEntries=[
  {
    "id": "factory",
    "name": "제조 창고",
    "group": "concept",
    "process": "overview",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅰ. 창고 정의 / 제조 창고",
    "sourceExcerpt": "제조 창고 (Factory Warehouse)\n보관 대상: 원재료, 부자재, 완제품 반제품 전용\n특징: 생산 계획 (Project Plan)에 종속적이며 라인 적시 공급이 중요함\n주요 기능\n: 원료 관리 → 생산라인 투입 전 원자재 보관 및 검수\n: JIT (Just in time) 공급 생산 → 생산공정에 맞게 필요한 양만큼 즉시 공급\n: 완제품 보관 → 생산 완료된 제품을 유통 센터에 보내기 전 보관(Buffer 역할)\n주요 연계 시스템\n: ERP, MES, WMS 등",
    "summary": "생산 계획과 연계해 원부자재·반제품·완제품을 보관하고 생산라인에 공급합니다.",
    "features": [
      "원자재 검수·보관",
      "생산공정에 맞춘 JIT 공급",
      "완제품 출하 전 버퍼"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "MES와 WMS 간 생산 소비·완료 실적의 책임",
      "라인 공급 주기와 결품 허용 조건"
    ]
  },
  {
    "id": "dc",
    "name": "유통 창고 · DC",
    "group": "concept",
    "process": "overview",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅰ. 창고 정의 / 유통 창고 · DC",
    "sourceExcerpt": "유통 창고 (DC, Distribution Center)\n보관 대상: 완제품, 상품\n특징: 최종 소비자나 소매점으로 물품을 전달하기 위해 Material Flow 최적화 중점\n주요 기능\n: 집하 및 분배 → 여러 제조사에서 온 물건을 모아 지역별로 분류\n: VAS(Value Added Service) → 라벨링, 키팅(Kitting), 검품 작업 등\n: Crossdocking → 보관 없이 즉시 출고하여 리드타임 단축\n주요 연계 시스템\n: ERP, OMS, WMS 등",
    "summary": "입고한 상품을 보관·집약하고 점포 또는 소비자 주문에 따라 피킹·분배합니다.",
    "features": [
      "집하·분배",
      "라벨링·키팅 등 부가가치 작업",
      "보관 없는 크로스도킹"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "채널별 주문 구성과 마감 시간",
      "반품·보충·재고 조사 경로"
    ]
  },
  {
    "id": "scm",
    "name": "SCM · 공급망 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / SCM · 공급망 관리",
    "sourceExcerpt": "1. SCM (Supply Chain Management, 공급망 관리/ 시스템 X, 경영전략 및 개념)\n역할\n- 원재료 공급부터 생산, 유통, 최종 소비자에게 전달되기까지 전체 공급망 흐름을 최적화 하기위한 시스템\n주요 기능\n수요 예측\n시장 데이터 기반으로 미래 판매량 예측\n공급 계획\n생산 및 재고 보충 계획 수립\n가시성 모니터링\n공급망 전체에서의 물동량 흐름 추적\n도입 시 장점 및 효과\n공급망 전체의 재고 수준을 최적화하여 보관 비용 절감\n시장 변화에 따른 생산 및 물류 계획의 유연한 수정 가능\n주요 활용 기술\n빅데이터 분석 (과거 데이터를 통하여 수요예측량 (S&OP) 추정 가능\nControl Tower: 공급망 전 구간의 리스크를 실시간 감지하며 관제함",
    "summary": "공급·생산·유통 전반의 수요와 공급 계획을 조정하는 개념입니다.",
    "features": [
      "수요 예측",
      "공급 계획",
      "가시성 모니터링"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "erp",
    "name": "ERP · 전사적 자원 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / ERP · 전사적 자원 관리",
    "sourceExcerpt": "2. ERP (Entrerprise Resource Planning, 전사적 자원 관리/ 회사 경영을 위한 시스템)\n역할\n- 기업의 전반적인 업무 프로세스 (재무, 인사, 제조, 구매, 영업 등)를 통합 관리하는 최상위 시스템으로 물류센터 입장에서 주문 정보의 원천이자 최종 정산의 근거로 활용됨\n주요 기능\n재무 및 회계 관리: 총계정원장 관리, 채권/채무, 현금 흐름, 고정 자산 관리 및 자동 재무 보고서 생성을 통해 투명성 확보\n인사 관리 (HRM): 직원 데이터, 급여 처리, 근태 관리, 성과 평가 등 인적 자원과 관련된 모든 업무를 관리\n생산 및 제조 관리: 원자재 소요량 계획(MRP), 생산 일정, 작업 지시, 품질 관리 등 제조 전 과정을 감독하여 효율을 극대화\n공급망 및 재고 관리 (SCM): 원자재 구매, 실시간 재고 추적, 물류 및 조달 과정을 관리하여 재고 비용을 절감\n영업 및 고객 관리 (CRM): 주문 처리, 판매 실적 분석, 고객 정보 관리 등을 통해 매출 증대와 고객 관계를 강화\n도입 시 장점 및 효과\n부서간 데이터 단절을 방지하여 업무 중복 최소화\n전사 실시간 재고 가시성 확보를 통한 정확한 판매/ 제조 계획 수립 가능\n주요 활용 기술\nMDM (Master Data Management): 전사 통합 기준 정보 관리 기술\nCloud/ SaaS*(Software as a Service): 물리적 서버 없이 어디서든 접근 가능한 클라우드 아키텍처",
    "summary": "재무·구매·제조·영업 등 전사 업무를 통합하며 주문 원천과 정산 기준을 제공합니다.",
    "features": [
      "기준정보·회계",
      "자재·생산 계획",
      "구매·영업 연계"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "pos",
    "name": "POS · 판매 시점 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / POS · 판매 시점 관리",
    "sourceExcerpt": "3. POS (Point of Sales, 판매 실적 관리)\n역할\n- 판매가 발생하는 최접점 (매장, 키오스크 등)에서 매출데이터를 실시간으로 수집하고 처리하는 시스템\n- 물류 및 공급망 관점에서 POS에서 발생한 데이터가 ERP와 OMS에 흘러가 공급망의 시작점이 됨\n주요 기능\n결제 및 매출 등록\n바코드 스캐닝을 통한 상품 식별, 다양한 수단을 통한 결제 처리 및 영수증 발행\n실시간 재고 차감\n판매와 동시에 매장 및 창고의 가용재고를 즉시 업데이트하여 재고 정확도 유지\n고객관리 (CRM 연동)\n멤버십 포인트 적립, 구매 이력 조회를 통한 개인화된 마케팅 데이터 제공\n데이터 인터페이스\n발생한 매출 및 오더 데이터를 상위 시스템 (ERP, OMS)으로 전송하여 출고지시의 근거 생성\n도입 시 장점 및 효과\n데이터 정확성 및 투명성 확보\n수기관리로 인한 오류를 방지하고 어떤 제품이 어디서 언제 팔렸는지에 대한 정확한 데이터 확보 가능\n효율적인 재고 운영\n실시간 판매추이를 분석하여 적정 재고 수준을 유지하고 과부족, 부족재고에 대한 리스크 최소화\n의사결정 지원\n시간대별 상품별 매출 분석 리포트를 통한 판매 전략 수립 및 발주 계획 최적화\n주요 활용 기술\n바코드/ RFID 스캐닝\n상품 정보를 신속하고 정확하게 식별하기 위한 자동 인식 기술\nAPI(Application Interface)/ EDI(Electronic Data Interchange, 전자데이터 교환) 인터페이스\nERP, OMS 등 이기종 시스템 간 실시간 데이터 동기화를 위한 통신 기술\n데이터 분석 (BI)\n- 누적된 판매데이터를 기반으로 수요를 예측하고 대시보드화하는 분석 기술",
    "summary": "판매 접점의 결제·매출 데이터를 수집하고 주문·재고 시스템으로 전달합니다.",
    "features": [
      "결제·매출 등록",
      "판매 실적 전송",
      "고객 이력 연계"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "oms",
    "name": "OMS · 주문 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / OMS · 주문 관리",
    "sourceExcerpt": "4. OMS (Order Management System, 주문관리 시스템)\n역할\n- 모든 판매 채널의 주문 정보를 통합하고, 출하 전까지의 모든 과정을 실시간 관리하는 소프트웨어로 주로 이커머스, 유통업체, B2B 기업에서 활용되며 고객의 주문을 체계적으로 처리하고 배송 효율을 향상시킴.\n주요 기능\n주문 접수 및 처리 자동화\n다양한 판매 채널(이커머스, 오프라인 매장 등)에서 들어오는 주문을 통합하여 관리\n자동화된 주문 프로세스를 통해 오류를 줄이고 신속한 처리 지원\n실시간 재고 연동\nWMS와 연계하여 실시간 재고 정보를 업데이트하고, 품절 및 과잉 주문을 방지\n주문 접수 시 자동으로 재고를 확인하여 고객 만족도 향상시킴\n재고 할당: 주문이 들어온 즉시 가용 재고를 파악하여 예약 상태로 전환(품절 방지).\n배송 일정 관리 및 추적\nTMS와 연계하여 운송 일정을 자동 조정하고 고객에게 정확한 배송 일정 제공 (센터 내 할당된 리드타임 충족)\n실시간 배송 추적을 통한 배송 상태 확인\n클레임 관리: 취소, 반품, 교환 요청을 접수하고 관련 부서(WMS 등)에 즉시 전송.\n다중채널 주문 관리\n온라인, 오프라인, 모바일앱 등 다양한 채널에서 발생하는 주문을 통합관리\n다중 채널간 데이터 동기화를 통해 일관된 주문 처리 경험 제공\n데이터 분석 및 의사결정 지원\n주문 데이터 및 판매 데이터를 분석하여 S&OP (수요 예측 및 재고 계획 수립) 지원\n고객 구매 패턴을 분석해 맞춤형 마케팅 전략을 수립\n도입 시 장점 및 효과\n업무 자동화: 수작업으로 엑셀을 정리하던 주문 취합 시간을 획기적으로 단축.\n고객 만족: 실시간으로 배송 상태 정보를 고객에게 제공하여 CS 문의량 감소.\n정산 정확도: 판매처별 수수료와 정산 예정 금액을 투명하게 관리 가능.\n주요 활용 기술\n- API Gateway (외부 판매 채널과의 주문 연동)\n- Message Queue (실시간 주문 데이터 처리)\n- Inventory Engine (가용 재고, 예약 재고 계산)\n- Rule Engine (주문 검증, 옵션/ 주소 오류 체크)\n- Webhook (주문 변경사항을 다른 시스템에 자동 반영)",
    "summary": "판매 채널 주문을 통합하고 재고 할당부터 출하 전 과정을 관리합니다.",
    "features": [
      "주문 통합·검증",
      "재고 할당",
      "취소·반품·배송 연계"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "wms",
    "name": "WMS · 창고 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / WMS · 창고 관리",
    "sourceExcerpt": "5. WMS (Warehouse Management System, 창고관리 시스템)\n역할\n- 창고 내 재고와 물류작업을 효율적으로 관리하고 최적화하는 데 사용되는 소프트웨어로 물류 데이터를 실시간으로 수집하고 분석하여 운영 효율성을 높이는데 기여\n주요 기능\n1) 실시간 재고관리\n- 창고 내 모든 상품의 로케이션과 수량을 실시간 추적하여 재고 상태 모니터링\n- 과잉재고, 부족재고를 방지하며 적정 재고 수준(EOQ)을 유지해 고객의 수요 충족\n2) 물류 작업 관리\n- 주문처리, 입고 및 출하 작업을 자동화하고 최적화하여 작업시간을 단축하고 생산성을 향상\n- 물류 경로와 배송일정도 최적화 가능\n3) 피킹 및 패킹 최적화\n- 주문에 따라 상품을 피킹하고 포장(패킹)하는 작업을 진행하며 피킹 경로를 최적화하여 시간과 비용을 절감\n4) 로케이션 관리\n- 창고 공간의 효율적인 활용을 위해 제품의 크기, 무게 등을 분석하여 최적의\n보관위치 결정\n- 동적 스토리지 할당으로 계절 및 수요에 유연하게 대응\n5) 데이터 분석 및 의사결정 지원\n- 창고 공간의 효율적인 활용을 위해 제품의 크기, 무게 등 분석하여 최적의 보관 위치 결정\n- 동적 스토리지 할당으로 계절 및 수요 변화에 유연하게 대응\n도입 시 장점 및 효과\n공간 효율화: 상품의 회전율에 따라 보관 위치를 최적화하여 창고 수용량 증대.\n정확도 향상을 통한 오배송 방지: 바코드 검수 과정을 통해 상품이 잘못 배송되는 사고를 90% 이상 예방.\n생산성 향상: 숙련되지 않은 작업자도 시스템 가이드(SOP*, Standard Operating Process)에 따라 신속하게 작업 가능\n유통기한 관리 및 선입선출 관리\n주요 활용 기술\nBarcode/ RFID/ QR Scan : 주문 데이터 입력\nRouting Algorithm : 피킹 동선 최적화\nTask Management Engine : 작업 분배와 우선순위 관리\n실시간 재고 Sync Engine : 위치, 수량 데이터 즉시 반영\nWCS (Warehouse Control System): 자동화설비와 연동\nDashboard : 작업 현황과 재고상태 시각화 (입고, 재고, 출고현황 파악)",
    "summary": "창고 재고·로케이션·입출고·피킹 작업의 기준과 실적을 관리합니다.",
    "features": [
      "재고·로케이션 관리",
      "입출고·피킹 작업",
      "유통기한·선입선출"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "tms",
    "name": "TMS · 운송 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / TMS · 운송 관리",
    "sourceExcerpt": "6. TMS (Transportation Management System, 운송 관리 시스템)\n역할\n- 배차 최적화, 운송 경로 최적화, 실시간 배송 추적 등을 통해 물류 운영의 효율성을 높이는 소프트웨어로 주로 물류회사, 유통업체, 제조업체에 활용되며 운송 비용 절감 및 운영 효율 극대화에 기여\n주요 기능\n1) 배차 최적화\n- AI 기반 배차 시스템을 통해 차량 배차를 최적화하고 최적의 배차 계획 수립\n- 운송 차량의 가동률을 높이고 공차 운행을 줄여 비용 절감\n2) 경로 최적화\n- 실시간 교통 정보를 반영하여 최적의 운송 경로를 추천\n- 운행 거리를 최소화하며 연료비를 절감하고 탄소 배출 저감 효과 기대\n3) 실시간 배송 추적\n- GPS 및 IoT 기술을 활용하여 차량과 화물의 위치를 실시간 모니터링\n- 배송 일정 조정이 가능하며 고객에게 정확한 도착 예상 시간 제공\n4) 운송비 분석 및 비용 절감\n- 운송 비용 데이터를 분석하여 불필요한 비용을 절감할 수 있도록 지원\n- 운송비 청구 검증 기능을 통해 부정확한 비용 청구 방지\n5) 데이터 분석 및 의사결정 지원\n- 운송 데이터 및 성과지표를 분석하여 물류 운영 최적화 전략을 수립하도록 지원\n- 예측 분석을 통해 운송 수요 변화에 유연하게 대응\n도입 시 장점 및 효과\n실시간 교통 데이터 분석을 통해 최단시간 내 배송 경로 자동 추천\n차량의 위치를 실시간 모니터링하여 배송 지연 문제 해결\n배송완료 피드백을 통한 배송신뢰도 상승 및 지속적인 개선 가능\n주요 활용 기술\nRouting Algorithm : 최적 배송 경로 계산\nETA Engine : 거리, 교통 기반 도착 시간 예측\nAPI Algorithm : 택배사, 운송사와의 데이터 연동\nCarrier Allocation Engine : 차량, 택배사 자동 배차\nTracking Engine : 배송 상태 실시간 추적\n정상 엔진 : 운임 규칙 기반 요금 자동 계산\nGPS/ Telematics : 차량 위치 정보 수집",
    "summary": "센터 외부 운송의 배차·경로·배송 추적과 운송비 분석을 지원합니다.",
    "features": [
      "배차 최적화",
      "배송 추적",
      "운송비 분석"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "wes",
    "name": "WES · 창고 실행",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / WES · 창고 실행",
    "sourceExcerpt": "7. WES (Warehouse Executive System, 창고 실행 시스템)\n역할\n- WMS와 WCS 사이에서 실시간 실행을 조율하는 시스템으로 작업 우선순위 결정, 자원 배분, 작업 순서 최적화에 특화되어 전체 물류 흐름을 동기화함.\n주요 기능\n작업 우선순위 조정\n긴급 주문과 일반주문의 선후관계를 실시간으로 재설정\n작업 밀집도와 마감시간을 고려한 유연한 작업 배정\n자원 및 부하관리\n특정 구간의 병목현상을 감지하고 작업 물량을 분산 배분\n인력과 자동화설비 (로봇 등)간의 효율적인 작업 할당\n통합 워크플로우 제어\n여러 피킹 구역과 다양한 설비가 결합된 환경에서 전체 작업 흐름 조정\n도입 시 장점 및 효과\n실시간 상황 변화(긴급 주문 등)에 대한 대응력 및 운영 유연성 확보\n설비와 인력의 유휴시간을 최소화하여 전체 처리량 (Throughput) 증대\n병목 구간 사전 방지를 통한 출고 정시 준수율 향상\n주요 활용 기술\nOrchestration Engine : 인력과 로봇의 협업 및 작업 분배 최적화\nAI/ ML Algorithm : 수요 예측 기반의 실시간 작업순서 최적화\nDynamic Slotting : 출고 빈도 변화에 따른 실시간 위치 최적화 로직",
    "summary": "WMS와 설비 제어 사이에서 작업 우선순위와 공유 자원의 실행을 조정합니다.",
    "features": [
      "우선순위 조정",
      "자원·부하 관리",
      "통합 작업 흐름"
    ],
    "advantages": [],
    "constraints": [],
    "images": [
      "image2.png"
    ],
    "appType": null,
    "note": "용어 보완: 원문의 WES 영문 표기는 Warehouse Execution System으로, WCS는 창고 제어 시스템으로 정리했습니다. 계층별 범위는 공급사·프로젝트마다 달라 인수인계를 합의해야 합니다.",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "wcs",
    "name": "WCS · 창고 제어",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / WCS · 창고 제어",
    "sourceExcerpt": "8. WCS (Warehouse Control System, 창고 관리 시스템)\n역할\n- 자동창고 내 설비들을 Orchestrating 하며 일반적으로 (WMS ↔ WCS ↔ PLC)의 기능을 함\n- 자동창고의 설비들을 실시간으로 제어하며 WMS 명령 기반으로 개별 장비가 움직이도록 구동을 담당함\n주요 기능\n설비 실시간 제어\nConveyor, Sorter, Shuttle, PLT AS/RS* (PLT Auto Storage Retrieval System, PLT 자동 입출고시스템) 등 설비에 구동 명령 전달\nPLC 및 센서 신호를 처리하여 실시간 기기 상태 제어\n이송 경로 제어\n목적지 정보에 따른 최적 이송 경로 계산 및 분기점 제어\n장비간 충돌 방지 및 합류구간 제어\n모니터링 및 장애 대응\n설비의 실시간 상태 및 가동률 확인용 대시보드 제공\n에러 발생 시 즉각적 장애 감지 및 우회 로직 실행\n설비 상태 모니터링\n도입 시 장점 및 효과\n대량의 물동량을 일정한 속도로 처리하여 물리적 운영 안정성 확보\n센서 기반의 정밀 제어로 오피킹, 오분류 등 수작업 오류 차단\n설비 장애 시 신속한 대응을 통해 운영 중단시간 (Downtime) 최소화\n주요 활용 기술\nPLC Interface : 설비 제어기 (PLC)와 시스템간의 통신 기술\nRouting Logic : 컨베이어/ 셔틀 시스템 내 최단 이송 경로 계산\nSCADA : 설비 가동 상태 모니터링 및 데이터 수집 (원격 제어)\nSensor Fusion : 3D Dimensioner 및 Vision 등을 통한 실시간 객체 선별 (단, 도입 설비 및 Scope에 따라 다름)",
    "summary": "상위 작업 지시를 받아 컨베이어·분류기·셔틀 등의 실행과 경로를 제어합니다.",
    "features": [
      "이송 경로·합류 제어",
      "설비 지시·상태",
      "장애 대응"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "용어 보완: 원문의 WES 영문 표기는 Warehouse Execution System으로, WCS는 창고 제어 시스템으로 정리했습니다. 계층별 범위는 공급사·프로젝트마다 달라 인수인계를 합의해야 합니다.",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "ecs",
    "name": "ECS · 설비 제어",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / ECS · 설비 제어",
    "sourceExcerpt": "9. ECS (Equipment Control System, 설비 관리 시스템)\n역할\n- WCS보다 조금 더 하위 단계에서 개별 설비 기기와 통신을 전담하는 시스템으로 상위 지시를 하드웨어 신호로 물리적으로 변환해줌\n주요 기능\n메시지 프로토콜 변환\n소프트웨어 명령을 하드웨어가 이해하는 신호로 변환\n실시간 기기 응답 모니터링\n장비의 동작 완료여부 실시간 확인\n에러코드 분석\n설비 하드웨어 결함 발생 시 상세 에러 포인트 식별\n도입 시 장점 및 효과\n다양한 제조사의 설비를 동일한 표준 방식으로 제어 가능.\n소프트웨어와 하드웨어 제어 단을 분리하여 시스템 유지보수 용이성 증대주요 활용 기술\n주요 활용 기술\nSocket Communication: 장비 간 고속 데이터 송수신 기술.\nStandard Protocols: OPC-UA, MQTT 등 산업용 표준 통신 규약",
    "summary": "개별 설비의 통신·명령 변환·상태 응답을 담당하는 제어 계층입니다.",
    "features": [
      "프로토콜 변환",
      "동작 완료 감시",
      "에러 코드 처리"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "plc",
    "name": "PLC · 프로그래머블 제어기",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / PLC · 프로그래머블 제어기",
    "sourceExcerpt": "10. PLC (Programmable Logic Control, 프로그램 로직 제어)\n역할\n- 하드웨어 내부에 탑재되어 기계 장치를 직접 구동시키는 연산장치\n주요 기능\n입출력(I/O) 제어\n센서 신호를 받아 모터 및 실린더 구동\n순차 제어\n정해진 로직에 따라 장비를 순서대로 동작시킴\nSafety 제어\n비상 정지 등 설비와 작업자의 안전 로직 강제 실행\n도입 시 장점 및 효과\n산업현장의 고온, 진동 등 열악한 환경에서도 높은 동작 신뢰성 보장\n물리적 신호를 msec(밀리초) 단위로 즉각 처리하여 정밀 제어 가능\n주요 활용 기술\nLadder Logic: 전자회로 기반의 PLC 전용 프로그래밍 언어\nIndustrial Ethernet: 설비간 고속 통신을 위한 산업용 네트워크",
    "summary": "센서 입력과 구동기 출력을 처리하고 설비의 순차 동작을 수행합니다.",
    "features": [
      "입출력 제어",
      "순차 로직",
      "설비 인터록"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "안전 보완: 일반 PLC와 안전 PLC·안전 회로의 책임은 구분하고 별도 설계·검증해야 합니다.",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "sms",
    "name": "SMS · 소터 관리",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / SMS · 소터 관리",
    "sourceExcerpt": "11. SMS (Sorter Management System, 소터 관리 시스템)\n역할\n- 자동분류기(Sorter)의 운영을 전담하는 시스템으로 WMS로부터 출고 오더를 받게되면 어떤 상품을 몇 번 슈트(Chute)에 할당할지 결정하고 Sorter의 실시간 가동상태를 관리함\n주요 기능\nChute Mapping\n권역별, 택배사별 또는 배송 노선별로 Sorter의 배출구(Chute)를 할당하고 관리.\n특정 슈트가 가득 찼을 때(Full Chute) 예비 슈트로 물량을 돌리는 로직 수행.\n분류 로직 제어\n바코드 스캔 결과에 따라 실시간으로 분기 명령(Induction)을 내림.\n미인식(No-Read) 화물이나 오분류 화물을 별도의 리젝(Reject) 라인으로 유도\n실시간 Sorter 모니터링\nSorter의 속도, 처리량 (UPH, Unit Per Hour), 슈트별 적재 현황을 대시보드로 시각화\nSorter의 장애 및 고장 이상유무 감지\n도입 시 장점 및 효과\n분류 정확도 극대화\n수작업 분류 시 발생하는 오분류율을 가깝게 줄여 정확도 향상\n대량 물량 속도전 대응\n수천건의 오더를 초고속으로 분류하여 운영시간 단축\n유연한 노선 변경\n배송지 변경 및 택배사 추가 시 시스템 설정만으로 즉시 대응 가능\n주요 활용 기술\nScanning Technology\n고속 이동 중인 화물의 바코드를 읽는 6면 스캐너 또는 비전 기술\nTracking Logic\nSorter 위에서 화물의 위치를 mm 단위로 추적하여 정확한 시점에 배출시키는 기술.\nDynamic Chute Assignment\n물동량에 따라 슈트를 실시간으로 재배치하는 알고리즘.",
    "summary": "분류 목적지·슈트 할당과 분류기 운전 상태를 관리합니다.",
    "features": [
      "슈트 매핑",
      "미인식·리젝 처리",
      "분류 추적·모니터링"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "rcs",
    "name": "RCS · 로봇 관제",
    "group": "system",
    "process": "system",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅱ. 시스템 정의 / RCS · 로봇 관제",
    "sourceExcerpt": "12. RCS (Robot Control System, 로봇 제어 시스템)\n역할\n- 로봇 (AMR, AGV, 협동 로봇 등) 이동형 로봇 군단을 통합 제어하는 시스템으로 여러 대의 로봇들이 충돌 없이 최적의 경로로 이동하게 지휘함\n주요 기능\nTraffic Control (교통 제어)\n- 로봇간 경로 간섭 및 교차로 충돌 방지\nTask Allocation (업무 할당)\n작업 위치와 가장 가까운 로봇에게 업무 지시\n충전 관리\n로봇의 배터리 상태에 따른 자동 충전소 복귀 지시\n도입 시 장점 및 효과\n고정형 설비(컨베이어) 대비 유연한 물류 동선 설계 가능\n물동량 변화에 따라 로봇 대수를 조정하며 탄력적으로 운영 가능\n주요 활용 기술\nFleet Management: 다수의 이동체를 동시 제어하는 알고리즘.\nSLAM (자율주행): 로봇이 스스로 지도를 그리고 위치를 파악하는 기술",
    "summary": "이동 로봇의 작업 할당·교통·충전을 조정합니다.",
    "features": [
      "차량 배차",
      "교차로 점유·교통 제어",
      "충전 관리"
    ],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "명령·완료·재고 확정의 기준 시스템",
      "중복 명령·통신 단절·재시작 처리"
    ]
  },
  {
    "id": "barcode",
    "name": "Barcode · 1D 정보 매체",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Barcode · 1D 정보 매체",
    "sourceExcerpt": "Barcode\n역할\n고전적이면서도 안정적인 자동 인식 기술로 상품이나 박스에 고유 식별 번호를 부여하여 물류의 흐름 (Tracking & Tracing)을 관리하기 위한 기초 데이터 생성\n주요 기능\n고유 식별자 부여: SKU (Stock Keeping Unit) 단위의 상품 식별 및 물류센터 내 가장 기본이 되는 데이터 규격 제공\n단순 스캐닝: 레이저 혹은 이미지 센서를 통해 선형 패턴을 디지털 데이터로 변환\n시스템 연동: ERP, WMS에 입출고 정보를 즉시 전송하여 재고 실시간 반영\n(단, 입고 검수 완료된 후에 입고 예정정보와 품목과 수량이 알맞게 들어왔는지 확인하기 위해 맵핑하는 경우도 있음)\n도입 시 장점 및 효과\n매우 낮은 도입 비용: 라벨 인쇄 비용이 저렴하며 대량의 물동량 처리에 적합\n높은 범용성: 전세계 표준 규격이 확립되어 있으며 협력사 및 유통망간 데이터 호환성이 뛰어남\n주요 활용 기술 및 비용\n기술 : 레이저 스캐닝 기술, 선형 심볼로지 (Code 39, Code 128 등)\n비용 : 매우 낮음, 라벨당 수원 미만이며 스캐너 제품은 수십만원 내외\n88코드 vs GS1-128코드\n88코드 (EAN-13, 국제 유통 표준)\n: 전세계 어디서나 통용되는 국제 표준 상품 식별 번호로 소매점(마트, 편의점)의 계산대에서도 상품 식별 가능\n: 앞 3자리 880은 대한민국 의미하므로 흔히 88코드라 많이 부름\n바코드 구성\n: 바코드 구성은 크게 국가번호 (3자리), 제조업체 번호(4~5자리), 자체 상품번호(3~5자리), 체크 digit(1자리)로 구성됨\n고정 데이터\n: 인쇄된 상품 패키지에 고정된 번호만 담겨있어 제조일자나 유통기한과 같은 가변데이터는 포함하기 어려움\n비용 : 보통 공장에서 Box나 상품에 Labelling 되어 들어오는 경우가 대다수\n물류 특정 규격 (GS1-128/ 구 EAN-128 Code)\n특징\n: Box나 PLT 단위의 물류 흐름을 관리하기 위한 규격\n: WMS와 연동하여 유통기한, 배치 번호를 추적하기 위해 사용\n가변 데이터\n: 응용 식별자 (AI, Application Identifier)를 사용하여 상품 코드 뿐만 아니라 유통기한, 제조 LOT 번호, 중량, 수량 등을 바코드에 맵핑\n: 가변 데이터에 담기는 정보에 따라 바코드 길이가 유동적으로 바뀜\n도입 시 장점 및 효과\n: 창고 내 Tracking, Tracing 용이/ 선입선출(FIFO)을 위한 데이터 정보 관리 가능\n: 오류 감소/ 수기로 관리하지 않기 때문에 정확도 확보 용이\n비용\n: 라벨프린터 or Auto Labeler를 통해 별도 출력 필요\n: 바코드 출력 후 바코드와 상품의 유통기한, 수량, 품목 등을 맵핑할 필요 有",
    "summary": "상품·물류 단위의 고유 식별 정보를 인쇄한 선형 코드입니다.",
    "features": [],
    "advantages": [
      "낮은 라벨 비용과 범용성"
    ],
    "constraints": [
      "라벨 가시성과 인쇄 품질",
      "고정 상품 코드와 LOT·유통기한 가변 정보 구분"
    ],
    "images": [
      "image4.png"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "qr",
    "name": "QR Code · 2D 정보 매체",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / QR Code · 2D 정보 매체",
    "sourceExcerpt": "QR Code\n역할\n기존의 바코드의 저장용량 한계를 극복하며 더 많은 정보 (URL, 제조 LOT 번호, 제조 이력)등을 작은 면적에 담아내는 고밀도 데이터 캐리어\n주요 기능\n대용량 정보 저장: 텍스트, 숫자 외에도 복잡한 한글데이터나 특수 기호 등을 직접 포함 가능\n360° 인식 가능: 방향에 무관하게 어느 각도에서든 스캔이 가능하며 전방향 인식 가능\n오류 복원 (Error Correction): 라벨 일부가 오염되거나 훼손되어도 데이터를 읽을 수 있게끔 알고리즘 내장\n도입 시 장점 및 효과\n스마트 기기 호환성: 전용 스캐너 외 스마트폰 카메라로 충분히 인식이 가능하여 작업 편의성 용이\n좁은 공간 활용 가능: 작은 크기로 인쇄하더라도 많은 정보 관리가 용이\n주요 활용 기술 및 비용\n기술: 이미지 센싱(Vision), Reed Solomon 오류 정정 알고리즘\n비용: 인쇄비용은 바코드와 유사하나 고성능 이미지 스캐너 필요할 수 있음 (일반 Barcode Reader보다 비쌈)\n적용\n다이소나 편의점에서 바코드와 QR 코드를 병행하여 사용하는 경우 多\n바코드 (1D): 결제와 재고관리 표준\n목적 : 계산대 (POS)에서 상품이 무엇인지 빠르게 인식하고 결제하기 위함\n이유: 전세계 공통 규격으로 어떤 제조사의 어떤 제품이 들어오든 즉시 판매 등록이 가능하며 데이터 구조가 단순하여 인식속도가 빠름\n한계: 숫자 13자리 외 유통기한이나 제조 이력 같은 상세정보 담기 힘듦\nQR코드 (2D): 상세 정보와 마케팅 도구\n목적: 유통기한 관리, 복합 결제, 멤버십 연동 및 상세정보 전달 등\n이유\n: 신선식품 관리 편의점의 삼각김밥이나 도시락처럼 신선식품은 QR코드에 제조일시 정보를 담아 상품 결제를 원천 차단함 (Time Out Service)\n: 간편 결제 등의 수단\n: ex. 무신사 오프라인 매장의 Price tag의 QR Code → 온라인몰 내 해당 상품 사이트 추적 기능",
    "summary": "LOT·이력 등 정보를 작은 면적에 표현하는 2차원 코드입니다.",
    "features": [],
    "advantages": [
      "높은 정보 밀도와 오류 정정"
    ],
    "constraints": [
      "인쇄 밀도·조명·반사 조건",
      "코드 내용과 실제 상품의 매핑"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "rfid",
    "name": "RFID · 무선 정보 매체",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / RFID · 무선 정보 매체",
    "sourceExcerpt": "RFID (Radio Frequency Identification)\n역할\n물리적 접촉이나 가시광선 없이 무선 주파수를 통해 다수의 정보를 동시에 인식하는 기술로, 물류 센터 내 '무중단/비대면 인식'을 구현하는 핵심 역할을 함.\n주요 기능\n비가시성 인식 (Non-Line-of-Sight): 박스 내부에 상품이 들어있어도 겉에서 스캔하지 않고 한꺼번에 인식 가능.\n대량 동시 인식 (Bulk Reading): 수백 개의 태그를 초당 수십 개 이상 동시에 읽어 들여 검수 시간 단축.\n데이터 쓰기/수정: 바코드와 달리 태그 내 정보를 필요에 따라 실시간으로 수정하거나 업데이트 가능.\n도입 시 장점 및 효과\n검수 리드타임 극대화: 전수 검사를 단 몇 초 만에 완료하여 인건비 절감 및 입출고 속도 향상.\n실시간 위치 추적: 안테나 게이트 통과 시 자동으로 이동 경로가 기록되어 데이터 누락 방지.\n재고 정확도 향상: 일일이 Barcode 및 육안검수 하지 않고 RFID Handhelder로 충분히 재고 검수 가능\n주요 활용 기술 및 비용\n기술: UHF(극초단파) 무선 통신 기술, Anti-collision(충돌 방지) 알고리즘\n비용: [높음] 태그당 수십~수백 원의 소모품 비용 발생 및 고가의 안테나/리더기 인프라 구축 비용 필요.\nRFID Tag 중첩으로 인해 정보간 간섭 발생 가능/ 리더기의 출력을 조정하거나 원거리 인식이 가능한 UHF(극초단파) 대역을 사용하거나 차폐 구간을 만들어 정보 정확도 향상\n적용\n의류에 적용 (ex. 유니클로): 상품이 물류센터에 입고되었을 때 물론 품질을 위한 육안검수는 진행되나 혼적된 상품 유무 판단 및 입고 수량 판단에 적용\n: 매장 내 상품 재고 검수 시에도 RFID Hand helder로 검수\n: 상품 계산 시에도 RFID Reader 도입하여 Sales Person 인원 감축",
    "summary": "무선 태그를 이용해 비접촉 식별과 다수 태그 읽기를 지원합니다.",
    "features": [],
    "advantages": [
      "가시선 없이 태그 식별 가능"
    ],
    "constraints": [
      "금속·액체·태그 방향에 따른 영향",
      "인접 라인 오인식과 차폐·안테나 조정"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "bcr",
    "name": "Barcode Reader · BCR",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Barcode Reader · BCR",
    "sourceExcerpt": "Barcode Reader (BCR)\n역할\n가장 기초적인 데이터 캡처 장비로 인쇄된 바코드의 검은 막대와 흰 공백의 반사율 차이를 디지털 신호로 변환하여 상품의 고유 번호를 시스템에 입력하는 역할을 함\n주요 기능\n디코딩(Decoding): 레이저나 LED 광원을 쏘아 바코드의 수치 데이터를 추출\n포커싱: 원거리 혹은 근거리의 바코드를 자동으로 초점 맞춰 인식\n도입 시 장점 및 효과\n안정성 및 속도: 단순한 구조로 인식 속도가 매우 빠르고 데이터 처리 부하가 적음\n사용 편의성\n: 교육 없이도 누구나 사용할 수 있을만큼 직관적임\n주요 활용 기술 및 비용\n기술\n: 레이저 스캐닝 기술, CCD(Charge Coupled Device) 센서 기술\n비용\n: (최저) 가장 저렴하며 유.무선 형태에 따라 수십만원대로 구축 가능\n단점 및 제약사항\n인식 가시성 확보 필수 (Line-of-Sight)\n: 스캐너 광원과 바코드가 일직선상에 있어야 하며, 장애물이 있으면 인식 불가\n낮은 오염 저항성\n: 바코드 표면이 긁히거나 잉크가 번지는 등 조금만 훼손되어도 인식률이 급격히 떨어짐\n데이터 수정 불가\n: 한 번 인쇄된 바코드의 정보는 물리적으로 변경할 수 없어, 정보 갱신 시 라벨을 새로 출력 및 부착 필요\n단방향 인식\n: 바코드의 각도가 스캐너와 평행하지 않으면 인식이 어려워 작업자가 각도를 일일이 맞춰야 함.",
    "summary": "인쇄된 선형 코드의 광학 패턴을 디지털 식별자로 변환합니다.",
    "features": [],
    "advantages": [
      "범용 인터페이스와 단순 운용"
    ],
    "constraints": [
      "가시성·오염·코드 방향 확인"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "qr-reader",
    "name": "QR Code Reader",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / QR Code Reader",
    "sourceExcerpt": "QR Code Reader\n역할\n카메라 렌즈를 통해 이미지를 촬영하듯 코드를 읽는 방식으로, 바코드보다 훨씬 많은 정보량(가변 데이터)을 가진 2차원 코드를 해석\n주요 기능\n이미지 프로세싱\n촬영된 이미지에서 QR 코드 영역을 찾아내고, 오염되거나 훼손된 부분을 알고리즘으로 복원\n전방향(Omni-directional) 인식\n코드가 가로, 세로, 대각선 어느 방향으로 놓여있어도 즉시 인식\n도입 시 장점 및 효과\n데이터 확장성: 유통기한, 로트번호 등 상세 정보를 한 번의 스캔으로 인식 가능\n내구성 강화\n: 라벨의 일부가 손상되어도 에러 정정 기능을 통해 데이터 누락 없이 작업 가능\n주요 활용 기술 및 비용\n기술\n: CMOS 이미지 센서 기술, Reed-Solomon 에러 교정 알고리즘\n비용\n: [낮음~중간] 일반 바코드 리더기보다 약간 높으나, 최근에는 가격 차이가 많이 좁혀진 추세\n단점 및 제약사항\n인식 속도의 상대적 저하\n: 이미지를 촬영하고 알고리즘으로 분석하는 과정을 거치기 때문에, 단순 레이저 방식인 1D 바코드 리더보다 연산 시간이 아주 미세하게 더 소요될 수 있음\n조명 환경의 영향\n: 카메라 기반 방식이므로 현장 조명이 너무 어둡거나, 반사가 심한 재질 위에 인쇄된 경우 인식 오류가 발생할 가능성이 높음\n고해상도 요구\n: 데이터 밀도가 높은 QR 코드의 경우, 인쇄 해상도가 낮으면 스캐너가 패턴을 구분하지 못해 인식에 실패",
    "summary": "카메라와 영상 처리로 2차원 코드를 해석합니다.",
    "features": [],
    "advantages": [
      "상세 이력 데이터 판독"
    ],
    "constraints": [
      "반사·조명·해상도·이동 중 노출 시간"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "rfid-reader",
    "name": "RFID Reader",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / RFID Reader",
    "sourceExcerpt": "RFID Reader\n역할\n안테나를 통해 무선 주파수 신호를 발사하여, 가시광선이 닿지 않는 곳에 있는 다수의 태그 정보를 비접촉 방식으로 수집하는 역할\n주요 기능\n일괄 인식 (Anti-collision)\n: 수백 개의 태그 신호가 충돌하지 않도록 제어하여 순식간에 데이터를 읽음\n데이터 쓰기 (Write)\n: 태그에 저장된 정보를 읽는 것뿐만 아니라, 필요한 정보를 태그 메모리에 기록\n도입 시 장점 및 효과\n검수 리드타임 극대화\n: 박스를 뜯지 않고 팔레트 단위로 통과만 해도 입출고 처리가 완료되어 작업 시간이 획기적 감소\n재고 가시성 확보\n: 매장이나 창고의 실시간 재고를 99% 이상의 정확도로 파악 가능\n주요 활용 기술 및 비용\n기술\n: UHF(극초단파) 무선 통신, RF 안테나 설계, 차폐 방지 알고리즘.\n비용\n: [높음] 안테나, 게이트, 미들웨어 등 초기 인프라 구축 비용이 크며 리더기 단가도 수백만 원대 해당\n단점 및 제약사항\n물리적 간섭(차폐)에 취약\n: 액체(전파 흡수)와 금속(전파 반사) 환경에서 인식률 급격히 저하\n전파 중첩 및 간섭\n: 여러 대의 리더기가 가까이 있을 경우 주파수 간섭이 발생하거나, 의도치 않은 옆 라인의 태그까지 읽히는 '오인식(Ghost Reading)' 문제 발생 가능\n높은 초기 투자비\n: 기기 자체의 가격뿐만 아니라 안테나 설치, 서버 미들웨어 구축 등 인프라 비용 등 타 기술 대비 비용이 높음\n태그 불량 리스크\n: 태그 내부의 안테나나 칩이 미세하게 파손될 경우 외관상 멀쩡해도 인식되지 않아 원인 파악이 어려움",
    "summary": "안테나와 RF 통신으로 태그를 읽고 지원 태그에 데이터를 씁니다.",
    "features": [],
    "advantages": [
      "일괄 식별과 비접촉 검수"
    ],
    "constraints": [
      "금속·액체 차폐",
      "리더 간 간섭·옆 라인 오인식"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "scanner",
    "name": "고정형 Scanner",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / 고정형 Scanner",
    "sourceExcerpt": "고정형 스캐너\n역할\n자동화설비에서 사람의 개입 없이 다량의 상품 정보를 고속으로 수집\n주요 기능\n자동 센싱(물체가 지나갈때만 인식), 고속 디코딩, PLC와의 실시간(Realtime)통신\n장점\n처리 속도: 빠른 연속 스캔 가능\n무인화: 작업자 없이 24시간 운영 가능하여 운영 비용 절감\n단점 및 제약사항\n유연성 부족\n: 설치된 위치에서만 인식이 가능하며, 상품의 바코드 방향이 틀어지면 인식하지 못함 (다각도 스캐너가 아닐 경우), 실제로 택배 및 이커머스 물류센터에서는 4면 바코드 많이 활용\n설치 비용\n: PDA 대비 초기 설치라인 공사 및 센서 비용이 높음",
    "summary": "설비 라인에서 상품 정보를 자동으로 수집합니다.",
    "features": [],
    "advantages": [
      "연속 흐름의 자동 판독"
    ],
    "constraints": [
      "설치 위치·판독 면·상품 자세",
      "미인식 시 리젝·수동 확인"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "pda",
    "name": "PDA · 휴대용 단말",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / PDA · 휴대용 단말",
    "sourceExcerpt": "PDA (Portable Digital Assistant)\n역할\n창고 내 곳곳을 이동하며 입고, 피킹, 재고 조사 등 사람의 판단이 필요한 수동 작업 지원\n주요 기능\n멀티 스캐닝(1D/2D/RFID), 무선 네트워크 연동, 작업 지시 화면을 위한 PC 및 모니터 필요\n장점\n기동성 및 유연성\n: 창고 내 어느 장소에서든 사용\n다목적성\n: 스캔뿐만 아니라 데이터 수정, 작업 결과 보고 등 복합적인 업무 처리 가 능\n단점 및 제약 사항\n처리 속도 한계: 작업자가 직접 조준해서 찍어야 하므로 대량의 물량을 처리하기엔 작업 속도가 느림\n유지보수\n: 파손, 분실, 배터리 충전 등 관리 필요",
    "summary": "작업자가 이동하며 피킹·입고·재고 조사 결과를 입력합니다.",
    "features": [],
    "advantages": [
      "이동성과 예외 작업 대응"
    ],
    "constraints": [
      "작업자 사이클",
      "배터리·무선 음영·분실 관리"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "weight",
    "name": "Weight Checker",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Weight Checker",
    "sourceExcerpt": "Weight Checker\n역할\n컨베이어 라인 위를 지나가는 상품의 무게를 실시간으로 측정하여, 설정된 기준값(마스터 무게)과 일치하는지 판정하는 장치\n주로 입고단에서 상품 무게 확인용으로 많이 활용함. 무게 기반으로 상품 수량 추정 가능\n로드셀 기술이 핵심이며 물류뿐만 아니라 식품/제약 분야의 중량 미달 방지용으로도 활용\nPLT는 컨베이어 하단에 넣기도 하며, box는 직점 무게를 달기도 함.\n주요 기능\n동중량 측정 (Dynamic Weighing)\n: 멈추지 않고 이동 중인 물체의 무게를 고정밀도로 산출\n오차 판별 및 알람\n: 허용 오차 범위를 벗어난 상품에 대해 NG(No Good) 신호를 발생시키거나 리젝으로 배출\n도입 시 장점 및 효과\n정확한 수량 검수\n: 낱개 상품의 무게를 알면, 박스 내 수량 누락 여부를 개봉 없이 확인 가능\n데이터 신뢰성\n: 입고 시 확정된 중량 데이터는 추후 출고 검수 시 오피킹을 잡아내는 기준점이 됨.\n단점\n진동이나 수평 상태에 예민하며, 컨베이어 속도가 너무 빠르면 측정 정밀도가 떨어질 수 있음",
    "summary": "상품 중량을 측정해 기준 중량과 대조하고 이상 화물을 판정합니다.",
    "features": [],
    "advantages": [
      "수량 누락 검수 보조",
      "입출고 검수 데이터 확보"
    ],
    "constraints": [
      "진동·수평도·컨베이어 속도에 따른 정밀도"
    ],
    "images": [
      "image7.png",
      "image8.jpeg"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "dimensioner",
    "name": "Size Checker · Dimensioner",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Size Checker · Dimensioner",
    "sourceExcerpt": "Size Checker\n역할\n상품의 가로, 세로, 높이를 측정하여 체적(Volume) 데이터를 생성하는 장치\n최근에는 스캔+중량+체적을 한 번에 처리하는 DWS(Dimensioning, Weighing, Scanning) 시스템으로 통합되는 추세임\n주요 기능\n체적 계산\n: 센서(적외선, 초음파, 비전 등)를 이용해 외곽 치수를 측정하고 부피 산출\n비정형 측정 (3D)\n: 박스뿐만 아니라 봉투나 불규칙한 모양의 물체 체적도 계산 가능\n도입 시 장점 및 효과\n적치 효율 최적화\n: 정확한 사이즈 정보를 바탕으로 창고 내 최적의 Location을 할당함\n운송비 산정\n: 부피, 무게(Volumetric Weight) 계산이 필요한 택배 및 항공 물류에서 과금의 근거가 됨\n단점\n투명한 비닐 포장이나 빛 반사가 심한 재질은 센서 오작동으로 인해 측정 오차가 발생할 수 있음",
    "summary": "상품의 길이·폭·높이를 계측해 체적과 규격 정보를 생성합니다.",
    "features": [],
    "advantages": [
      "보관 위치·운송비 산정 지원"
    ],
    "constraints": [
      "투명·반사 재질",
      "측정 범위·비정형 포장 오차"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "vision",
    "name": "Vision Inspector",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Vision Inspector",
    "sourceExcerpt": "Vision Inspector\n역할\n카메라와 이미지 프로세싱 알고리즘을 통해 상품의 외관 상태를 분석하고 특이사항을 잡아내는 장치\n딥러닝 기반의 알고리즘을 적용하여 갈수록 인식률이 높아지고 있으며, 단순 스캔 이상의 '판단' 영역을 담당 (작업자 육안 검수 Process 대체)\n주요 기능\n외관 결함 검사\n: 박스의 파손, 터짐, 오염 여부를 영상 분석으로 판별\nOCR 판독\n: 유통기한, 제조번호(Lot) 등 텍스트 정보를 읽어 데이터화 함\n라벨 부착 확인\n: 라벨이 정위치에 붙어 있는지, 인쇄 상태가 불량하지 않은지 체크\n설비 내 위치 확인\n: Cross Belt Sorter같은 경우 비전을 활용하여 위치 확인 후 정위치에 오도록 제어\n도입 시 장점 및 효과\n전수 검사 자동화\n: 육안으로 확인하던 검수 작업을 자동화하여 인건비를 줄이고 검사 누락 방지\n클레임 방지\n: 입고 당시의 상품 상태를 이미지 데이터로 남겨, 추후 발생할 수 있는 책임 소재를 명확히 함.\n단점\n조명(밝기, 각도) 환경에 매우 민감하며, 복잡한 비정형 불량을 잡아내려면 고도의 AI 학습 필요",
    "summary": "영상 분석으로 외관 불량·문자·라벨 상태를 판정합니다.",
    "features": [],
    "advantages": [
      "전수 검사와 상태 증빙"
    ],
    "constraints": [
      "조명·배경 조건",
      "불량 유형별 학습·검증 데이터"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "최대·최소 상품, 판독/계측 속도와 오류 처리",
      "데이터와 화물 ID의 일치·상위 시스템 전달"
    ]
  },
  {
    "id": "auto-labeler",
    "name": "Auto Labeler",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Auto Labeler",
    "sourceExcerpt": "Auto Labeler vs Label Printer\n(좌) Auto Labeler, (우) Label Printer\n구분\nAuto Labeler (자동)\nLabel Printer(수동)\n핵심 기능\n부착 (Applying)\n인쇄 (Printing)\n노동력\n기계가 알아서 부착\n사람 개입 필요\n속도\n수십~수백개/ min\n작업자 역량에 따라 속도 다름\n정밀도\n센서로 항상 동일 위치에 부착\n작업자가 붙이므로 부착 위치 다를 수 있음\n가격\n수백 ~ 수천만원대 (비쌈)\n수십만원대 (저렴)",
    "summary": "라벨을 자동 부착하는 장치로 인쇄 기능의 포함 범위는 장비 구성을 확인합니다.",
    "features": [
      "상품 도착 검지와 부착 타이밍",
      "라벨 위치·인쇄 내용 검증"
    ],
    "advantages": [],
    "constraints": [],
    "images": [
      "image5.jpeg"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "인쇄·부착 범위와 소모품 비용",
      "라벨 재발행·미부착 처리"
    ]
  },
  {
    "id": "label-printer",
    "name": "Label Printer",
    "group": "equipment",
    "process": "inbound",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Label Printer",
    "sourceExcerpt": "Auto Labeler vs Label Printer\n(좌) Auto Labeler, (우) Label Printer\n구분\nAuto Labeler (자동)\nLabel Printer(수동)\n핵심 기능\n부착 (Applying)\n인쇄 (Printing)\n노동력\n기계가 알아서 부착\n사람 개입 필요\n속도\n수십~수백개/ min\n작업자 역량에 따라 속도 다름\n정밀도\n센서로 항상 동일 위치에 부착\n작업자가 붙이므로 부착 위치 다를 수 있음\n가격\n수백 ~ 수천만원대 (비쌈)\n수십만원대 (저렴)",
    "summary": "라벨을 인쇄하며 부착 작업은 별도로 구성합니다.",
    "features": [
      "라벨 발행과 식별 정보 매핑"
    ],
    "advantages": [],
    "constraints": [],
    "images": [
      "image6.jpeg"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "발행 주체와 중복 라벨 방지",
      "부착 작업 인력·소모품 비용"
    ]
  },
  {
    "id": "selective",
    "name": "Selective Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Selective Rack",
    "sourceExcerpt": "일반 Selective Rack (Standard Rack)\n특징: 보편적인 형태로 지게차가 PLT 단위로 물건을 넣고 빼는 방식\n장점: 구성이 단순하고 가격이 저렴하며 모든 PLT에 즉시 적용 가능\n단점: 통로 면적을 많이 차지하며 보관 효율(밀도)이 낮은편이고, 일반적인 지게차가 회전 가능하도록 통로 폭을 3~3.5m 정도 확보 필요: 건물의 층별 높이에 따라 3,4단 구성이 달라짐",
    "summary": "지게차가 PLT를 직접 입출고하는 일반 랙입니다.",
    "features": [],
    "advantages": [
      "단순한 구성",
      "각 PLT에 직접 접근"
    ],
    "constraints": [
      "통로 면적과 지게차 회전 공간"
    ],
    "images": [
      "image9.jpeg"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "vna",
    "name": "VNA Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / VNA Rack",
    "sourceExcerpt": "VNA Rack (Very Narrow Aisle Rack)\n특징: 통로폭을 극단으로 줄여서 보관 효율을 줄인 상태로 전용 장비(VNA트럭 및 3방향 지게차)를 적용하며 통로폭은 1.7~ 2m정도로 매우 좁음\n장점: 일반 Rack 대비 보관 밀도가 훨씬 높고 모든 PLT에 직접 적용 가능\n단점: 바닥 수평도가 정밀해야하며 지게차 유도를 위한 레일이나 자기유도선 설계가 필수적임",
    "summary": "협폭 통로와 전용 장비로 보관 밀도를 높이는 랙입니다.",
    "features": [],
    "advantages": [
      "통로 면적 절감",
      "PLT 직접 접근"
    ],
    "constraints": [
      "전용 장비·유도 방식",
      "정밀한 바닥 평탄도"
    ],
    "images": [
      "image11.png"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "order-picking",
    "name": "Order Picking Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Order Picking Rack",
    "sourceExcerpt": "Order Picking Rack\n특징: 피킹 시 PLT 단위 피킹이 아닌 Box 및 낱개 단위 피킹이 필요한 경우 적용되며 작업자가 물건을 집어갈 수 있도록 Picking에 최적화된 Rack: 하부피킹형과 메자닌형으로 나뉘며 - 하부 피킹형 : 1~2단은 작업자가 손으로 피킹 가능하도록 Shelf Rack을 깔거나 Flow Rack을 설치하고 상부 3단 이상은 재고 보관용 PLT를 적치하는 혼합형이 있음- 메자닌형 : 공간을 복층으로 나누어 각 층에서 오더피킹이 용이하도록 설계\n장점: 일반 Rack 대비 보관 밀도가 훨씬 높고 모든 PLT에 직접 적용 가능\n단점 : 바닥 수평도가 정밀해야하며 지게차 유도를 위한 레일이나 자기유도선 설계가 필수적임",
    "summary": "Box·낱개 피킹을 위해 하부 피킹면 또는 메자닌을 구성하는 랙입니다.",
    "features": [],
    "advantages": [
      "피킹면과 상부 재고의 결합"
    ],
    "constraints": [
      "작업 높이와 보충 동선"
    ],
    "images": [
      "image12.png"
    ],
    "appType": null,
    "note": "원문의 장단점 일부가 VNA 항목과 중복되어 피킹 동선·보충·작업성은 프로젝트에서 재확인해야 합니다.",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "drive-in",
    "name": "Drive In Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Drive In Rack",
    "sourceExcerpt": "Drive in Rack\n[특징] 지게차가 랙 내부로 직접 운전해서 들어가 화물을 적치하고 인출함(LIFO. Last in First Out)방식/ 회전율이 낮은 대량 재고에 적합\n[장점]\n- 통로 면적을 최소화하여 보관밀도가 매우 높음\n- 구조가 상대적으로 단순하여 고밀도 시스템 중 설치비가 저렴\n- 소품종 대량 보관에 용이\n[단점]\n- (안전성) 지게차가 좁은 Rack 사이를 드나들어 지게차 운전 시 Rack Post와의 충돌 위험 有\n- (속도) 저속 주행이 강제되어 입출고 속도가 느림\n- (허니커밍(Honeycombing)): 한 라인이 꽉 차지 않으면 공간 낭비 발생 위험 有",
    "summary": "지게차가 랙 내부로 진입하며 일반적으로 한쪽에서 입출고하는 LIFO 구성입니다.",
    "features": [],
    "advantages": [
      "소품종 대량의 높은 보관 밀도"
    ],
    "constraints": [
      "랙 충돌 위험",
      "허니커밍과 낮은 접근성"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "drive-through",
    "name": "Drive Through Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Drive Through Rack",
    "sourceExcerpt": "Drive Through Rack\n[특징] Drive in Rack과 유사한 형태로 랙의 전후면이 모두 개방되어있어 지게차 통과 가능, FIFO(First in, First Out) 방식 적용\n[장점]\n완벽한 선입선출 지원: 고밀도 적층 랙 중 PLT 플로우랙과 더불어 선입선출이 가능한 몇 안되는 방식이며 유통기한이 중요한 식품 및 화학산업에서 주로 사용\n보관밀도 극대화: 일반 PLT Rack처럼 중간중간 통로를 만들지 않아 창고의 가용 면적 대비 용량 향상 가능\n작업 동선 분리 가능: 입출고 전용통로를 엄격히 분리하여 지게차끼리 마주치거나 엉키는 동선 간섭을 최소화함.\n[단점]\n공간 효율의 역설: 양쪽에 지게차 주행 통로를 확보해야하기 때문에 drive in rack에 비해 통로 점유율이 높음\n구조적 안정성 취약: 드라이브인랙에 비해 브레싱 등 구조적 요소가 부족하기 때문에 구조적으로 취약할 수 있음\n안전사고 위험: 지게차가 랙 깊숙히 진입해야하므로 Rack Post와의 충돌 위험 有\n유연성 부족: 1 Line당 1SKU 적치 시 공간 효율이 떨어짐/ Drive in Rack처럼 허니커밍 현상 발생 가능",
    "summary": "전후면을 개방해 양쪽 통로에서 입출고하는 랙입니다.",
    "features": [],
    "advantages": [
      "입출고 동선 분리",
      "FIFO 운용 구성 가능"
    ],
    "constraints": [
      "양쪽 통로 면적",
      "실제 적치·출고 순서 관리"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "pushback",
    "name": "Pushback Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Pushback Rack",
    "sourceExcerpt": "Pushback Rack\n[특징] 앞쪽에서 PLT를 밀어 넣어 경사진 레일위의 카트가 뒤로 밀려나며 적치되는 방식/ LIFO (Last in, First Out) 후입선출 방식\n[장점]\nDrive in Rack보다 작업속도가 훨씬 빠름 (지게차 진입이 불필요하여 안정적)\n지게차 충돌 위험이 적어 유지보수 비용 절감\n통로별로 다른 SKU 관리 가능하여 Drive in Rack에 비해 유연함\n[단점]\n- 레일과 카트 시스템으로 인해 설치 비용이 비쌈\n- 경사면을 이용하므로 Rack의 유효높이에 한계 有\n상품 특성별 (ex. 유체) 상품 보관 시 화물 쏠림 및 무게중심 이동 등으로 인한 Slothing Effect에 대한 대비 필요",
    "summary": "경사 레일·카트에 PLT를 밀어 넣고 앞쪽에서 꺼내는 LIFO 구성입니다.",
    "features": [],
    "advantages": [
      "랙 내부 지게차 진입 감소"
    ],
    "constraints": [
      "레일·카트 비용",
      "유체 화물의 무게중심 이동"
    ],
    "images": [],
    "appType": null,
    "note": "",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "plt-flow",
    "name": "PLT Flow Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / PLT Flow Rack",
    "sourceExcerpt": "PLT Flow Rack\n[특징]\n: Rack 뒤쪽에서 PLT를 넣으면 경사진 Roller를 타고 앞쪽으로 화물이 스스로 굴러 내려오는 방식\n: 입/출구가 분리되어 중력을 이용하며 속도를 조절하며 브레이크가 포함됨\n: FIFO (First in, First Out) 방식으로 진행",
    "summary": "뒤쪽 투입 후 경사 롤러를 따라 앞쪽으로 이동하는 중력식 랙입니다.",
    "features": [],
    "advantages": [
      "입출구 분리",
      "FIFO 운용 구성"
    ],
    "constraints": [
      "브레이크·속도 조절",
      "팔레트 하부 형상·중량 범위"
    ],
    "images": [
      "image13.png"
    ],
    "appType": null,
    "note": "",
    "checks": [
      "적재 PLT 외형·총중량·팔레트 하부 형상",
      "셀 주소·제외 셀·유효 높이·바닥 및 구조 조건",
      "FIFO/LIFO는 레이아웃과 운영 규칙을 함께 확인"
    ]
  },
  {
    "id": "mobile-rack",
    "name": "Mobile Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Mobile Rack",
    "sourceExcerpt": "Mobile Rack",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [
      "image14.jpeg"
    ],
    "appType": null,
    "note": "원문에는 형상 사진만 있으며 상세 기능·사양 설명은 없습니다.",
    "checks": [
      "가동 랙 통로 개방·점유 인터록",
      "레일·바닥 조건과 비상 탈출"
    ]
  },
  {
    "id": "shuttle-rack",
    "name": "Shuttle Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Shuttle Rack",
    "sourceExcerpt": "Shuttle Rack",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "cantilever",
    "name": "Cantilever Rack",
    "group": "equipment",
    "process": "storage",
    "units": [],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Cantilever Rack",
    "sourceExcerpt": "Cantilever Rack",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "unit-rack",
    "name": "Unit Rack for AS/RS",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Unit Rack for AS/RS",
    "sourceExcerpt": "Unit Rack for AS/RS",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "building-rack",
    "name": "Building Rack for AS/RS",
    "group": "equipment",
    "process": "storage",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Building Rack for AS/RS",
    "sourceExcerpt": "Building Rack for AS/RS",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "shelf",
    "name": "Standard Shelf Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Standard Shelf Rack",
    "sourceExcerpt": "Standard Shelf Rack",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "box-flow",
    "name": "Box Flow Rack",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Box Flow Rack",
    "sourceExcerpt": "Box Flow Rack",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "carousel",
    "name": "Carousel",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Carousel",
    "sourceExcerpt": "Carousel",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "mini-rack",
    "name": "Box Rack for Mini Loader",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Box Rack for Mini Loader",
    "sourceExcerpt": "Box Rack for Mini Loader",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "multi-rack",
    "name": "Box Rack for Multi Shuttle",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Box Rack for Multi Shuttle",
    "sourceExcerpt": "Box Rack for Multi Shuttle",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "grid-rack",
    "name": "Grid Rack for Autostore",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Grid Rack for Autostore",
    "sourceExcerpt": "Grid Rack for Autostore",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "portable-rack",
    "name": "Portable Rack for AMR",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Portable Rack for AMR",
    "sourceExcerpt": "Portable Rack for AMR",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "vertical-rack",
    "name": "Rack for Vertical Robot",
    "group": "equipment",
    "process": "storage",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Rack for Vertical Robot",
    "sourceExcerpt": "Rack for Vertical Robot",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "asrs",
    "name": "Stacker Crane · PLT AS/RS",
    "group": "equipment",
    "process": "putaway",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Stacker Crane · PLT AS/RS",
    "sourceExcerpt": "Stacker Crane · PLT AS/RS",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "asrs",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "plt-shuttle",
    "name": "PLT Shuttle",
    "group": "equipment",
    "process": "putaway",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / PLT Shuttle",
    "sourceExcerpt": "PLT Shuttle",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "plt-shuttle",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "mini-loader",
    "name": "Mini Loader",
    "group": "equipment",
    "process": "putaway",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Mini Loader",
    "sourceExcerpt": "Mini Loader",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "multi-shuttle",
    "name": "Multi-Shuttle",
    "group": "equipment",
    "process": "putaway",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Multi-Shuttle",
    "sourceExcerpt": "Multi-Shuttle",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "box-shuttle",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "forklift",
    "name": "Forklift",
    "group": "equipment",
    "process": "putaway",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Forklift",
    "sourceExcerpt": "Forklift",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "pallet-jack",
    "name": "Pallet Jack",
    "group": "equipment",
    "process": "putaway",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Pallet Jack",
    "sourceExcerpt": "Pallet Jack",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "agf",
    "name": "AGF · 무인 지게차",
    "group": "equipment",
    "process": "transport",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / AGF · 무인 지게차",
    "sourceExcerpt": "AGF · 무인 지게차",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "agf",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "chain",
    "name": "Chain Conveyor",
    "group": "equipment",
    "process": "transport",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Chain Conveyor",
    "sourceExcerpt": "Chain Conveyor",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "roller",
    "name": "Roller Conveyor",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Roller Conveyor",
    "sourceExcerpt": "Roller Conveyor",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "roller",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "belt",
    "name": "Belt Conveyor",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Belt Conveyor",
    "sourceExcerpt": "Belt Conveyor",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "belt",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "rgv",
    "name": "RGV",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / RGV",
    "sourceExcerpt": "RGV",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "rgv",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "oht",
    "name": "OHT",
    "group": "equipment",
    "process": "transport",
    "units": [],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / OHT",
    "sourceExcerpt": "OHT",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "spiral",
    "name": "Spiral Conveyor",
    "group": "equipment",
    "process": "vertical",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Spiral Conveyor",
    "sourceExcerpt": "Spiral Conveyor",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "plt-lift",
    "name": "PLT Lift",
    "group": "equipment",
    "process": "vertical",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / PLT Lift",
    "sourceExcerpt": "PLT Lift",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "plt-lift",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "box-lift",
    "name": "Box Lift",
    "group": "equipment",
    "process": "vertical",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Box Lift",
    "sourceExcerpt": "Box Lift",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "box-lift",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "agv",
    "name": "AGV",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "plt",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / AGV",
    "sourceExcerpt": "AGV",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "amr",
    "name": "AMR · 이송용 / 피킹용",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / AMR · 이송용 / 피킹용",
    "sourceExcerpt": "AMR · 이송용 / 피킹용",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "amr",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "acr",
    "name": "ACR",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / ACR",
    "sourceExcerpt": "ACR",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "wheel-sorter",
    "name": "Wheel Sorter",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Wheel Sorter",
    "sourceExcerpt": "Wheel Sorter",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "crossbelt",
    "name": "Cross Belt Sorter",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Cross Belt Sorter",
    "sourceExcerpt": "Cross Belt Sorter",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "tilt-tray",
    "name": "Tilt Tray Sorter",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Tilt Tray Sorter",
    "sourceExcerpt": "Tilt Tray Sorter",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "robot-sorter",
    "name": "Robot Sorter · T / H / 3D",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Robot Sorter · T / H / 3D",
    "sourceExcerpt": "Robot Sorter · T / H / 3D",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "narrow-belt",
    "name": "Narrow Belt Sorter",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Narrow Belt Sorter",
    "sourceExcerpt": "Narrow Belt Sorter",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "slide-shoe",
    "name": "Slide Shoe Sorter",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Slide Shoe Sorter",
    "sourceExcerpt": "Slide Shoe Sorter",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "flip-sorter",
    "name": "Flip Sorter",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Flip Sorter",
    "sourceExcerpt": "Flip Sorter",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "picking-display",
    "name": "DAS / DPS / APS",
    "group": "equipment",
    "process": "sorting",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / DAS / DPS / APS",
    "sourceExcerpt": "DAS / DPS / APS",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "case-erector",
    "name": "제함기 / 봉함기",
    "group": "equipment",
    "process": "packing",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / 제함기 / 봉함기",
    "sourceExcerpt": "제함기 / 봉함기",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "auto-bagger",
    "name": "Auto Bagger",
    "group": "equipment",
    "process": "packing",
    "units": [],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Auto Bagger",
    "sourceExcerpt": "Auto Bagger",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "wrapper",
    "name": "랩핑기",
    "group": "equipment",
    "process": "packing",
    "units": [
      "plt"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / 랩핑기",
    "sourceExcerpt": "랩핑기",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "telescopic",
    "name": "Telescopic Conveyor",
    "group": "equipment",
    "process": "dock",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Telescopic Conveyor",
    "sourceExcerpt": "Telescopic Conveyor",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "belt-loader",
    "name": "Belt Loader",
    "group": "equipment",
    "process": "dock",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Belt Loader",
    "sourceExcerpt": "Belt Loader",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "unloading-robot",
    "name": "컨테이너 하역 로봇",
    "group": "equipment",
    "process": "dock",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / 컨테이너 하역 로봇",
    "sourceExcerpt": "컨테이너 하역 로봇",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "gravity-roller",
    "name": "무구동 Roller Conveyor",
    "group": "equipment",
    "process": "dock",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / 무구동 Roller Conveyor",
    "sourceExcerpt": "무구동 Roller Conveyor",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "palletizer",
    "name": "Robot · Palletizer",
    "group": "equipment",
    "process": "robot",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Robot · Palletizer",
    "sourceExcerpt": "Robot · Palletizer",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "palletizer",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "depalletizer",
    "name": "Robot · Depalletizer",
    "group": "equipment",
    "process": "robot",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Robot · Depalletizer",
    "sourceExcerpt": "Robot · Depalletizer",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "depalletizer",
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "mixed-palletizer",
    "name": "Mixed Palletizer",
    "group": "equipment",
    "process": "robot",
    "units": [
      "box"
    ],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Mixed Palletizer",
    "sourceExcerpt": "Mixed Palletizer",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "delta",
    "name": "Delta Robot",
    "group": "equipment",
    "process": "robot",
    "units": [],
    "sourceKind": "listed",
    "sourceLocation": "Ⅲ. 설비 정의 / Delta Robot",
    "sourceExcerpt": "Delta Robot",
    "summary": "",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "취급 단위 표시는 SI 검토용 보완 분류입니다. 해당 기종의 실제 취급 규격과 동작은 공급사 확인이 필요합니다.",
    "checks": [
      "허용 화물 규격·하중과 실제 처리 사이클",
      "입출구 위치·높이·방향·연결 대상",
      "유지보수 공간·제어 인수인계·견적 범위"
    ]
  },
  {
    "id": "incline",
    "name": "Inclined Conveyor",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "supplement",
    "sourceLocation": "앱 설비 라이브러리 / SI 보완",
    "sourceExcerpt": "",
    "summary": "고저차가 있는 구간을 경사면으로 상승 이송합니다.",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "incline",
    "note": "앱 라이브러리 보완 항목입니다. 첨부 문서에 별도 항목이나 상세 설명이 없습니다.",
    "checks": [
      "기장과 수평 투영 길이·고저차 구분",
      "마찰·쏠림·곡선 반경과 화물 자세"
    ]
  },
  {
    "id": "decline",
    "name": "Declined Conveyor",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "supplement",
    "sourceLocation": "앱 설비 라이브러리 / SI 보완",
    "sourceExcerpt": "",
    "summary": "경사면을 따라 낮은 위치로 하강 이송합니다.",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "decline",
    "note": "앱 라이브러리 보완 항목입니다. 첨부 문서에 별도 항목이나 상세 설명이 없습니다.",
    "checks": [
      "기장과 수평 투영 길이·고저차 구분",
      "마찰·쏠림·곡선 반경과 화물 자세"
    ]
  },
  {
    "id": "curve",
    "name": "Curved Conveyor",
    "group": "equipment",
    "process": "transport",
    "units": [
      "box",
      "tote"
    ],
    "sourceKind": "supplement",
    "sourceLocation": "앱 설비 라이브러리 / SI 보완",
    "sourceExcerpt": "",
    "summary": "곡선 경로에서 이송 방향을 바꿉니다.",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": "curve",
    "note": "앱 라이브러리 보완 항목입니다. 첨부 문서에 별도 항목이나 상세 설명이 없습니다.",
    "checks": [
      "기장과 수평 투영 길이·고저차 구분",
      "마찰·쏠림·곡선 반경과 화물 자세"
    ]
  },
  {
    "id": "tc",
    "name": "TC · Transport Center",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / TC · Transport Center",
    "sourceExcerpt": "1) TC (Transport Center)\n- 통과형 물류 기능으로 물류센터 납품 시 점포별 발주량에 대하여 점별로 따로 검수 및 매입을 거치는 물류 형태",
    "summary": "- 통과형 물류 기능으로 물류센터 납품 시 점포별 발주량에 대하여 점별로 따로 검수 및 매입을 거치는 물류 형태",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": []
  },
  {
    "id": "dc-term",
    "name": "DC · Distribution Center",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / DC · Distribution Center",
    "sourceExcerpt": "2) DC (Distribution Center)\n- 보관 물류기능으로 물류센터 내 상품을 일정기간 보관하며 점포에서는 발주 시 점포로 점출하는 형태",
    "summary": "- 보관 물류기능으로 물류센터 내 상품을 일정기간 보관하며 점포에서는 발주 시 점포로 점출하는 형태",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": []
  },
  {
    "id": "pdc",
    "name": "PDC · Post Distribution Center",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / PDC · Post Distribution Center",
    "sourceExcerpt": "3) PDC (Post Distribution Center)\n- 총량 납품 물류기능으로 점포 발주를 본부에서 본부 발주 형태로 변경 발주하는 형태",
    "summary": "- 총량 납품 물류기능으로 점포 발주를 본부에서 본부 발주 형태로 변경 발주하는 형태",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": []
  },
  {
    "id": "asn",
    "name": "ASN · 입고 사전 정보",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / ASN · 입고 사전 정보",
    "sourceExcerpt": "4) ASN (Advanced Shipping Notice)\n- 제조업체와 도매업체가 상품을 실제로 창고에서 출하한 시점에서 그 상품에 관한 자세한 정보를 이용한 것을 말한다.",
    "summary": "- 제조업체와 도매업체가 상품을 실제로 창고에서 출하한 시점에서 그 상품에 관한 자세한 정보를 이용한 것을 말한다.",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "용어 보완: UOM은 Unit of Measure입니다. ASN의 발행·수신 시점은 공급자와 별도로 합의합니다.",
    "checks": []
  },
  {
    "id": "crossdock",
    "name": "Cross Dock",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / Cross Dock",
    "sourceExcerpt": "6) X Dock (Cross Dock)\n- 창고나 물류센터로 입고되는 상품을 보관하는 것이 아니라 곧바로 소매 점포에 배송하는 형태",
    "summary": "- 창고나 물류센터로 입고되는 상품을 보관하는 것이 아니라 곧바로 소매 점포에 배송하는 형태",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": []
  },
  {
    "id": "cbm",
    "name": "CBM · 체적",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / CBM · 체적",
    "sourceExcerpt": "9) CBM (Cubic Meter)\n- 체적, 제품의 최대 가로*세로*높이",
    "summary": "- 체적, 제품의 최대 가로*세로*높이",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": []
  },
  {
    "id": "bom",
    "name": "BOM · 자재 명세",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / BOM · 자재 명세",
    "sourceExcerpt": "10) BOM (Bill of Materials)\n- 특정 완제품 하나를 만드는데 어떠한 자재 (반제품, 구매품) 들로 구성되는지에 대한 정보를 담고있는 자재 명세서",
    "summary": "- 특정 완제품 하나를 만드는데 어떠한 자재 (반제품, 구매품) 들로 구성되는지에 대한 정보를 담고있는 자재 명세서",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "",
    "checks": []
  },
  {
    "id": "uom",
    "name": "UOM · 측정 단위",
    "group": "glossary",
    "process": "glossary",
    "units": [],
    "sourceKind": "detail",
    "sourceLocation": "Ⅲ. 설비 정의 / UOM · 측정 단위",
    "sourceExcerpt": "11) UOM (Unit of Materials)\n- 제품의 측정 단위",
    "summary": "- 제품의 측정 단위",
    "features": [],
    "advantages": [],
    "constraints": [],
    "images": [],
    "appType": null,
    "note": "용어 보완: UOM은 Unit of Measure입니다. ASN의 발행·수신 시점은 공급자와 별도로 합의합니다.",
    "checks": []
  }
];
