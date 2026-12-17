/** 실제 화면 캡처. phone은 세로 휴대폰 화면 */
export type Shot = { src: string; alt: string; phone?: boolean };
export type Feature = { title: string; text: string; crop: string; shot?: Shot };

export type Project = {
  slug: string;
  title: string;
  sub: string;
  cat: string;
  year: number;
  status: string;
  art: string;
  /** 슬라이더 배경으로 크게 잘라 쓸 영역 (SVG viewBox, 원본 400×500) */
  zoom: string;
  stack: string[];
  roles: string[];
  /** 누구나 열 수 있는 실제 서비스 주소 */
  site?: string;
  /** 공개 저장소 (비공개 저장소는 방문자에게 404라 넣지 않는다) */
  repo?: string;
  intro: string;
  words: [string, string, string];
  problem: string;
  solution: string;
  features: Feature[];
  /** 넓은 이미지 자리에 놓을 실제 화면 (없으면 그림만) */
  gallery?: Shot[];
  /** 검증할 수 있는 사실만 (테스트 수·데이터 규모·배포 여부) */
  result?: string[];
  /** 문서·커밋에 남은 정정과 바꾼 결정 */
  retro?: string[];
};

const SOLO = ["기획", "디자인", "프론트"];
const WITH_SERVER = ["기획", "디자인", "백엔드", "프론트"];

export const projects: Project[] = [
  {
    slug: "wall-go",
    title: "벽바둑 Ⅱ",
    sub: "벽으로 가두는 두뇌 보드게임",
    cat: "게임",
    year: 2026,
    status: "플레이 가능",
    art: "wall",
    zoom: "70 150 260 190",
    stack: ["HTML", "JavaScript", "AI 대전", "온라인 대전"],
    roles: SOLO,
    site: "https://claude.ai/artifact/Defw2fJEYLnZD1Jgbj3wcR",
    intro:
      "말을 움직이고 벽을 세워 내 영역을 가두는 보드게임. 방송에서 본 규칙을 웹에서 친구와 바로 둘 수 있게 옮겼습니다.",
    words: ["움직이고", "세우고", "가둔다"],
    problem:
      "원작 규칙에는 비어 있는 부분이 있었고, 혼자서도 둘 수 있어야 했습니다. 링크 하나로 친구와 바로 붙는 방법도 필요했습니다.",
    solution:
      "빈 규칙은 앞 시즌 규칙(7×7 판, 고정 시작 위치)으로 메웠습니다. 엔진은 화면과 분리해 테스트로 검증하고, 그 위에 AI 상대와 4자리 코드 온라인 방을 얹었습니다.",
    features: [
      { title: "두 가지 대전", text: "1:1(말 2개씩)과 1:1:1(말 1개씩, 벽 부수기 있음) 두 방식만 남겼습니다. 판 크기는 고를 수 있고 기본은 7×7입니다.", crop: "40 100 320 330" },
      { title: "4자리 코드 방", text: "방을 만들면 4자리 코드가 나오고, 친구는 코드만 넣으면 같은 판에 들어옵니다. 가입은 없습니다.", crop: "130 200 180 180" },
      { title: "AI 3단계 상대", text: "쉬움·보통·어려움 중 고릅니다. 어려움은 2인전에서 상대의 응수까지 한 수 더 내다보고, 쉬움은 일부러 흔들어 둡니다.", crop: "40 100 320 330", shot: { src: "/work/wallgo-setup.jpg", alt: "벽바둑 Ⅱ 대전 설정 화면" } },
      { title: "제한 시간", text: "없음·30·60·90초(방송 기준) 중 고릅니다. 시간이 다 되면 임의의 수로 대신 두고 안내 문구를 띄웁니다.", crop: "130 200 180 180" },
    ],
    result: [
      "AI끼리 18판을 끝까지 두는 시험과 규칙 단언 16개로 엔진을 검증합니다.",
      "판 크기는 5×5부터 11×11까지 고를 수 있습니다.",
      "HTML 파일 하나(611줄)로 돌아갑니다.",
    ],
  },
  {
    slug: "alarm-theater",
    title: "알람극장",
    sub: "오늘 개봉하는 나의 알람",
    cat: "앱",
    year: 2026,
    status: "개발 중 (P1)",
    art: "alarm",
    zoom: "95 105 210 170",
    stack: ["Flutter", "AlarmKit (iOS)", "AlarmManager (Android)", "Vercel"],
    roles: WITH_SERVER,
    intro:
      "일어나는 소리를 내가 만듭니다. 음악과 AI 변주, 눈이 번쩍 뜨이는 문구, 내 목소리를 섞어 나만의 알람을 만드는 앱입니다.",
    words: ["오늘", "개봉하는", "아침"],
    problem:
      "알람 앱의 소리는 정해진 벨소리 목록에서 고르는 수준입니다. 사람마다 깨는 소리가 다른데 개인화가 얕고, 같은 소리에는 금방 무뎌집니다.",
    solution:
      "알람 하나를 오늘 개봉하는 영화 포스터로 봤습니다. 제목은 깨우는 문구, 개봉일은 시각, 크레딧은 음악과 목소리입니다. 소리는 기기에서 한 파일로 구워 네이티브 알람 엔진에 넘깁니다.",
    features: [
      { title: "포스터 문법이 곧 알람 정보", text: "관람등급은 해제 미션, 에디션 번호는 매일 달라지는 변주(DAY n/7)입니다. 설정 화면이 곧 포스터가 됩니다.", crop: "68 48 264 404" },
      { title: "네이티브 알람 엔진", text: "iOS는 AlarmKit, Android는 AlarmManager로 울립니다. 화면은 Flutter 하나로 두 플랫폼을 함께 만듭니다.", crop: "100 110 200 200" },
      { title: "말로 고치는 AI 패치", text: "'더 강하게' 같은 말로 문구·목소리 톤·팔레트만 고칩니다. 시각·미션·음악은 AI가 바꾸지 못하게 막고, 서버는 응답을 한 번 더 검증합니다.", crop: "68 48 264 404" },
      { title: "포스터 5양식·12색", text: "개봉 포스터·컷아웃·스크린프린트·타이포 그리드·세로 전단 5양식에 팔레트 12개를 둡니다. 글자 대비가 모자라면 양식 기본색으로 되돌립니다.", crop: "95 105 210 170" },
    ],
    result: [
      "flutter test 22개가 통과합니다 (AI 패치 11, 포스터 7, 렌더 4).",
      "설계 결정을 ADR 19건으로 남겼습니다.",
      "아직 스토어 출시 전입니다.",
    ],
  },
  {
    slug: "online-mass",
    title: "메타버스 미사",
    sub: "함께 기도하는 3D 성당",
    cat: "웹",
    year: 2026,
    status: "시범판",
    art: "mass",
    zoom: "50 90 300 260",
    stack: ["Three.js", "실시간 서버", "YouTube 임베드"],
    roles: WITH_SERVER,
    intro:
      "매주 성당에 못 가는 신자가 함께 기도하는 자리입니다. 웹 3D 성당에 세례명으로 들어가 같은 미사 영상을 같은 시각에 봅니다.",
    words: ["함께", "같은 시각에", "기도한다"],
    problem:
      "온라인 미사 영상은 혼자 봅니다. 옆자리에 누가 있다는 감각이 없고, 늦게 들어오면 처음부터 다시 봐야 합니다.",
    solution:
      "녹화된 미사 영상을 시간표에 맞춰 모두에게 같은 위치로 재생합니다. 늦게 온 사람은 진행 중인 장면부터 봅니다. 대화 대신 앉기·일어서기·무릎 꿇기·평화의 인사·봉헌초 같은 정해진 동작만 둡니다.",
    features: [
      { title: "성당 팩", text: "3D 공간, 미사 영상 출처, 미사 시간표를 코드가 아닌 데이터로 뺐습니다. 팩만 바꾸면 내 본당으로 바뀝니다.", crop: "50 60 300 300" },
      { title: "로그인 없는 입장", text: "세례명과 아바타 옷만 고르면 들어갑니다. 고른 값은 브라우저에만 남고, 채팅·음성·참여 기록은 두지 않습니다.", crop: "60 380 280 120" },
      { title: "순서별 자세 안내", text: "미사 단계에 맞춰 앉기·일어서기·무릎 꿇기를 안내하고, 내 아바타가 자동으로 따라 합니다.", crop: "50 60 300 300", shot: { src: "/work/mass-mobile.jpg", alt: "휴대폰에서 본 제대와 자세 버튼", phone: true } },
      { title: "영상 자동 배정과 알림", text: "서버가 매시간 그날의 매일미사 영상을 찾아 시간표에 채웁니다. 미사 1시간·30분·10분·5분·1분 전과 시작 때 알림을 띄웁니다.", crop: "60 380 280 120" },
    ],
    gallery: [{ src: "/work/mass-entry.jpg", alt: "3D 성당에 들어선 아바타" }, { src: "/work/mass-seated.jpg", alt: "자리에 앉아 미사 영상을 기다리는 화면" }],
    result: [
      "node --test 61개가 통과합니다 (테스트 파일 10개).",
      "재생 위치가 시간표와 0.77초 안으로 맞습니다 (목표 2초).",
      "아직 공개 배포 전이고 시범 성당 두 곳으로 돌려 봅니다.",
    ],
    retro: [
      "독립 리뷰에서 큰 메시지 하나, 깨진 설정 파일 하나에 서버가 죽던 문제를 찾아 고쳤습니다.",
      "'앉기'와 '자리에 앉기'가 헷갈린다는 말을 듣고 버튼 이름을 '빈자리 찾아 앉기'로 바꿨습니다.",
    ],
  },
  {
    slug: "apt-trend",
    title: "아파트 가격추이",
    sub: "서울·성남 아파트 데이터 대시보드",
    cat: "데이터",
    year: 2026,
    status: "운영 중",
    art: "apt",
    zoom: "0 120 400 230",
    stack: ["Python", "Streamlit", "GitHub Actions", "공공데이터 API"],
    roles: WITH_SERVER,
    site: "https://seoul-apt-rank-rzowodicn2qd2cf8u9q3qb.streamlit.app/",
    intro:
      "500세대 이상, 용적률 260% 이하, 역 도보권 단지만 골라 가격 추이를 봅니다. 시장 국면별 추천과 대출 한도 계산까지 한 곳에 모았습니다.",
    words: ["같은 단지끼리", "비교한다", "매달"],
    problem:
      "전체 중위 가격은 그달 어떤 단지가 거래됐는지에 따라 흔들립니다. 2026년 11월 전체 중위는 −6.1%였지만 같은 단지끼리 비교하면 +12.9%였습니다.",
    solution:
      "가격 추세는 반드시 같은 단지끼리 비교합니다. 기준금리 방향과 가격 추세로 시장 국면을 나누고, 대출 단계마다 보유 기간을 시뮬레이션해 위험 한계 안의 최선을 고릅니다.",
    features: [
      { title: "매달 5일 자동 갱신", text: "GitHub Actions가 매달 실거래·금리 데이터를 받아 정리본을 갱신합니다. 새 주제는 수집 모듈과 화면 파일 하나씩만 더하면 됩니다.", crop: "0 260 400 240" },
      { title: "용적률 추정", text: "건축물대장에 용적률이 0으로 남은 오래된 단지는 연면적과 토지면적으로 추정합니다. 필지가 하나인 단지에서 98%가 ±10%p 안에 들어옵니다.", crop: "20 40 300 150" },
      { title: "대출 규모 판단", text: "국면 확률은 내가 정하고, 과거 해를 다시 뽑아 한 채의 변동을 반영합니다. 대출을 늘릴 때 하위 10% 손실이 어디서 한계를 넘는지 보여 줍니다.", crop: "0 120 400 230", shot: { src: "/work/apt-recommend.jpg", alt: "시장 전망별 대출 규모 판단 화면" } },
      { title: "통근 시간 필터", text: "직장 근처 역을 둘까지 고르면 노선도로 통근 시간을 근사합니다. 직장이 둘이면 먼 쪽을 기준으로 거릅니다.", crop: "20 40 300 150" },
    ],
    gallery: [{ src: "/work/apt-trend.jpg", alt: "월별 평당가 중위 추이 화면" }],
    result: [
      "실거래 1,610,616건을 다룹니다 (2006-01 ~ 2026-12, 28개 구, 9,699개 단지).",
      "pytest 48개가 통과합니다.",
      "매달 5일 GitHub Actions가 데이터를 갱신합니다.",
    ],
    retro: [
      "단지 순위를 매기는 모델은 백테스트에서 불합격이었습니다. 최고가 기준선이 모델보다 나아서, 순위 대신 '검증 안 됨' 탐색 모드로 내놨습니다.",
      "후보를 'K-apt 등록·300세대 이상'으로 좁힌 건 결과를 본 뒤의 결정이라, 그 사실을 결과에 함께 적기로 했습니다.",
    ],
  },
  {
    slug: "nanum-gotgan",
    title: "나눔곳간",
    sub: "청년공간 소모품 나눔",
    cat: "웹",
    year: 2026,
    status: "MVP",
    art: "nanum",
    zoom: "20 130 360 210",
    stack: ["Next.js", "PostgreSQL", "pnpm 모노레포"],
    roles: WITH_SERVER,
    site: "https://nanum-gotgan.vercel.app",
    repo: "https://github.com/cube823/nanum-gotgan",
    intro: "서울시 청년공간과 센터끼리 쓰고 남은 소모품을 나누는 서비스입니다.",
    words: ["남는 것을", "필요한 곳으로", "나눈다"],
    problem: "청년공간마다 행사 뒤 남는 소모품이 생기지만, 다른 공간에 필요한지 알릴 통로가 없습니다.",
    solution: "공간끼리 남는 물건을 올리고 가져가는 게시판을 MVP로 먼저 만들었습니다. 사진 한 장으로 나눔 글 초안을 만드는 AI 모듈은 별도 패키지로 준비해 다음 단계에 붙입니다.",
    features: [
      { title: "사진은 폰에서 줄여 올리기", text: "긴 변 1600px JPEG로 줄여 올립니다. 9.8MB 사진이 232KB가 됩니다. 3장씩 동시에 올리고, 실패한 사진은 눌러서 다시 올립니다.", crop: "30 40 340 260", shot: { src: "/work/nanum-login.jpg", alt: "나눔곳간 첫 화면", phone: true } },
      { title: "지도 핀으로 장소 정하기", text: "거래 장소를 이름·주소로 찾고 지도를 끌어 핀을 맞춥니다. 상세 화면에는 두 기관 사이 직선거리를 점선으로 보여 줍니다.", crop: "120 300 260 140" },
      { title: "나눔 하나가 채팅방 하나", text: "나눔 글마다 대화방이 하나씩 붙습니다. 채팅은 5초 폴링으로 단순하게 시작했습니다.", crop: "30 40 340 260" },
    ],
    result: [
      "서울 청년센터 37곳을 시드 데이터로 넣었습니다.",
      "화면 20개와 API 20개, 결정 기록 11건이 있습니다.",
    ],
    retro: [
      "승인 단계를 빼면서 '그 기관 소속인지 아무도 확인하지 않는다'는 공백을 인정했고, 실사용을 넓히기 전에 다시 보기로 했습니다.",
      "'자체 카메라는 만들지 않는다'는 결정을 사용 요청을 듣고 뒤집었습니다.",
      "온보딩이 멈추던 원인을 JWT 갱신 실패에서 찾았고, 스모크 테스트가 이 회귀를 못 잡는다는 것도 기록했습니다.",
    ],
  },
  {
    slug: "keeper-bot",
    title: "Keeper Bot",
    sub: "Aave V3 플래시론 청산 봇",
    cat: "웹3",
    year: 2026,
    status: "실험",
    art: "keeper",
    zoom: "40 200 320 220",
    stack: ["TypeScript", "Solidity", "Aave V3", "Uniswap V3", "Arbitrum"],
    roles: ["기획", "백엔드"],
    intro:
      "Arbitrum에서 Health Factor가 1 아래로 떨어진 포지션을 찾아 플래시론으로 청산합니다. 초기 자본 없이 청산 보너스를 얻는 키퍼 봇입니다.",
    words: ["찾고", "따져 보고", "청산한다"],
    problem:
      "청산 가능한 포지션은 짧게 열립니다. 감으로 들어가면 가스비와 수수료만 태우기 쉽습니다.",
    solution:
      "기회를 찾는 로직과 실행 로직을 나눴습니다. 포지션은 위험도 티어로 나눠 추적 비용을 줄이고, 가스비·슬리피지·플래시론 수수료를 따져 이익이 날 때만 시뮬레이션을 거쳐 실행합니다.",
    features: [
      { title: "한 트랜잭션 청산", text: "플래시론으로 부채 자산을 빌리고, 청산으로 받은 담보를 Uniswap V3에서 바꿔 갚습니다. 컨트랙트에는 자금을 쌓아 두지 않습니다.", crop: "20 50 360 100" },
      { title: "티어별 감시", text: "Health Factor 구간마다 확인 주기를 다르게 둬서, 위험한 포지션일수록 자주 봅니다.", crop: "60 200 280 280" },
      { title: "이익이 날 때만", text: "가스비·슬리피지·플래시론 수수료를 뺀 순이익이 최소 수익을 넘을 때만 청산합니다. 실행 전에 eth_call로 한 번 시뮬레이션합니다.", crop: "20 50 360 100" },
      { title: "컨트랙트 안전장치", text: "청산은 소유자만 호출할 수 있고, 스왑 뒤 이익이 0보다 클 때만 성공합니다. 이익은 바로 소유자에게 보냅니다.", crop: "60 200 280 280" },
    ],
    result: [
      "컨트랙트 단위 테스트 10개가 통과합니다.",
      "Arbitrum 메인넷 포크 통합 테스트 16개를 작성했습니다 (포크 RPC가 있어야 돌아갑니다).",
      "메인넷 배포와 실제 청산 기록은 아직 없습니다.",
    ],
  },
  {
    slug: "instinct-test",
    title: "본능 테스트",
    sub: "생존형일까, 번식형일까",
    cat: "웹",
    year: 2026,
    status: "완성",
    art: "instinct",
    zoom: "40 90 320 230",
    stack: ["Next.js", "TypeScript", "Cloudflare"],
    roles: SOLO,
    site: "https://instinct-test.pages.dev",
    repo: "https://github.com/cube823/instinct-test",
    intro: "20문항으로 생존 본능과 번식 본능의 균형을 재는 성격 테스트입니다.",
    words: ["생존", "번식", "그 사이"],
    problem: "바이럴 성격 테스트는 결과가 둘로만 갈리면 금방 질립니다.",
    solution: "두 축 점수의 차이와 세기로 결과를 나눴습니다. 차이가 크고 세면 '미친', 조금 덜하면 '찐', 비슷하면 '반반', 거의 같으면 '균형형'입니다.",
    features: [
      { title: "결과 유형과 적합도", text: "'미친생존남', '찐번식녀'처럼 한눈에 읽히는 이름에, 두 점수를 합친 SSS~F 8단계 진화 적합도를 붙입니다. 참여가 30명을 넘으면 백분위도 보여 줍니다.", crop: "60 100 280 280", shot: { src: "/work/instinct-result.jpg", alt: "결과 유형과 진화 적합도 화면", phone: true } },
      { title: "시대 가챠", text: "빙하기·조선시대·좀비 아포칼립스·2035년 중 한 시대에 떨어뜨려, 내 점수로 살아남는지와 남기는 자손 수를 보여 줍니다. 시대 설정은 10만 명 시뮬레이션으로 맞췄습니다.", crop: "0 380 400 120", shot: { src: "/work/instinct-era.jpg", alt: "시대 가챠 화면", phone: true } },
      { title: "공유 인증서", text: "결과를 피드용(4:5)과 스토리용(9:16) 이미지로 저장합니다. 점수를 가리고 티어만 남기는 토글이 있습니다.", crop: "60 100 280 280" },
      { title: "도전장", text: "공유 링크로 들어온 친구와 점수를 비교합니다. 링크 미리보기 이미지는 서버가 결과 유형별로 바꿔 끼웁니다.", crop: "0 380 400 120" },
    ],
    gallery: [{ src: "/work/instinct-question.jpg", alt: "문항 화면", phone: true }],
    result: [
      "instinct-test.pages.dev에 배포했고, 결과는 Cloudflare D1에 저장합니다.",
      "20문항, 결과 공유 이미지 13장.",
      "자동 테스트 대신 적합도·시대 설정을 확인하는 시뮬레이션 스크립트로 점검합니다.",
    ],
    retro: [
      "말과 현실 비교·진영전·직업 처방은 입력이 늘면 끝까지 푸는 사람이 줄 수 있어 미뤘습니다.",
    ],
  },
  {
    slug: "dday-tracker",
    title: "D-Day Tracker",
    sub: "퇴사 준비 올인원 트래커",
    cat: "웹",
    year: 2026,
    status: "완성",
    art: "dday",
    zoom: "10 80 380 230",
    stack: ["React", "Vite", "Electron", "TypeScript", "SQLite", "Supabase"],
    roles: SOLO,
    repo: "https://github.com/cube823/dday-app",
    intro: "목표 퇴사일까지 남은 날, 그 전에 익힐 스킬 로드맵, 통장 런웨이를 한 화면에 모았습니다.",
    words: ["남은 날", "익힐 것", "버틸 돈"],
    problem: "퇴사 준비는 날짜, 공부, 돈이 따로 놉니다. 셋을 한 번에 봐야 지금 무엇이 부족한지 보입니다.",
    solution: "D-Day 카운터, 학습 로드맵, 런웨이 계산을 한 화면에 두고 개월·주·퍼센트로 바꿔 볼 수 있게 했습니다.",
    features: [
      { title: "학습 로드맵", text: "블로그, 유튜브, Web3 개발 같은 스킬마다 완료 체크, 진행률 슬라이더, 하위 마일스톤을 답니다.", crop: "20 330 380 170" },
      { title: "퀘스트와 레벨", text: "할 일을 난이도별 XP가 있는 퀘스트로 만들고, 레벨마다 레벨×150 XP를 쌓아 올립니다. 연속 활동 일수도 셉니다.", crop: "0 120 400 220" },
      { title: "마감 긴급도", text: "마감이 지났거나 2일·6일 안으로 남으면 위험·급박·주의로 나눠 색을 바꿉니다. 마감 없는 퀘스트는 만든 지 14·21·30일을 기준으로 봅니다.", crop: "20 330 380 170" },
      { title: "오프라인 우선", text: "모든 입력을 로컬 SQLite에 먼저 쓰고 30초마다 Supabase와 맞춥니다. 충돌하면 나중에 쓴 쪽이 이깁니다.", crop: "0 120 400 220" },
    ],
    result: [
      "Express 서버로 시작해 Electron 데스크톱 앱으로 옮겼습니다.",
      "1,273줄짜리 DB 파일을 8개 파일로 나눴습니다.",
    ],
  },
  {
    slug: "minesweeper",
    title: "Minesweeper",
    sub: "고전 지뢰찾기",
    cat: "게임",
    year: 2024,
    status: "완성",
    art: "mine",
    zoom: "40 110 320 220",
    stack: ["React", "Redux Toolkit", "Vite", "TypeScript", "styled-components"],
    roles: ["프론트"],
    repo: "https://github.com/cube823/mine-sweeper",
    intro: "윈도우 시절 그 지뢰찾기를 TypeScript로 다시 만들었습니다.",
    words: ["열고", "세고", "꽂는다"],
    problem: "작은 게임이지만 판, 시간, 난이도, 깃발 수처럼 서로 얽힌 상태가 많습니다.",
    solution: "게임·시간·난이도 상태를 Redux Toolkit 슬라이스로 나누고, 화면은 그 상태를 그리기만 하게 했습니다.",
    features: [
      { title: "첫 클릭은 안전하게", text: "판은 첫 클릭 위치를 받은 뒤에 지뢰를 깔아 만듭니다.", crop: "28 104 344 344" },
      { title: "직접 만드는 난이도", text: "가로·세로·지뢰 수를 직접 정할 수 있고, 지뢰는 칸 수의 1/3을 넘지 못하게 막습니다. 위쪽에는 남은 지뢰 수와 시간을 보여 줍니다.", crop: "28 30 344 70" },
      { title: "빈 칸 연쇄 열기", text: "0인 칸을 열면 주변 칸을 스택으로 따라가며 한 번에 엽니다. 재귀가 아니라 반복문이라 큰 판에서도 안전합니다.", crop: "28 104 344 344" },
      { title: "깃발·물음표", text: "우클릭으로 깃발과 물음표를 달고, 지뢰를 밟으면 판 전체를 공개해 잘못 꽂은 깃발을 따로 표시합니다.", crop: "28 30 344 70" },
    ],
    result: ["커밋 53개, 핵심 코드는 하루 만에 만들었습니다."],
  },
  {
    slug: "fair-subway",
    title: "Fair Subway",
    sub: "모두에게 공평한 약속 장소",
    cat: "웹",
    year: 2022,
    status: "구상 단계",
    art: "subway",
    zoom: "40 90 340 260",
    stack: ["TypeScript", "서울 지하철 공공데이터"],
    roles: SOLO,
    repo: "https://github.com/cube823/fair-subway",
    intro: "두 사람 이상이 만날 때, 서울 지하철로 모두에게 공평한 중간 역을 찾아 주는 앱을 구상했습니다.",
    words: ["어디서", "만날까", "공평하게"],
    problem: "약속 장소를 정할 때 지도의 중간 지점은 지하철로는 공평하지 않을 때가 많습니다.",
    solution: "지도상의 거리 대신 각자 지하철로 걸리는 시간을 기준으로 중간 역을 고르려 합니다.",
    features: [
      { title: "공공데이터", text: "서울시 지하철 역 정보를 서버 렌더링 단계에서 받아 와 화면에 넘깁니다.", crop: "0 60 400 260" },
    ],
    result: ["역 목록을 받아 오는 데까지 만들고 멈췄습니다. 중간 역 계산은 아직 없습니다."],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const pad = (i: number) => String(i + 1).padStart(2, "0");
