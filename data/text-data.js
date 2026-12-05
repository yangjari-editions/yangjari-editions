// ── 텍스트 포스트 데이터 ──
// 새 포스트를 추가할 때 이 배열 맨 앞에 객체를 추가하세요.
// href:      포스트 상세 페이지 경로
// img:       썸네일 이미지 경로 (사이트 루트 기준)
// alt:       이미지 alt 텍스트
// title:     포스트 제목
// translator: 번역자 (없으면 null)
// date:      날짜 문자열
// desc:      설명 텍스트

const TEXT_POSTS = [
  {
    href:       "/text/hm_writing/",
    img:        "images/text/hm_writing/hm_00.jpg",
    alt:        "— 글쓰기에 관한 성찰",
    title:      "— 글쓰기에 관한 성찰",
    author:     "헨리 밀러",
    translator: "이옥준 번역",
    date:       "2026년 10월 15일",
    desc:       "『글쓰기에 관한 성찰(Reflections on Writing)』, 1941년"
  },
  {
    href:       "/text/cioran_fanatisme/",
    img:        "images/text/cioran_fanatisme/cioran_front.webp",
    alt:        "— 광신주의의 계보",
    title:      "— 광신주의의 계보",
    author:     "에밀 시오랑",
    translator: "표은선 번역",
    date:       "2026년 10월 3일",
    desc:       "『해체의 개설(Précis de décomposition)』, 1949년"
  },
  {
    href:       "/text/celine_rousseaux/",
    img:        "images/text/celine_rousseaux/celine_rousseaux_01.jpg",
    alt:        "— 앙드레 루소에게 보내는 편지",
    title:      "— 앙드레 루소에게 보내는 편지",
    author:     "루이페르디낭 셀린",
    translator: "표은선 번역",
    date:       "2026년 8월 9일",
    desc:       "앙드레 루소(André Rousseaux)에게 보내는 셀린의 편지"
  },
  {
    href:       "/text/gombrowicz/",
    img:        "/images/text/gombrowicz/gombrowicz_main.jpg?v=20261205-1246",
    alt:        "— 일기",
    title:      "— 일기",
    author:     "비톨드 곰브로비치",
    translator: "표은선 번역",
    date:       "2026년 7월 5일",
    desc:       "베토벤과 예술의 형식에 대하여"
  },
  {
    href:       "/text/cioran_entretien/",
    img:        "/images/text/cioran_entretien/cioran_entretien_main.webp?v=20261205-1304",
    alt:        "— 인터뷰",
    title:      "— 인터뷰",
    author:     "에밀 시오랑",
    translator: "표은선 번역",
    date:       "2026년 6월 3일",
    desc:       "「깨우기 위해 쓰다」, 『엘 파이스(El País)』, 1977년"
  },
  {
    href:       "/text/celine_rabelais/",
    img:        "images/text/celine_rabelais/meudon_celine.jpg",
    alt:        "— 프랑수아 라블레에 대하여",
    title:      "— 프랑수아 라블레에 대하여",
    author:     "루이페르디낭 셀린",
    translator: "표은선 번역",
    date:       "2026년 5월 1일",
    desc:       "『라블레, 그는 한 방을 놓쳤다 (Rabelais, il a raté son coup)』"
  },
  {
    href:       "/text/cezanne_bernard/",
    img:        "/images/text/cezanne_bernard/cezanne-mont-sainte-victoire_main_01.webp?v=20261205-bw",
    alt:        "— 에밀 베르나르에게 보내는 편지",
    title:      "— 에밀 베르나르에게 보내는 편지",
    author:     "폴 세잔",
    translator: "표은선 번역",
    date:       "2026년 4월 17일",
    desc:       "에밀 베르나르(Émile Bernard)에게 보내는 세잔의 편지"
  },
  {
    href:       "/text/gb_01/",
    img:        "/images/text/gb_01/17227368886.jpg?v=20261205-bw",
    alt:        "— 『댄디즘과 조지 브러멀』 서문",
    title:      "— 『댄디즘과 조지 브러멀』 서문",
    author:     "쥘 바르베 도르비이",
    translator: "표은선 번역",
    date:       "2026년 4월 5일",
    desc:       "『댄디즘과 조지 브러멀(Du Dandysme et de Georges Brummell)』의 제2판 서문"
  },
  {
    href:       "/text/dialogue-petite-edition/",
    img:        "/images/text/dialogue-petite-edition/text_03_01_main.webp?v=20261205-bw",
    alt:        "— 소규모 출판에 관한 대화",
    title:      "— 소규모 출판에 관한 대화",
    author:     "브뤼노 루아",
    translator: "표은선 번역",
    date:       "2026년 3월 28일",
    desc:       "파타 모르가나의 설립자 브뤼노 루아(Bruno Roy)의 소규모 출판에 대한 대화"
  },
  {
    href:       "/text/huysmans-interview/",
    img:        "/images/sound/day_01/text_02_main.webp",
    alt:        "— 인터뷰",
    title:      "— 인터뷰",
    author:     "조리스카를 위스망스",
    translator: "표은선 번역",
    date:       "2026년 3월 15일",
    desc:       "인터뷰, 『오늘의 사람들(Les hommes d'aujourd'hui)』, N°263, 1886년"
  },
  {
    href:       "/text/flaubert_lc/",
    hidden:     true,
    img:        "images/text/flaubert_lc/text_04_main_0.webp",
    alt:        "— 루이즈 콜레에게 보내는 편지",
    title:      "— 루이즈 콜레에게 보내는 편지",
    author:     "귀스타브 플로베르",
    translator: "표은선 번역",
    date:       "2026년 3월 1일",
    desc:       "루이즈 콜레(Louise Colet)에게 보내는 플로베르의 편지"
  }
];
