// Canonical Traditional Chinese source strings; user-authored content is not translated.
export const catalog=[
["未超出 580 MW 上限","Within the 580 MW cap","580 MW 한도 이내"],
 [
  "電壓介面審查",
  "Voltage interface review",
  "전압 접속 검토"
 ],
 [
  "此數值僅是假設全部功率可轉供至一台主變的算術比較；本圖無母聯，不代表可實現的 N−1 運轉。",
  "This is only an arithmetic comparison assuming all power could transfer to one transformer. There is no bus tie in this graph; this does not establish achievable N−1 operation.",
  "전체 출력을 한 변압기로 전환할 수 있다고 가정한 산술 비교입니다. 이 그래프에는 모선연계가 없으며 실현 가능한 N−1 운전을 의미하지 않습니다."
 ],
 [
  "結果來自已保存提案；左側輸入修改後需重新分析。",
  "Showing a saved proposal. Run analysis again after changing the inputs.",
  "저장된 변경안 결과입니다. 입력 변경 후 다시 분석하세요."
 ],
 [
  "設計基準預覽；尚未建立提案。",
  "Design baseline preview; no proposal selected.",
  "설계 기준 미리보기: 선택된 변경안이 없습니다."
 ],
 [
  "關閉其他分頁後重試",
  "Close other tabs, then retry",
  "다른 탭을 닫고 다시 시도"
 ],
 [
  "風場設備依賴圖，可點選設備查看詳細資訊",
  "Wind farm dependency graph; select equipment for details",
  "풍력단지 의존 관계도: 설비를 선택하여 세부정보 확인"
 ],
 [
  "EXC 採等電壓、分佈電容篩查：固定 OSS 端 pf = 0.95 且向 ONS 輸出正無功，無並聯補償。沿線無功 Q(x) = Qoss + xQc；取兩端電流較大值比較載流量，並積分沿線 I²R。未解算串聯電抗、電壓分佈及損失回饋；非完整潮流。",
  "EXC uses uniform-voltage distributed-capacitance screening: fixed OSS PF = 0.95 with positive reactive export toward ONS and no shunt compensation. Q(x) = Qoss + xQc. Compare the larger terminal current with ampacity and integrate I²R along the cable. Series reactance, voltage variation and loss feedback are not solved; this is not a full load flow.",
  "EXC는 일정 전압의 분포 정전용량 근사를 사용합니다. OSS 역률 0.95에서 ONS로 양의 무효전력을 송출하며 병렬 보상은 없습니다. Q(x) = Qoss + xQc. 양단 최대전류를 허용전류와 비교하고 선로 I²R을 적분합니다. 직렬 리액턴스, 전압 분포 및 손실 피드백을 풀지 않으며 완전한 조류계산이 아닙니다."
 ],
 [
  "兩回 EXC 均分有功。C = 0.18 μF/km/相、R = 0.03 Ω/km/相、60 Hz 為示範值。充電電流 Ic = ωCLVLL/√3，每回三相充電無功 Qc = ωCLVLL²。固定 OSS 端 pf = 0.95、正無功輸出至 ONS；以等電壓分佈電容模型估算兩端電流與沿線損失，取較大端電流比較裝置載流量。未含補償、串聯電抗及電壓分佈，需完整潮流與熱模型驗證。",
  "Two EXC circuits share active power. C = 0.18 μF/km/phase, R = 0.03 Ω/km/phase and 60 Hz are demo values. Ic = ωCLVLL/√3; three-phase Qc per circuit = ωCLVLL². With fixed OSS PF = 0.95 and positive reactive export toward ONS, a uniform-voltage distributed-capacitance model estimates terminal currents and conductor losses. Maximum terminal current is compared with installed ampacity. Compensation, series reactance and voltage variation are excluded; full load flow and thermal verification are required.",
  "EXC 2회선이 유효전력을 균등 분담합니다. C = 0.18 μF/km/상, R = 0.03 Ω/km/상, 60 Hz는 예시입니다. Ic = ωCLVLL/√3, 회선당 3상 Qc = ωCLVLL². OSS 역률 0.95와 ONS 방향 양의 무효전력 송출을 고정하고 일정 전압 분포 정전용량 모델로 양단 전류와 도체 손실을 추정합니다. 양단 최대전류를 설치조건 허용전류와 비교합니다. 보상, 직렬 리액턴스 및 전압 분포를 제외하며 완전한 조류 및 열 검증이 필요합니다."
 ],
 [
  "EXC 載流量利用率（含充電電流）",
  "EXC ampacity utilisation (including charging current)",
  "EXC 허용전류 이용률 (충전전류 포함)"
 ],
 [
  "舊版歷史結果未計入充電電流；請重新分析建立新提案。",
  "This historical result excludes charging current. Run a new analysis to create an updated proposal.",
  "이전 결과에는 충전전류가 제외되어 있습니다. 새 분석으로 제안을 생성하세요."
 ],
 [
  "EXC 充電電流與兩端比較",
  "EXC charging current and terminal comparison",
  "EXC 충전전류 및 양단 비교"
 ],
 [
  "每回充電電流",
  "Charging current per circuit",
  "회선당 충전전류"
 ],
 [
  "每回充電無功",
  "Charging reactive power per circuit",
  "회선당 충전 무효전력"
 ],
 [
  "OSS 端電流",
  "OSS terminal current",
  "OSS 단자 전류"
 ],
 [
  "ONS 端電流",
  "ONS terminal current",
  "ONS 단자 전류"
 ],
 [
  "最大端電流",
  "Maximum terminal current",
  "양단 최대전류"
 ],
 [
  "電流裕度",
  "Current margin",
  "전류 여유"
 ],
 [
  "EXC 電壓（kV）",
  "EXC voltage (kV)",
  "EXC 전압 (kV)"
 ],
 [
  "EXC 裝置載流量（A）",
  "Installed EXC ampacity (A)",
  "EXC 설치조건 허용전류 (A)"
 ],
 [
  "基準：220 kV / 800 A。請輸入改道後敷設條件及降額後的 EXC 允許電流；800 A 僅為示範值。",
  "Baseline: 220 kV / 800 A. Enter the derated EXC ampacity for the rerouted installation. 800 A is a demo value.",
  "기준: 220 kV / 800 A. 변경 경로의 설치조건과 감소계수를 반영한 EXC 허용전류를 입력하세요. 800 A는 예시입니다."
 ],
 [
  "接入風機單機容量（MW）",
  "Connected turbine rating (MW)",
  "연결 풍력터빈 단위 용량 (MW)"
 ],
 [
  "每台主變接入 20 部風機；以接入 MW / 0.95 計算所需 MVA，與提案主變額定容量比較。",
  "Each transformer connects 20 turbines. Required MVA = connected MW / 0.95, compared with the proposed transformer rating.",
  "주변압기마다 풍력터빈 20대가 연결됩니다. 필요 MVA = 연결 MW / 0.95이며 제안 변압기 정격과 비교합니다."
 ],
 [
  "EXC 載流量利用率（未含充電電流）",
  "EXC ampacity utilisation (excluding charging current)",
  "EXC 허용전류 이용률 (충전전류 제외)"
 ],
 [
  "EXC 電流未含充電電流；損失與充電無功使用固定示範 R、C，變更電壓後須重新確認電纜參數。",
  "EXC current excludes charging current. Loss and charging estimates use fixed demo R and C; verify cable parameters after voltage changes.",
  "EXC 전류는 충전전류를 제외합니다. 손실과 충전 무효전력은 고정 예시 R, C를 사용하며 전압 변경 후 케이블 정수를 확인해야 합니다."
 ],
 [
  "電壓變更：需檢討主變高壓側、開關設備、終端、絕緣及 ONS 介面；未自動升級設備。",
  "Voltage change: review transformer HV windings, switchgear, terminations, insulation and ONS interfaces. Equipment is not automatically upgraded.",
  "전압 변경: 주변압기 고압측, 개폐장치, 종단, 절연 및 ONS 접속을 검토해야 합니다. 설비는 자동 변경되지 않습니다."
 ],
 [
  "主變負載超過額定容量，需調整容量或運轉方式。",
  "Transformer loading exceeds its rating; revise the rating or operation.",
  "주변압기 부하가 정격을 초과합니다. 용량 또는 운전방식을 조정하세요."
 ],
 [
  "主變負載未超過額定容量，仍需確認冷卻與無功工況。",
  "Transformer loading is within its rating; verify cooling and reactive-power conditions.",
  "주변압기 부하가 정격 이내입니다. 냉각 및 무효전력 조건을 확인해야 합니다."
 ],
 [
  "請輸入大於 0 的 EXC 電壓。",
  "Enter an EXC voltage greater than zero.",
  "0보다 큰 EXC 전압을 입력하세요."
 ],
 [
  "請輸入大於 0 的 EXC 裝置載流量。",
  "Enter an installed EXC ampacity greater than zero.",
  "0보다 큰 EXC 설치조건 허용전류를 입력하세요."
 ],
 [
  "請輸入大於 0 的接入風機容量。",
  "Enter a connected turbine rating greater than zero.",
  "0보다 큰 연결 풍력터빈 용량을 입력하세요."
 ],
 [
  "兩回 EXC 各承擔一半有功，電壓依提案設定。800 A 為虛構基準裝置載流量。R = 0.03 Ω/km/相、C = 0.18 μF/km/相、60 Hz 為固定示範假設；電壓或路徑改變須重新核對。電流與損失估算未計入充電電流、護套損失及分佈電壓。",
  "Two EXC circuits share active power equally at the proposed voltage. Baseline installed ampacity is a fictional 800 A. R = 0.03 ohm/km/phase, C = 0.18 microfarad/km/phase and 60 Hz are fixed demo assumptions requiring revalidation after voltage or route changes. Current and losses exclude charging current, sheath losses and distributed voltage.",
  "EXC 2회선이 제안 전압에서 유효전력을 균등 분담합니다. 기준 설치조건 허용전류 800 A는 가상 값입니다. R = 0.03 ohm/km/상, C = 0.18 microfarad/km/상, 60 Hz는 고정 예시이며 전압 또는 경로 변경 시 재검토해야 합니다. 전류와 손실은 충전전류, 시스 손실 및 분포 전압을 제외합니다."
 ],
 [
  "容量或 EXC 電壓變更需確認主變高壓側、開關設備、終端、絕緣、ONS 介面及保護整定；本原型不自動更換設備或推算缺少資料的短路結果。",
  "Rating or EXC voltage changes require transformer HV, switchgear, termination, insulation, ONS interface and protection reviews. This prototype does not automatically replace equipment or infer fault results without data.",
  "용량 또는 EXC 전압 변경 시 주변압기 고압측, 개폐장치, 종단, 절연, ONS 접속 및 보호설정을 검토해야 합니다. 설비 자동 교체나 자료 없는 고장 계산은 수행하지 않습니다."
 ],
 [
  "IAC 裝置載流量（A）",
  "Installed IAC ampacity (A)",
  "IAC 설치조건 허용전류 (A)"
 ],
 [
  "請填入適用裝置條件、降額後的每串匯流段允許電流。700 A 僅為示範預設值。",
  "Enter the allowable collection-end current per string after installation derating. 700 A is a demo default only.",
  "설치조건에 따른 저감계수를 적용한 스트링별 집전 말단 허용전류를 입력하세요. 700 A는 데모 기본값입니다."
 ],
 [
  "8 串 × 5 部 · 每串 66 kV · 依提案容量分析",
  "8 strings × 5 turbines · 66 kV · Analyse proposed rating",
  "8개 스트링 × 5기 · 66 kV · 제안 정격으로 분석"
 ],
 [
  "IAC 載流量利用率",
  "IAC ampacity utilisation",
  "IAC 허용전류 이용률"
 ],
 [
  "裝置載流量比較",
  "Installed ampacity comparison",
  "설치조건 허용전류 비교"
 ],
 [
  "累計風機數",
  "Cumulative turbine count",
  "누적 터빈 수"
 ],
 [
  "區段電流（A）",
  "Segment current (A)",
  "구간 전류 (A)"
 ],
 [
  "僅將 5 部匯流段與輸入載流量比較；其餘區段需各自的電纜規格。未計入海纜充電電流、損失及電壓差異。",
  "Only the five-turbine collection-end segment is compared with the entered ampacity. Other segments need their own cable ratings. Charging current, losses and voltage differences are excluded.",
  "터빈 5기 집전 말단 구간만 입력한 허용전류와 비교합니다. 나머지 구간은 각각의 케이블 정격이 필요합니다. 충전전류, 손실 및 전압 차이는 제외합니다."
 ],
 [
  "超過裝置載流量，需調整設計或限制輸出。",
  "Exceeds installed ampacity: revise the design or limit output.",
  "설치조건 허용전류 초과: 설계 변경 또는 출력 제한이 필요합니다."
 ],
 [
  "未超過輸入的裝置載流量，仍需驗證熱條件與潮流。",
  "Within the entered ampacity; thermal conditions and load flow still require verification.",
  "입력한 허용전류 이내이나 열 조건 및 조류 검증이 필요합니다."
 ],
 [
  "請輸入大於 0 的有限容量數值。",
  "Enter a finite turbine rating greater than zero.",
  "0보다 큰 유한한 터빈 정격을 입력하세요."
 ],
 [
  "請輸入大於 0 的 IAC 裝置載流量。",
  "Enter an installed IAC ampacity greater than zero.",
  "0보다 큰 IAC 설치조건 허용전류를 입력하세요."
 ],
 [
  "數值過大或過小，無法進行有限精度計算。",
  "Values are outside the supported numerical precision.",
  "수치가 지원되는 계산 정밀도 범위를 벗어났습니다."
 ],
 [
  "每串容量：",
  "Power per string: ",
  "스트링당 전력: "
 ],
 [
  "電流裕度：",
  "Current margin: ",
  "전류 여유: "
 ],
 [
  "此載流量對應每串功率：",
  "Power per string at this ampacity: ",
  "허용전류 기준 스트링당 전력: "
 ],
 [
  "5 部風機時對應單機容量：",
  "Equivalent turbine rating for 5 units: ",
  "터빈 5기 기준 대당 정격: "
 ],
 [
  "工程工作區",
  "ENGINEERING WORKSPACE",
  "엔지니어링 작업 공간"
 ],
 [
  "關聯設計分析",
  "CONNECTED DESIGN INTELLIGENCE",
  "연결된 설계 분석"
 ],
 [
  "電氣依賴關係",
  "ELECTRICAL DEPENDENCIES",
  "전기적 의존 관계"
 ],
 [
  "變更登錄",
  "CHANGE REGISTER",
  "변경 등록부"
 ],
 [
  "示範風場 · 560 MW",
  "DEMO WIND FARM · 560 MW",
  "데모 풍력단지 · 560 MW"
 ],
 [
  "追溯變更，理解影響。",
  "Trace the change. Understand the impact.",
  "변경을 추적하고 영향을 이해하세요."
 ],
 [
  "一項變更，看清每個影響。",
  "One change. Every impact in view.",
  "하나의 변경, 모든 영향을 한눈에."
 ],
 [
  "從設計參數追蹤到設備、研究與文件。每一項審查，都有依據。",
  "Trace design parameters through equipment, studies and documents. Evidence for every review.",
  "설계 변수에서 설비, 검토 보고서, 문서까지 추적합니다. 모든 검토에 근거를 제공합니다."
 ],
 [
  "本版採用 8 串 × 5 部風機；舊版資料庫保留，不覆蓋舊提案。每串最多 5 部是本示範的設計約束，並非所有 66 kV 海纜的通用上限。",
  "This version models 8 strings of 5 turbines. The previous database and proposals are retained. Five turbines per string is a constraint of this demo, not a universal limit for 66 kV cables.",
  "이 버전은 스트링 8개에 각각 터빈 5기를 모델링합니다. 이전 데이터베이스와 변경안은 보존됩니다. 스트링당 최대 5기는 본 데모의 설계 조건이며, 모든 66 kV 케이블의 공통 한계가 아닙니다."
 ],
 [
  "所有設備、數值與文件均為虛構。結果用於設計篩查；不代表完成潮流、載流量或合規驗證。",
  "All equipment, values and documents are fictional. Results support design screening, not completed load-flow, ampacity or compliance verification.",
  "모든 설비, 수치 및 문서는 가상입니다. 결과는 설계 사전 검토용이며 조류 계산, 허용전류 또는 규정 준수 검증을 대체하지 않습니다."
 ],
 [
  "每個提案獨立比較固定基準。",
  "Each proposal independently compares against the fixed baseline.",
  "각 변경안을 고정된 기준 설계와 독립적으로 비교합니다."
 ],
 [
  "兩組電氣系統均分有功，無交叉母聯。損失採 3I²R 近似；充電無功採 ωCV²。未計入護套損失、電壓分佈、海纜無功對電流的影響或溫度變化。",
  "The two branches share active power equally, without a bus tie. Losses use 3I²R and charging reactive power uses ωCV². Sheath losses, voltage distribution, charging-current effects and temperature changes are excluded.",
  "모선 연계 없이 두 계통에 유효전력을 균등 분배합니다. 손실은 3I²R, 충전 무효전력은 ωCV²로 근사합니다. 시스 손실, 전압 분포, 충전전류 영향 및 온도 변화는 제외합니다."
 ],
 [
  "各案獨立比較 R0，不會自動疊加前案。裝置容量不等於併網點實際輸出。",
  "Proposals compare independently with R0; earlier changes are not compounded. Installed capacity is not actual output at the grid connection point.",
  "각 변경안은 R0와 독립적으로 비교하며 이전 변경을 누적하지 않습니다. 설비용량은 계통연계점의 실제 출력과 다릅니다."
 ],
 [
  "選擇圖中的設備，查看參數與相關依據。",
  "Select equipment to view its parameters and evidence.",
  "설비를 선택하여 설계 변수와 관련 근거를 확인하세요."
 ],
 [
  "選擇情境並執行分析，取得可追溯的設計審查清單。",
  "Choose a scenario and run the analysis for a traceable review list.",
  "시나리오를 선택하고 분석하여 추적 가능한 설계 검토 목록을 확인하세요."
 ],
 [
  "點開審查項目，查看完整影響路徑。",
  "Open a review to inspect the complete impact path.",
  "검토 항목을 열어 전체 영향 경로를 확인하세요."
 ],
 [
  "將單機容量從 14 MW 改為 15 MW，看看哪些介面需要重審。",
  "Change the turbine rating from 14 to 15 MW to discover interfaces requiring review.",
  "터빈 정격을 14 MW에서 15 MW로 변경하여 재검토할 인터페이스를 확인하세요."
 ],
 [
  "以下為本次分析實際執行的 Cypher 查詢。篩查規則由程式計算，關係與文件依據由 Relate 讀取。",
  "These Cypher queries actually ran for this analysis. Code calculates screening rules; Relate retrieves relationships and document evidence.",
  "이번 분석에서 실제 실행한 Cypher 쿼리입니다. 코드는 사전 검토 규칙을 계산하고 Relate는 관계와 문서 근거를 조회합니다."
 ],
 [
  "圖表可左右捲動，或展開查看全部 8 串。",
  "Scroll horizontally or expand to view all 8 strings.",
  "좌우 스크롤 또는 확대하여 전체 8 스트링을 확인하세요."
 ],
 [
  "8 串 × 5 部 · 每串 66 kV · 70–75 MW",
  "8 strings × 5 turbines · 66 kV · 70–75 MW per string",
  "8개 스트링 × 5기 · 스트링당 66 kV · 70–75 MW"
 ],
 [
  "A 側 · 4 串 × 5 部風機",
  "Side A · 4 strings × 5 WTG",
  "A측 · 4 스트링 × 5 WTG"
 ],
 [
  "B 側 · 4 串 × 5 部風機",
  "Side B · 4 strings × 5 WTG",
  "B측 · 4 스트링 × 5 WTG"
 ],
 [
  "66 kV · 4 串集電回路",
  "66 kV · 4 collector strings",
  "66 kV · 4 집전 스트링"
 ],
 [
  "末端匯流段按每串 5 部風機、66 kV、功率因數 0.95 初估。700 A 為虛構連續載流量；實際埋深、熱阻與分段電流未驗證。",
  "Estimate the collection-end segment for 5 turbines per string, 66 kV and pf 0.95. The 700 A continuous rating is fictional; burial depth, thermal resistance and segment currents remain unverified.",
  "스트링당 터빈 5기, 66 kV, 역률 0.95로 집전 말단 구간을 추정합니다. 연속 허용전류 700 A는 가상 값이며 매설 깊이, 열저항 및 구간별 전류는 미검증 상태입니다."
 ],
 [
  "兩台主變平均分攤風場有功；功率因數 0.95。單台停運指標只供篩查，不代表本專案要求全功率 N−1。",
  "Two transformers equally share active power at pf 0.95. The single-outage indicator is for screening; full-power N−1 is not assumed to be a project requirement.",
  "두 주변압기가 역률 0.95에서 유효전력을 균등 분담합니다. 1대 정지 지표는 사전 검토용이며 전출력 N−1을 프로젝트 요구사항으로 가정하지 않습니다."
 ],
 [
  "兩回 220 kV 海纜各承擔一半有功。R = 0.03 Ω/km/相、C = 0.18 μF/km/相、60 Hz，均為示範常數。短線近似不含介質、護套損失與分佈電壓。",
  "Two 220 kV circuits each carry half the active power. R = 0.03 Ω/km/phase, C = 0.18 μF/km/phase and 60 Hz are demo assumptions. The short-line approximation excludes dielectric/sheath losses and distributed voltage.",
  "220 kV 회선 2개가 유효전력을 절반씩 분담합니다. R = 0.03 Ω/km/상, C = 0.18 μF/km/상, 60 Hz는 데모 가정값입니다. 단거리 선로 근사는 유전체·시스 손실과 분포 전압을 제외합니다."
 ],
 [
  "設計變更觸發潮流及補償研究重審；關係追蹤不取代電力系統模擬。",
  "Design changes trigger load-flow and compensation reviews; relationship tracing does not replace power-system simulation.",
  "설계 변경 시 조류 및 보상 검토를 다시 수행해야 합니다. 관계 추적은 전력계통 시뮬레이션을 대체하지 않습니다."
 ],
 [
  "580 MW 為示範併網有功上限。裝置容量超過上限不等於實際違規；需驗證限發控制、損失及併網點實際輸出。",
  "580 MW is a fictional active-power export cap. Installed capacity above the cap does not establish a violation; verify curtailment, losses and actual grid-point output.",
  "580 MW는 가상의 유효전력 송전 한도입니다. 설비용량 초과만으로 위반을 판단할 수 없으며 출력 제한, 손실 및 계통연계점 실제 출력을 확인해야 합니다."
 ],
 [
  "容量變更需確認阻抗、短路電流、CT 比及保護整定；本原型不自行推算缺少資料的短路結果。",
  "Rating changes require verification of impedance, fault current, CT ratios and protection settings. This prototype does not invent fault results without the required inputs.",
  "정격 변경 시 임피던스, 단락전류, CT 비율 및 보호 설정값을 확인해야 합니다. 필수 입력 없이 단락 결과를 추정하지 않습니다."
 ],
 [
  "敷設熱條件、分段阻抗、潮流結果",
  "Installation thermal conditions, segment impedances and load-flow results",
  "포설 열 조건, 구간 임피던스 및 조류 계산 결과"
 ],
 [
  "冷卻模式、允許過載曲線、無功分配與備援準則",
  "Cooling mode, overload capability, reactive-power allocation and contingency criteria",
  "냉각 방식, 허용 과부하 곡선, 무효전력 분배 및 예비 운전 기준"
 ],
 [
  "製造商 AC 電阻、海纜熱模型、完整 π 型潮流",
  "Manufacturer AC resistance, cable thermal model and full π-model load flow",
  "제조사 AC 저항, 케이블 열 모델 및 완전한 π 모델 조류 계산"
 ],
 [
  "網路阻抗、變壓器阻抗、電壓控制及補償設定",
  "Network/transformer impedances, voltage control and compensation settings",
  "계통·변압기 임피던스, 전압 제어 및 보상 설정"
 ],
 [
  "併網協議、限發邏輯、併網點潮流",
  "Grid agreement, curtailment logic and grid-point load flow",
  "계통연계 계약, 출력 제한 로직 및 연계점 조류"
 ],
 [
  "新主變阻抗、CT 資料、短路計算及保護整定",
  "New transformer impedance, CT data, fault study and protection settings",
  "신규 변압기 임피던스, CT 자료, 단락 계산 및 보호 설정"
 ],
 [
  "資料不足：尚未執行潮流或無功補償配置計算。",
  "Insufficient data: load flow and reactive compensation sizing have not been calculated.",
  "자료 부족: 조류 계산 및 무효전력 보상 용량 계산을 수행하지 않았습니다."
 ],
 [
  "資料不足：尚無新主變阻抗及 CT／保護設定，不能推定短路電流。",
  "Insufficient data: new transformer impedance and CT/protection settings are unavailable; fault current cannot be inferred.",
  "자료 부족: 신규 변압기 임피던스와 CT·보호 설정이 없어 단락전류를 추정할 수 없습니다."
 ],
 [
  "初估超過示範額定，需重審。",
  "Estimate exceeds the fictional rating; review required.",
  "추정값이 가상 정격을 초과하므로 재검토가 필요합니다."
 ],
 [
  "初估低於示範額定，仍待熱條件驗證。",
  "Estimate is below the fictional rating; thermal verification remains pending.",
  "추정값은 가상 정격 미만이나 열 조건 검증이 필요합니다."
 ],
 [
  "此比較不是併網合規結論。",
  "This comparison is not a grid-compliance verdict.",
  "이 비교는 계통연계 규정 준수 판정이 아닙니다."
 ],
 [
  "裝置容量未超出上限。",
  "Installed capacity is within the cap.",
  "설비용량이 한도 이내입니다."
 ],
 [
  "位於本次變更的依賴路徑上，需依工況重審。",
  "On this change’s dependency path; review for the applicable operating conditions.",
  "이번 변경의 의존 경로에 있으므로 운전 조건에 따라 재검토해야 합니다."
 ],
 [
  "本次變更未沿已建模的依賴關係傳播至此。",
  "This change does not reach this asset through the modelled dependencies.",
  "모델링된 의존 관계에서 이번 변경의 영향이 이 설비까지 전파되지 않습니다."
 ],
 [
  "點選受影響設備，查看基準參數。橙色代表關聯影響，不代表故障或不合格。",
  "Select affected equipment to inspect baseline parameters. Orange means dependency impact, not a fault or non-compliance.",
  "영향받는 설비를 선택하여 기준 변수를 확인하세요. 주황색은 의존 관계상의 영향이며 고장이나 부적합을 의미하지 않습니다."
 ],
 [
  "這是設計篩查，不是安全或合規核准。",
  "This is design screening, not safety or compliance approval.",
  "설계 사전 검토이며 안전 또는 규정 준수 승인이 아닙니다."
 ],
 [
  "已切換輸入情境；右側保留上次分析，請按分析更新。",
  "Input scenario changed. The previous result remains visible until you run a new analysis.",
  "입력 시나리오가 변경되었습니다. 다시 분석할 때까지 이전 결과가 표시됩니다."
 ],
 [
  "正在查詢關係與計算影響…",
  "Querying dependencies and calculating impacts…",
  "관계를 조회하고 영향을 계산하는 중…"
 ],
 [
  "分析完成 · 已保存獨立提案及審查關係。",
  "Analysis complete · Proposal and review relationships saved.",
  "분석 완료 · 변경안과 검토 관계를 저장했습니다."
 ],
 [
  "正在封存實際 Relate 資料檔…",
  "Archiving the actual Relate store…",
  "실제 Relate 데이터 파일을 압축하는 중…"
 ],
 [
  "已匯出 Relate OPFS 封存；請參考 README 的資料檢視步驟。",
  "Relate OPFS archive exported. See the README for inspection instructions.",
  "Relate OPFS 파일을 내보냈습니다. 조회 방법은 README를 참고하세요."
 ],
 [
  "操作逾時，請關閉其他 WindTrace 分頁後重新載入。",
  "Operation timed out. Close other WindTrace tabs and reload.",
  "작업 시간이 초과되었습니다. 다른 WindTrace 탭을 닫고 새로고침하세요."
 ],
 [
  "請使用支援 OPFS 的 Chrome／Edge，並關閉其他 WindTrace 分頁。",
  "Use Chrome/Edge with OPFS support and close other WindTrace tabs.",
  "OPFS를 지원하는 Chrome/Edge를 사용하고 다른 WindTrace 탭을 닫으세요."
 ],
 [
  "新數值與基準相同，沒有設計變更。",
  "The proposed value equals the baseline; no design change.",
  "제안값이 기준값과 같아 설계 변경이 없습니다."
 ],
 [
  "請填寫變更原因。",
  "Enter a reason for the change.",
  "변경 사유를 입력하세요."
 ],
 [
  "變更原因請勿超過 500 字。",
  "Limit the reason to 500 characters.",
  "변경 사유는 500자 이내로 입력하세요."
 ],
 [
  "請先填寫審查結論。",
  "Enter the review conclusion first.",
  "검토 결론을 먼저 입력하세요."
 ],
 [
  "找不到審查項目",
  "Review item not found",
  "검토 항목을 찾을 수 없습니다"
 ],
 [
  "未知情境",
  "Unknown scenario",
  "알 수 없는 시나리오"
 ],
 [
  "尚無變更紀錄。完成第一次分析後會保存於此。",
  "No changes yet. Your first analysis will be saved here.",
  "변경 기록이 없습니다. 첫 분석을 완료하면 여기에 저장됩니다."
 ],
 [
  "評估 15 MW 風機方案，維持 40 部機組與現有輸出架構。",
  "Evaluate 15 MW turbines, keeping 40 units and the existing export arrangement.",
  "터빈 40기와 기존 송전 구성을 유지하며 15 MW 터빈을 검토합니다."
 ],
 [
  "輸出海纜走廊調整，每回長度由 50 km 增至 65 km。",
  "Reroute the export cable corridor, increasing each circuit from 50 to 65 km.",
  "송전 해저케이블 경로 변경으로 각 회선 길이를 50 km에서 65 km로 늘립니다."
 ],
 [
  "評估替代主變供應方案，每台額定容量由 350 MVA 改為 300 MVA。",
  "Evaluate an alternative transformer supplier, changing each rating from 350 to 300 MVA.",
  "주변압기 대체 공급안을 검토하며 대당 정격을 350 MVA에서 300 MVA로 변경합니다."
 ],
 [
  "設計變更影響分析",
  "Design change impact analysis",
  "설계 변경 영향 분석"
 ],
 [
  "匯出 Relate 資料庫",
  "Export Relate store",
  "Relate 데이터베이스 내보내기"
 ],
 [
  "正在啟動 Relate…",
  "Starting Relate…",
  "Relate 시작 중…"
 ],
 [
  "正在載入本機圖資料庫…",
  "Loading the local graph store…",
  "로컬 그래프 데이터베이스 로딩 중…"
 ],
 [
  "Relate 1.4.0 · 已連線",
  "Relate 1.4.0 · Connected",
  "Relate 1.4.0 · 연결됨"
 ],
 [
  "Relate 未就緒",
  "Relate unavailable",
  "Relate 준비 안 됨"
 ],
 [
  "設計變更",
  "Design change",
  "설계 변경"
 ],
 [
  "變更情境",
  "Change scenario",
  "변경 시나리오"
 ],
 [
  "風機容量提升",
  "Turbine uprating",
  "터빈 정격 증대"
 ],
 [
  "輸出海纜改道",
  "Export cable rerouting",
  "송전 해저케이블 경로 변경"
 ],
 [
  "主變容量調整",
  "Transformer rating change",
  "주변압기 정격 변경"
 ],
 [
  "單機額定容量",
  "Turbine rating",
  "터빈 정격용량"
 ],
 [
  "每回輸出海纜長度",
  "Length per export circuit",
  "송전 회선당 길이"
 ],
 [
  "每台主變額定容量",
  "Rating per transformer",
  "주변압기 대당 정격"
 ],
 [
  "基準 → 提案",
  "Baseline → Proposal",
  "기준 → 변경안"
 ],
 [
  "提案數值",
  "Proposed value",
  "제안값"
 ],
 [
  "變更原因",
  "Reason for change",
  "변경 사유"
 ],
 [
  "分析設計影響",
  "Analyse design impacts",
  "설계 영향 분석"
 ],
 [
  "設計基準",
  "Design baseline",
  "설계 기준"
 ],
 [
  "風機數量",
  "Turbine count",
  "터빈 수"
 ],
 [
  "集電回路",
  "Collector strings",
  "집전 스트링"
 ],
 [
  "主變壓器",
  "Main transformer",
  "주변압기"
 ],
 [
  "輸出海纜",
  "Export cable",
  "송전 해저케이블"
 ],
 [
  "海纜長度",
  "Cable length",
  "케이블 길이"
 ],
 [
  "功率因數 / 頻率",
  "Power factor / Frequency",
  "역률 / 주파수"
 ],
 [
  "併網有功上限",
  "Active-power export cap",
  "유효전력 송전 한도"
 ],
 [
  "計算範圍與假設",
  "Calculation scope and assumptions",
  "계산 범위 및 가정"
 ],
 [
  "設計關係圖",
  "Design dependency graph",
  "설계 의존 관계도"
 ],
 [
  "受影響",
  "Affected",
  "영향 있음"
 ],
 [
  "選取設備",
  "Selected equipment",
  "선택 설비"
 ],
 [
  "基準設備",
  "Baseline equipment",
  "기준 설비"
 ],
 [
  "工程摘要",
  "Engineering summary",
  "엔지니어링 요약"
 ],
 [
  "規則式 · 無需 API",
  "Rule-based · No API required",
  "규칙 기반 · API 불필요"
 ],
 [
  "下載分析報告 JSON",
  "Download analysis JSON",
  "분석 JSON 다운로드"
 ],
 [
  "影響與依據",
  "Impacts and evidence",
  "영향 및 근거"
 ],
 [
  "從一項變更開始",
  "Start with one change",
  "변경 하나로 시작하세요"
 ],
 [
  "變更紀錄",
  "Change register",
  "변경 이력"
 ],
 [
  "儲存於此瀏覽器 · Relate OPFS v2",
  "Stored in this browser · Relate OPFS v2",
  "현재 브라우저에 저장 · Relate OPFS v2"
 ],
 [
  "時間",
  "Time",
  "시간"
 ],
 [
  "情境",
  "Scenario",
  "시나리오"
 ],
 [
  "原因",
  "Reason",
  "사유"
 ],
 [
  "審查項目",
  "Reviews",
  "검토 항목"
 ],
 [
  "操作",
  "Action",
  "작업"
 ],
 [
  "尚無變更紀錄。",
  "No changes recorded yet.",
  "아직 변경 기록이 없습니다."
 ],
 [
  "Relate 查詢紀錄與資料來源",
  "Relate queries and data sources",
  "Relate 쿼리 및 데이터 출처"
 ],
 [
  "尚未執行分析。",
  "No analysis yet.",
  "아직 분석하지 않았습니다."
 ],
 [
  "尚未執行變更分析。",
  "No change analysis yet.",
  "아직 변경 분석을 하지 않았습니다."
 ],
 [
  "裝置容量對併網上限",
  "Installed capacity vs export cap",
  "설비용량 대비 송전 한도"
 ],
 [
  "裝置容量",
  "Installed capacity",
  "설비용량"
 ],
 [
  "每台主變負載率",
  "Loading per transformer",
  "변압기 대당 부하율"
 ],
 [
  "超出 · 需檢查限發",
  "Above cap · Review curtailment",
  "한도 초과 · 출력 제한 검토"
 ],
 [
  "低於 580 MW 上限",
  "Below 580 MW cap",
  "580 MW 한도 미만"
 ],
 [
  "均分有功 · pf 0.95",
  "Equal active-power share · pf 0.95",
  "유효전력 균등 분담 · 역률 0.95"
 ],
 [
  "集電海纜載流量",
  "Array cable ampacity",
  "집전 케이블 허용전류"
 ],
 [
  "主變負載與備援工況",
  "Transformer loading and contingencies",
  "주변압기 부하 및 예비 운전"
 ],
 [
  "輸出海纜損失與無功",
  "Export cable losses and reactive power",
  "송전 케이블 손실 및 무효전력"
 ],
 [
  "潮流與無功補償研究",
  "Load flow and reactive compensation",
  "조류 및 무효전력 보상 검토"
 ],
 [
  "併網容量與輸出限制",
  "Grid capacity and export limits",
  "계통연계 용량 및 출력 제한"
 ],
 [
  "保護協調與設備規格",
  "Protection coordination and specifications",
  "보호 협조 및 설비 사양"
 ],
 [
  "代表影響路徑",
  "Representative impact path",
  "대표 영향 경로"
 ],
 [
  "待補資料",
  "Required inputs",
  "추가 필요 자료"
 ],
 [
  "虛構文件摘錄：",
  "Fictional document excerpt: ",
  "가상 문서 발췌: "
 ],
 [
  "審查狀態",
  "Review status",
  "검토 상태"
 ],
 [
  "審查備註（不代表工程核准）",
  "Review note (not engineering approval)",
  "검토 메모 (설계 승인 아님)"
 ],
 [
  "儲存審查紀錄",
  "Save review",
  "검토 기록 저장"
 ],
 [
  "待審查",
  "Pending review",
  "검토 대기"
 ],
 [
  "審查中",
  "In review",
  "검토 중"
 ],
 [
  "已記錄結論",
  "Conclusion recorded",
  "결론 기록됨"
 ],
 [
  "已儲存：",
  "Saved: ",
  "저장됨: "
 ],
 [
  "查看提案",
  "View proposal",
  "변경안 보기"
 ],
 [
  "展開圖表",
  "Expand graph",
  "관계도 확대"
 ],
 [
  "收合圖表",
  "Close expanded view",
  "확대 보기 닫기"
 ],
 [
  "介面語言",
  "Interface language",
  "인터페이스 언어"
 ],
 [
  "示範專案",
  "Demo project",
  "데모 프로젝트"
 ],
 [
  "集電海纜 ",
  "Array cable ",
  "집전 케이블 "
 ],
 [
  "海上母線 ",
  "Offshore bus ",
  "해상 모선 "
 ],
 [
  "陸上變電站",
  "Onshore substation",
  "육상 변전소"
 ],
 [
  "併網點",
  "Grid connection point",
  "계통연계점"
 ],
 [
  "緊急發電機",
  "Emergency generator",
  "비상발전기"
 ],
 [
  "獨立輔助系統",
  "Independent auxiliary system",
  "독립 보조 계통"
 ],
 [
  "風機 ",
  "Turbine ",
  "터빈 "
 ],
 [
  "40 部",
  "40 turbines",
  "터빈 40기"
 ],
 [
  "8 串 × 5 部",
  "8 strings × 5 turbines",
  "스트링 8개 × 터빈 5기"
 ],
 [
  "每回 50 km",
  "50 km per circuit",
  "회선당 50 km"
 ],
 [
  "基準：",
  "Baseline: ",
  "기준: "
 ],
 [
  "基準",
  "Baseline",
  "기준"
 ],
 [
  "設備",
  "Equipment",
  "설비"
 ],
 [
  "無法啟動：",
  "Unable to start: ",
  "시작할 수 없음: "
 ]
];
const dynamic=[
 [/每串匯流段電流 ([\d,.]+) → ([\d,.]+) A；裝置載流量 ([\d,.]+) A。利用率 ([\d,.]+)%。/g,(a,b,c,d)=>[`Collection-end current per string ${a} → ${b} A; installed ampacity ${c} A. Utilisation ${d}%. `,`스트링 집전 말단 전류 ${a} → ${b} A, 설치조건 허용전류 ${c} A. 이용률 ${d}%. `]],
 [/請輸入 ([\d.]+)–([\d.]+) (MW|MVA|km)/g,(a,b,u)=>[`Enter ${a}–${b} ${u}`,`${a}–${b} ${u} 범위로 입력하세요`]],
 [/資料庫就緒 · (\d+) 節點 · (\d+) 筆歷史提案。/g,(a,b)=>[`Database ready · ${a} nodes · ${b} saved proposals.`,`데이터베이스 준비 완료 · 노드 ${a}개 · 저장된 변경안 ${b}개.`]],
 [/每串匯流段電流 ([\d,.]+) → ([\d,.]+) A；示範額定 700 A。/g,(a,b)=>[`String collection-end current ${a} → ${b} A; fictional rating 700 A. `,`스트링 집전 말단 전류 ${a} → ${b} A, 가상 정격 700 A. `]],
 [/每台主變 ([\d,.]+)% → ([\d,.]+)%。單台停運且不降載的理論負載率 ([\d,.]+)%，需確認限發與備援策略。/g,(a,b,c)=>[`Loading per transformer ${a}% → ${b}%. With one unit out and no curtailment: ${c}%; verify curtailment and contingency strategy.`,`주변압기 대당 부하율 ${a}% → ${b}%. 한 대 정지 시 출력 제한 없는 이론 부하율은 ${c}%로, 출력 제한 및 예비 운전 전략을 확인해야 합니다.`]],
 [/每回電流 ([\d,.]+) A。兩回合計 I²R 損失 ([\d,.]+) → ([\d,.]+) MW；充電無功 ([\d,.]+) → ([\d,.]+) MVAr。/g,(a,b,c,d,e)=>[`Current per circuit ${a} A. Total I²R losses ${b} → ${c} MW; charging reactive power ${d} → ${e} MVAr.`,`회선당 전류 ${a} A. 두 회선 합계 I²R 손실 ${b} → ${c} MW, 충전 무효전력 ${d} → ${e} MVAr.`]],
 [/裝置容量 ([\d,.]+) MW，示範輸出上限 580 MW。/g,a=>[`Installed capacity ${a} MW; fictional export cap 580 MW. `,`설비용량 ${a} MW, 가상 송전 한도 580 MW. `]],
 [/超出 ([\d,.]+) MW，需確認輸出限制。/g,a=>[`Above the cap by ${a} MW; verify export limiting. `,`한도를 ${a} MW 초과하므로 출력 제한을 확인해야 합니다. `]],
 [/裝置容量由 560 (?:增至|變為) ([\d,.]+) MW（([+\-\d,.]+)%），每台主變初估負載率 ([\d,.]+)%。/g,(a,b,c)=>[`Installed capacity changes from 560 to ${a} MW (${b}%); estimated transformer loading ${c}%. `,`설비용량은 560에서 ${a} MW로 변경(${b}%)되며, 변압기 추정 부하율은 ${c}%입니다. `]],
 [/容量維持 560 MW，示範近似下，海纜電阻損失與充電無功隨長度變成基準的 ([\d,.]+)%。/g,a=>[`Capacity remains 560 MW. Under the demo approximation, cable resistance losses and charging reactive power become ${a}% of baseline. `,`용량은 560 MW로 유지됩니다. 데모 근사에서 케이블 저항 손실과 충전 무효전력은 기준의 ${a}%가 됩니다. `]],
 [/容量維持 560 MW，兩台主變平均分攤時每台負載率 ([\d,.]+)%，需另確認短路及保護配合。/g,a=>[`Capacity remains 560 MW; equal sharing gives ${a}% loading per transformer. Verify fault levels and protection coordination separately. `,`용량은 560 MW로 유지되며 두 변압기의 균등 분담 시 대당 부하율은 ${a}%입니다. 단락 및 보호 협조는 별도 검토가 필요합니다. `]],
 [/Relate 找到 (\d+) 個受影響設備與 (\d+) 項文件支持的審查。/g,(a,b)=>[`Relate found ${a} affected assets and ${b} evidence-backed reviews. `,`Relate가 영향받는 설비 ${a}개와 문서 근거가 있는 검토 ${b}개를 찾았습니다. `]],
 [/(單機額定容量|每回輸出海纜長度|每台主變額定容量)由 ([\d.]+) 改為 ([\d.]+) (MW|km|MVA)。/g,(key,a,b,u)=>{const row=catalog.find(r=>r[0]===key);return [`${row[1]} changes from ${a} to ${b} ${u}. `,`${row[2]}: ${a} → ${b} ${u}. `];}],
 [/正在查看歷史提案：(.+?)。左側輸入仍為新提案。/g,a=>[`Viewing saved proposal: ${a}. Inputs on the left remain a new proposal.`,`저장된 변경안 보기: ${a}. 왼쪽 입력은 새 변경안입니다.`]]
];
const sorted=[...catalog].sort((a,b)=>b[0].length-a[0].length);
export function translateText(value,lang='zh-Hant'){if(lang==='zh-Hant')return value;const column=lang==='ko'?2:1;const exact=catalog.find(r=>r[0]===value.trim());if(exact)return value.replace(value.trim(),exact[column]);let out=value;for(const [re,fn]of dynamic)out=out.replace(re,(...args)=>fn(...args.slice(1,-2))[column-1]);for(const row of sorted)out=out.split(row[0]).join(row[column]);return out;}
let language='zh-Hant';export const locale=()=>({'zh-Hant':'zh-TW',en:'en-GB',ko:'ko-KR'}[language]);
export function initLanguage(){
 try{const saved=localStorage.getItem('windtrace-language');if(['zh-Hant','en','ko'].includes(saved))language=saved;}catch{}
 const selector=document.getElementById('language');selector.value=language;
 const records=new WeakMap(),attributes=new WeakMap();let observer;
 const defaults=catalog.filter(r=>r[0].startsWith('評估 ')||r[0].startsWith('輸出海纜走廊調整'));
 function refresh(){observer?.disconnect();const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(node.parentElement?.closest('script,style,textarea,pre,[data-user-content],[data-no-translate]'))continue;let record=records.get(node);if(!record||node.nodeValue!==record.translated)record={raw:node.nodeValue};record.translated=translateText(record.raw,language);if(node.nodeValue!==record.translated)node.nodeValue=record.translated;records.set(node,record);}
 for(const el of document.querySelectorAll('[aria-label]:not([data-no-translate])')){let record=attributes.get(el);const current=el.getAttribute('aria-label');if(!record||current!==record.translated)record={raw:current};record.translated=translateText(record.raw,language);el.setAttribute('aria-label',record.translated);attributes.set(el,record);}
 const reason=document.getElementById('reason'),row=defaults.find(r=>r.includes(reason.value));if(row)reason.value=row[language==='ko'?2:language==='en'?1:0];
 document.documentElement.lang=language;document.title='WindTrace | '+translateText('設計變更影響分析',language);
 observer?.observe(document.body,{subtree:true,childList:true,characterData:true});}
 observer=new MutationObserver(refresh);selector.addEventListener('change',()=>{language=selector.value;try{localStorage.setItem('windtrace-language',language);}catch{}refresh();document.dispatchEvent(new CustomEvent('windtrace-language'));});document.getElementById('scenario').addEventListener('change',()=>queueMicrotask(refresh));refresh();
}
