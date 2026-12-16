export type Feature = { title: string; text: string; crop: string };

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
      "가격 추세는 반드시 같은 단지끼리 비교합니다. 기준금리 방향과 가격 추세로 시장 국면을 나누고, 예산과 대출 조건을 넣으면 국면별 성적표로 단지 유형을 추천합니다.",
    features: [
      { title: "매달 5일 자동 갱신", text: "GitHub Actions가 매달 실거래·금리 데이터를 받아 정리본을 갱신합니다. 새 주제는 수집 모듈과 화면 파일 하나씩만 더하면 됩니다.", crop: "0 260 400 240" },
      { title: "용적률 추정", text: "건축물대장에 용적률이 0으로 남은 오래된 단지는 연면적과 토지면적으로 추정합니다. 필지가 하나인 단지에서 98%가 ±10%p 안에 들어옵니다.", crop: "20 40 300 150" },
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
      { title: "모노레포", text: "웹 앱과 AI 모듈을 pnpm 워크스페이스 두 패키지로 나눴습니다. DB 스키마와 시드는 SQL 파일로 둡니다.", crop: "30 40 340 260" },
      { title: "문서부터", text: "용어·아키텍처·기능·결정 문서를 사람용과 AI용으로 나눠 둡니다.", crop: "120 300 260 140" },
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
      { title: "결과 유형", text: "유형마다 성격 특징, 연애 스타일, 대표 대사, 궁합을 붙였습니다.", crop: "60 100 280 280" },
      { title: "공유하기 좋게", text: "'미친생존남', '찐번식녀'처럼 한눈에 읽히는 이름으로 결과를 부릅니다.", crop: "0 380 400 120" },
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
    stack: ["React", "Vite", "Electron", "TypeScript"],
    roles: SOLO,
    repo: "https://github.com/cube823/dday-app",
    intro: "목표 퇴사일까지 남은 날, 그 전에 익힐 스킬 로드맵, 통장 런웨이를 한 화면에 모았습니다.",
    words: ["남은 날", "익힐 것", "버틸 돈"],
    problem: "퇴사 준비는 날짜, 공부, 돈이 따로 놉니다. 셋을 한 번에 봐야 지금 무엇이 부족한지 보입니다.",
    solution: "D-Day 카운터, 학습 로드맵, 런웨이 계산을 한 화면에 두고 개월·주·퍼센트로 바꿔 볼 수 있게 했습니다.",
    features: [
      { title: "학습 로드맵", text: "블로그, 유튜브, Web3 개발 같은 스킬마다 완료 체크, 진행률 슬라이더, 하위 마일스톤을 답니다.", crop: "20 330 380 170" },
      { title: "D-Day", text: "남은 날과 진행률을 크게 보여 줍니다.", crop: "0 120 400 220" },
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
    stack: ["React", "Redux Toolkit", "Vite", "TypeScript"],
    roles: ["프론트"],
    repo: "https://github.com/cube823/mine-sweeper",
    intro: "윈도우 시절 그 지뢰찾기를 TypeScript로 다시 만들었습니다.",
    words: ["열고", "세고", "꽂는다"],
    problem: "작은 게임이지만 판, 시간, 난이도, 깃발 수처럼 서로 얽힌 상태가 많습니다.",
    solution: "게임·시간·난이도 상태를 Redux Toolkit 슬라이스로 나누고, 화면은 그 상태를 그리기만 하게 했습니다.",
    features: [
      { title: "첫 클릭은 안전하게", text: "판은 첫 클릭 위치를 받은 뒤에 지뢰를 깔아 만듭니다.", crop: "28 104 344 344" },
      { title: "직접 만드는 난이도", text: "가로·세로·지뢰 수를 직접 정할 수 있고, 지뢰는 칸 수의 1/3을 넘지 못하게 막습니다. 위쪽에는 남은 지뢰 수와 시간을 보여 줍니다.", crop: "28 30 344 70" },
    ],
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
    site: "https://fair-subway.vercel.app",
    repo: "https://github.com/cube823/fair-subway",
    intro: "두 사람 이상이 만날 때, 서울 지하철로 모두에게 공평한 중간 역을 찾아 주는 앱을 구상했습니다.",
    words: ["어디서", "만날까", "공평하게"],
    problem: "약속 장소를 정할 때 지도의 중간 지점은 지하철로는 공평하지 않을 때가 많습니다.",
    solution: "지도상의 거리 대신 각자 지하철로 걸리는 시간을 기준으로 중간 역을 고르려 합니다.",
    features: [
      { title: "공공데이터", text: "서울시 지하철 노선·역 데이터를 씁니다.", crop: "0 60 400 260" },
      { title: "여기서 만나요", text: "모두의 이동 시간이 가장 고른 역을 하나 짚어 줍니다.", crop: "150 200 240 120" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const pad = (i: number) => String(i + 1).padStart(2, "0");
