// 1세대 151마리 포켓몬 영문명 -> 한국어 공식 번역 매핑
export const pokemonNamesKo = {
  bulbasaur: '이상해씨',
  ivysaur: '이상해풀',
  venusaur: '이상해꽃',
  charmander: '파이리',
  charmeleon: '리자드',
  charizard: '리자몽',
  squirtle: '꼬부기',
  wartortle: '어니부기',
  blastoise: '거북왕',
  caterpie: '캐터피',
  metapod: '단데기',
  butterfree: '버터플',
  weedle: '뿔충이',
  kakuna: '딱충이',
  beedrill: '독침붕',
  pidgey: '구구',
  pidgeotto: '피전',
  pidgeot: '피전투',
  rattata: '꼬렛',
  raticate: '레트라',
  spearow: '깨비참',
  fearow: '깨비드릴조',
  ekans: '아보',
  arbok: '아보크',
  pikachu: '피카츄',
  raichu: '라이츄',
  sandshrew: '모래두지',
  sandslash: '고지',
  'nidoran-f': '니드런♀',
  nidorina: '니드런',
  nidoqueen: '니드퀸',
  'nidoran-m': '니드런♂',
  nidorino: '니드러노',
  nidoking: '니드킹',
  clefairy: '삐삐',
  clefable: '픽시',
  vulpix: '식스테일',
  ninetales: '나인테일',
  jigglypuff: '푸린',
  wigglytuff: '푸크린',
  zubat: '주뱃',
  golbat: '골뱃',
  oddish: '뚜벅초',
  gloom: '냄새꼬',
  vileplume: '라플레시아',
  paras: '파라스',
  parasect: '파라섹트',
  venonat: '콘팡',
  venomoth: '도나리',
  diglett: '디그다',
  dugtrio: '닥트리오',
  meowth: '나옹',
  persian: '페르시온',
  psyduck: '고라파덕',
  golduck: '골덕',
  mankey: '망키',
  primeape: '성원숭',
  growlithe: '가디',
  arcanine: '윈디',
  poliwag: '발챙이',
  poliwhirl: '수륙챙이',
  poliwrath: '강챙이',
  abra: '캐이시',
  kadabra: '윤겔라',
  alakazam: '후딘',
  machop: '알통몬',
  machoke: '근육몬',
  machamp: '괴력몬',
  bellsprout: '모다피',
  weepinbell: '우츠동',
  victreebel: '우츠보트',
  tentacool: '왕눈해',
  tentacruel: '독파리',
  geodude: '꼬마돌',
  graveler: '데구리',
  golem: '딱구리',
  ponyta: '포니타',
  rapidash: '날쌩마',
  slowpoke: '야돈',
  slowbro: '야도란',
  magnemite: '코일',
  magneton: '레어코일',
  farfetchd: '파오리',
  doduo: '두두',
  dodrio: '두트리오',
  seel: '쥬쥬',
  dewgong: '쥬레곤',
  grimer: '질퍽이',
  muk: '질뻐기',
  shellder: '셀러',
  cloyster: '파르셀',
  gastly: '고오스',
  haunter: '고우스트',
  gengar: '팬텀',
  onix: '롱스톤',
  drowzee: '슬리프',
  hypno: '슬리퍼',
  krabby: '크랩',
  kingler: '킹크랩',
  voltorb: '찌리리공',
  electrode: '붐볼',
  exeggcute: '아라리',
  exeggutor: '나시',
  cubone: '탕구리',
  marowak: '텅구리',
  hitmonlee: '시라소몬',
  hitmonchan: '홍수몬',
  lickitung: '내루미',
  koffing: '또가스',
  weezing: '또도가스',
  rhyhorn: '뿔카노',
  rhydon: '코뿌리',
  chansey: '럭키',
  tangela: '덩쿠리',
  kangaskhan: '캥카',
  horsea: '쏘드라',
  seadra: '시드라',
  goldeen: '콘치',
  seaking: '왕콘치',
  staryu: '별가사리',
  starmie: '아쿠스타',
  'mr-mime': '마임맨',
  scyther: '스라크',
  jynx: '루주라',
  electabuzz: '에레브',
  magmar: '마그마',
  pinsir: '쁘사이저',
  tauros: '켄타로스',
  magikarp: '잉어킹',
  gyarados: '갸라도스',
  lapras: '라프라스',
  ditto: '메타몽',
  eevee: '이브이',
  vaporeon: '샤미드',
  jolteon: '쥬피썬더',
  flareon: '부스터',
  porygon: '폴리곤',
  omanyte: '암나이트',
  omastar: '암스타',
  kabuto: '투구',
  kabutops: '투구푸스',
  aerodactyl: '프테라',
  snorlax: '잠만보',
  articuno: '프리져',
  zapdos: '썬더',
  moltres: '파이어',
  dratini: '미뇽',
  dragonair: '신뇽',
  dragonite: '망나뇽',
  mewtwo: '뮤츠',
  mew: '뮤'
};

// 포켓몬 영문명 검색을 한글명으로 변경하거나 포괄적으로 반환하는 헬퍼 함수
export const getPokemonKoName = (engName) => {
  const normalized = engName.toLowerCase().replace(/\s+/g, '-');
  return pokemonNamesKo[normalized] || engName;
};

// 타입 영한 매핑, 배지 배경색, 그라디언트, 네온 글로우 스타일 정의
export const typeTranslations = {
  normal: {
    ko: '노말',
    bg: 'bg-neutral-400',
    text: 'text-neutral-900',
    color: '#A8A878',
    glow: 'rgba(168, 168, 120, 0.5)',
    gradient: 'from-neutral-400 to-neutral-500'
  },
  fire: {
    ko: '불꽃',
    bg: 'bg-orange-500',
    text: 'text-white',
    color: '#F08030',
    glow: 'rgba(240, 128, 48, 0.6)',
    gradient: 'from-orange-500 to-red-600'
  },
  water: {
    ko: '물',
    bg: 'bg-blue-500',
    text: 'text-white',
    color: '#6890F0',
    glow: 'rgba(104, 144, 240, 0.6)',
    gradient: 'from-blue-500 to-indigo-600'
  },
  grass: {
    ko: '풀',
    bg: 'bg-emerald-500',
    text: 'text-white',
    color: '#78C850',
    glow: 'rgba(120, 200, 80, 0.6)',
    gradient: 'from-emerald-500 to-teal-600'
  },
  electric: {
    ko: '전기',
    bg: 'bg-yellow-400',
    text: 'text-neutral-900',
    color: '#F8D030',
    glow: 'rgba(248, 208, 48, 0.6)',
    gradient: 'from-yellow-400 to-amber-500'
  },
  ice: {
    ko: '얼음',
    bg: 'bg-cyan-300',
    text: 'text-neutral-900',
    color: '#98D8D8',
    glow: 'rgba(152, 216, 216, 0.6)',
    gradient: 'from-cyan-300 to-blue-400'
  },
  fighting: {
    ko: '격투',
    bg: 'bg-red-600',
    text: 'text-white',
    color: '#C03028',
    glow: 'rgba(192, 48, 40, 0.6)',
    gradient: 'from-red-600 to-red-800'
  },
  poison: {
    ko: '독',
    bg: 'bg-purple-500',
    text: 'text-white',
    color: '#A040A0',
    glow: 'rgba(160, 64, 160, 0.6)',
    gradient: 'from-purple-500 to-fuchsia-700'
  },
  ground: {
    ko: '땅',
    bg: 'bg-amber-600',
    text: 'text-white',
    color: '#E0C068',
    glow: 'rgba(224, 192, 104, 0.5)',
    gradient: 'from-amber-600 to-amber-800'
  },
  flying: {
    ko: '비행',
    bg: 'bg-indigo-400',
    text: 'text-white',
    color: '#A890F0',
    glow: 'rgba(168, 144, 240, 0.5)',
    gradient: 'from-indigo-400 to-purple-500'
  },
  psychic: {
    ko: '에스퍼',
    bg: 'bg-rose-500',
    text: 'text-white',
    color: '#F85888',
    glow: 'rgba(248, 88, 136, 0.6)',
    gradient: 'from-rose-500 to-pink-600'
  },
  bug: {
    ko: '벌레',
    bg: 'bg-lime-500',
    text: 'text-white',
    color: '#A8B820',
    glow: 'rgba(168, 184, 32, 0.6)',
    gradient: 'from-lime-500 to-emerald-600'
  },
  rock: {
    ko: '바위',
    bg: 'bg-stone-500',
    text: 'text-white',
    color: '#B8A038',
    glow: 'rgba(184, 160, 56, 0.5)',
    gradient: 'from-stone-500 to-stone-700'
  },
  ghost: {
    ko: '고스트',
    bg: 'bg-violet-700',
    text: 'text-white',
    color: '#705898',
    glow: 'rgba(112, 88, 152, 0.6)',
    gradient: 'from-violet-700 to-indigo-900'
  },
  dragon: {
    ko: '드래곤',
    bg: 'bg-indigo-700',
    text: 'text-white',
    color: '#7038F8',
    glow: 'rgba(112, 56, 248, 0.6)',
    gradient: 'from-indigo-700 to-violet-800'
  },
  dark: {
    ko: '악',
    bg: 'bg-stone-800',
    text: 'text-white',
    color: '#705848',
    glow: 'rgba(112, 88, 72, 0.5)',
    gradient: 'from-stone-800 to-stone-950'
  },
  steel: {
    ko: '강철',
    bg: 'bg-zinc-400',
    text: 'text-zinc-900',
    color: '#B8B8D0',
    glow: 'rgba(184, 184, 208, 0.5)',
    gradient: 'from-zinc-400 to-zinc-500'
  },
  fairy: {
    ko: '페어리',
    bg: 'bg-pink-400',
    text: 'text-white',
    color: '#EE99AC',
    glow: 'rgba(238, 153, 172, 0.6)',
    gradient: 'from-pink-400 to-rose-400'
  }
};

export const getTypeDetails = (typeName) => {
  const normalized = typeName.toLowerCase();
  return typeTranslations[normalized] || {
    ko: typeName.toUpperCase(),
    bg: 'bg-gray-400',
    text: 'text-white',
    color: '#999999',
    glow: 'rgba(153, 153, 153, 0.5)',
    gradient: 'from-gray-400 to-gray-500'
  };
};

// 1세대 주요 특성(Abilities) 번역 및 설명
export const abilityTranslations = {
  overgrow: { ko: '심록', desc: 'HP가 1/3 이하로 줄어들었을 때 풀 타입 기술의 위력이 1.5배 상승합니다.' },
  blaze: { ko: '맹화', desc: 'HP가 1/3 이하로 줄어들었을 때 불꽃 타입 기술의 위력이 1.5배 상승합니다.' },
  torrent: { ko: '급류', desc: 'HP가 1/3 이하로 줄어들었을 때 물 타입 기술의 위력이 1.5배 상승합니다.' },
  'shield-dust': { ko: '인분', desc: '기술의 추가 효과(상태이상, 랭크 다운 등)를 일체 받지 않습니다.' },
  'shed-skin': { ko: '탈피', desc: '매 턴 종료 시 30% 확률로 상태 이상(마비, 화상 등)이 치유됩니다.' },
  'compound-eyes': { ko: '복안', desc: '기술의 명중률이 1.3배 상승합니다. 지닌 물건 획득 확률도 증가합니다.' },
  swarm: { ko: '벌레의알림', desc: 'HP가 1/3 이하로 줄어들었을 때 벌레 타입 기술의 위력이 1.5배 상승합니다.' },
  'keen-eye': { ko: '날카로운눈', desc: '상대가 나의 명중률을 떨어뜨릴 수 없고, 상대의 회피율 상승을 무시합니다.' },
  'run-away': { ko: '도주', desc: '야생 포켓몬과의 배틀에서 항상 100% 확률로 도망칠 수 있습니다.' },
  static: { ko: '정전기', desc: '접촉 기술을 사용한 상대방에게 30% 확률로 마비 상태를 유발합니다.' },
  levitate: { ko: '부유', desc: '땅 타입 기술의 데미지를 완전히 면제받고 모래지옥 등의 영향을 받지 않습니다.' },
  'chlorophyll': { ko: '엽록소', desc: '날씨가 햇살이 강함(맑음) 상태일 때 스피드 능력치가 2배로 상승합니다.' },
  'effect-spore': { ko: '포자', desc: '접촉한 상대에게 10% 확률로 독, 10% 확률로 마비, 10% 확률로 잠듦 상태를 유발합니다.' },
  'poison-point': { ko: '독가시', desc: '접촉 기술을 사용한 상대방에게 30% 확률로 독 상태를 유발합니다.' },
  'inner-focus': { ko: '정신력', desc: '상대방의 기술에 기가 죽지 않고 위협 특성에도 공격력이 깎이지 않습니다.' },
  'guts': { ko: '근성', desc: '상태 이상에 걸렸을 때 공격력이 1.5배 상승하며 화상의 공격력 감소를 무시합니다.' },
  'flash-fire': { ko: '타오르는불꽃', desc: '불꽃 타입 기술을 무효화하며, 무효 시 자신의 불꽃 기술 위력이 1.5배 증가합니다.' },
  'intimidate': { ko: '위협', desc: '배틀에 등장했을 때 모든 적 포켓몬의 공격을 1랭크 하락시킵니다.' },
  'synchronize': { ko: '싱크로', desc: '자신이 독, 마비, 화상에 걸렸을 때 원인을 제공한 상대에게 동일한 상태이상을 겁니다.' },
  'clear-body': { ko: '클리어바디', desc: '상대 기술이나 특성으로 인해 자신의 능력치 랭크가 떨어지지 않습니다.' },
  'natural-cure': { ko: '자연치유', desc: '다른 포켓몬으로 교체되거나 배틀이 끝나면 자신의 모든 상태이상을 치유합니다.' },
  'serene-grace': { ko: '하늘의은총', desc: '자신이 사용하는 기술들의 추가 효과(상태이상, 부가효과 등) 발동 확률이 2배가 됩니다.' },
  'oblivious': { ko: '둔감', desc: '헤롱헤롱, 도발, 유혹 상태에 빠지지 않고 위협 특성에도 공격력이 깎이지 않습니다.' },
  'cloud-nine': { ko: '날씨부정', desc: '필드에 존재하는 모든 날씨의 효과(날씨로 인한 버프 및 데미지)를 무효화합니다.' },
  'damp': { ko: '유폭방지', desc: '모든 포켓몬의 자폭 및 대폭발 기술 사용을 봉쇄하고 유폭 특성도 비활성화합니다.' },
  'water-absorb': { ko: '저수', desc: '물 타입 기술을 받으면 데미지를 무효화하고 최대 HP의 1/4만큼 회복합니다.' },
  'swift-swim': { ko: '슥슥', desc: '날씨가 비 상태일 때 스피드 능력치가 2배로 상승합니다.' },
  'battle-armor': { ko: '전투무장', desc: '상대의 공격이 자신의 급소(크리티컬)에 맞지 않도록 무효화합니다.' },
  'rock-head': { ko: '돌머리', desc: '반동 데미지를 받는 공격 기술(이판사판태클 등)을 써도 반동 피해를 받지 않습니다.' },
  'sturdy': { ko: '옹골참', desc: 'HP가 가득 찬 상태에서 일격사 기술을 무효화하고 기절할 데미지를 입어도 HP 1로 버팁니다.' },
  'limber': { ko: '유연', desc: '마비 상태에 전혀 걸리지 않습니다.' },
  'insomnia': { ko: '불면', desc: '잠듦 상태에 전혀 걸리지 않으며, 잠꼬대나 하품 상태도 무시합니다.' },
  'own-tempo': { ko: '마이페이스', desc: '혼란 상태에 빠지지 않으며 위협 특성에도 공격력이 깎이지 않습니다.' },
  'hyper-cutter': { ko: '괴력집게', desc: '상대방의 기술이나 특성으로 인해 자신의 공격 랭크가 떨어지지 않습니다.' },
  'shell-armor': { ko: '조개껍질아머', desc: '상대의 공격이 급소에 맞지 않도록 보호받습니다.' },
  'soundproof': { ko: '방음', desc: '소리와 관련된 모든 기술(울부짖기, 하이퍼보이스, 노래하기 등)의 효과를 무시합니다.' },
  'immunity': { ko: '면역', desc: '독 및 맹독 상태에 전혀 걸리지 않습니다.' },
  'sand-veil': { ko: '모래숨기', desc: '모래바람 날씨일 때 자신의 회피율이 20% 상승하고 모래바람 데미지를 입지 않습니다.' },
  'pressure': { ko: '프레셔', desc: '자신을 대상으로 기술을 쓰는 상대의 PP 소모량을 1 증가시켜 2씩 소모하게 만듭니다.' },
  'magnet-pull': { ko: '자력', desc: '상대 강철 타입 포켓몬이 도망치거나 교체되지 못하도록 강하게 잡아둡니다.' },
  'speed-boost': { ko: '가속', desc: '매 턴이 끝날 때마다 자신의 스피드 능력치가 1랭크씩 지속적으로 상승합니다.' },
  'trace': { ko: '트레이스', desc: '배틀에 나오면 상대 포켓몬 중 하나의 특성을 복사하여 동일하게 사용합니다.' },
  'wonder-guard': { ko: '불가사의부적', desc: '자신의 약점이 되는 타입(효과가 굉장함) 이외의 모든 직접 타격 데미지를 무효화합니다.' },
  'thick-fat': { ko: '두꺼운지방', desc: '불꽃 타입과 얼음 타입 기술로부터 받는 데미지를 절반(50%)으로 반감시킵니다.' }
};

export const getAbilityDetails = (abilityName) => {
  const normalized = abilityName.toLowerCase();
  if (abilityTranslations[normalized]) {
    return abilityTranslations[normalized];
  }
  // 일반적인 형식으로 번역이 없는 경우 가독성 좋게 포맷팅
  const koFormatted = normalized
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  return {
    ko: koFormatted,
    desc: 'PokéAPI 특수 능력입니다.'
  };
};

// 능력치(Stats) 한글 매핑 및 시각화용 테마
export const statNamesKo = {
  hp: '체력 (HP)',
  attack: '공격력 (ATK)',
  defense: '방어력 (DEF)',
  'special-attack': '특수공격 (SPA)',
  'special-defense': '특수방어 (SPD)',
  speed: '스피드 (SPD)'
};

export const getStatKoName = (statName) => {
  const normalized = statName.toLowerCase();
  return statNamesKo[normalized] || statName.toUpperCase();
};
