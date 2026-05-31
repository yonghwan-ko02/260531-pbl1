import { useState, useEffect } from 'react'
import { getPokemonKoName, getTypeDetails, getAbilityDetails, getStatKoName } from '../utils/pokemonData'

export default function PokemonDetail({ pokemon }) {
  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('info') // 'info' | 'stats'

  useEffect(() => {
    if (!pokemon) return;

    // 만약 이미 상세정보(stats, abilities)를 다 들고 있다면 API 호출하지 않고 즉시 사용
    if (pokemon.stats && pokemon.abilities) {
      setDetails(pokemon)
      setLoading(false)
      return
    }

    // 그렇지 않다면 상세정보 조회
    fetchPokemonDetails()
  }, [pokemon])

  const fetchPokemonDetails = async () => {
    try {
      setLoading(true)
      const response = await fetch(pokemon.url)
      const data = await response.json()
      setDetails(data)
    } catch (error) {
      console.error('포켓몬 상세 정보를 불러올 수 없습니다:', error)
    } finally {
      setLoading(false)
    }
  }

  // 울음소리 재생 핸들러
  const playCry = () => {
    if (!details) return
    
    // PokeAPI v2 오디오 울음소리 경로
    const audioUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/cries/${details.id}.ogg`
    const audio = new Audio(audioUrl)
    audio.volume = 0.25
    audio.play().catch((err) => {
      console.warn('사운드 재생 에러:', err)
      // 레거시 사운드 대안 시도
      const legacyUrl = `https://play.pokemonshowdown.com/audio/cries/${details.name.toLowerCase().replace('-', '')}.ogg`
      const legacyAudio = new Audio(legacyUrl)
      legacyAudio.volume = 0.2
      legacyAudio.play().catch(e => console.log('대체 오디오 재생 불가:', e))
    })
  }

  // 로딩 상태 뷰
  if (loading) {
    return (
      <div className="relative rounded-3xl bg-slate-950/45 border border-slate-800/80 backdrop-blur-md p-8 text-center flex flex-col items-center justify-center min-h-[550px] overflow-hidden grid-lines">
        {/* Pulsing Pokeball Loading */}
        <div className="relative flex items-center justify-center mb-4">
          <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-red-500 animate-spin"></div>
        </div>
        <p className="text-slate-400 font-digital text-sm tracking-wider">SCANNING POKEMON DATABASE...</p>
      </div>
    )
  }

  // 포켓몬이 선택되지 않은 대기 상태 뷰
  if (!pokemon || !details) {
    return (
      <div className="relative rounded-3xl bg-slate-950/45 border border-slate-800/80 backdrop-blur-md p-8 text-center flex flex-col items-center justify-center min-h-[550px] overflow-hidden grid-lines shadow-2xl">
        {/* Hologram Radar Pulse */}
        <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-slate-900/60 border border-slate-700/30 text-blue-500 text-3xl mb-6 shadow-inner pulse-glow">
          <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-ping"></div>
          <i className="fa-solid fa-satellite-dish text-4xl text-blue-400"></i>
        </div>
        
        <h3 className="text-white font-extrabold text-xl mb-2 tracking-wider uppercase font-digital">System Standby</h3>
        <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
          도감 분석 스캐너가 준비되었습니다.<br/>
          좌측 목록에서 포켓몬을 선택하여 상세 생체 신호와 분석 데이터를 열람하십시오.
        </p>

        {/* Scan Bar Effect */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-500/25 scanline"></div>
      </div>
    )
  }

  const pokeId = details.id
  const mainType = details.types[0]?.type.name || 'normal'
  const typeInfo = getTypeDetails(mainType)
  const koName = getPokemonKoName(details.name)
  const formattedId = String(pokeId).padStart(3, '0')

  return (
    <div className="relative rounded-3xl bg-slate-950/60 border border-slate-800/80 backdrop-blur-md overflow-hidden shadow-2xl min-h-[550px] flex flex-col grid-lines">
      {/* Laser Scanning Effect */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan-500/15 scanline"></div>
      
      {/* Hologram header background */}
      <div className={`h-40 bg-gradient-to-b ${typeInfo.gradient} opacity-20 absolute top-0 left-0 right-0 pointer-events-none`}></div>
      
      {/* Pokemon Image Block */}
      <div className="relative pt-8 pb-4 flex flex-col items-center justify-center z-10">
        <div className="absolute w-40 h-40 rounded-full blur-3xl opacity-35" style={{ backgroundColor: typeInfo.color }}></div>
        
        {/* Play sound speaker badge */}
        <div className="absolute top-6 right-6">
          <button
            onClick={playCry}
            className="text-xs px-3.5 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-blue-400 hover:text-white transition-all flex items-center gap-1.5 shadow-lg active:scale-95"
            title="포켓몬 울음소리 재생"
          >
            <i className="fa-solid fa-volume-high text-[10px] animate-pulse"></i>
            울음소리
          </button>
        </div>

        {/* Display Badge ID */}
        <div className="absolute top-6 left-6">
          <span className="font-digital text-sm font-black text-slate-500 bg-slate-900/60 px-3 py-1 rounded-lg border border-slate-800">
            NO.{formattedId}
          </span>
        </div>

        {/* Image Frame */}
        <div className="w-48 h-48 flex items-center justify-center bg-slate-900/30 rounded-full border border-slate-800/40 backdrop-blur-sm shadow-2xl relative">
          <img
            src={details.sprites.other['official-artwork'].front_default || details.sprites.front_default}
            alt={details.name}
            className="w-40 h-40 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)] animate-[bounce_5s_infinite_ease-in-out]"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/200?text=No+Image'
            }}
          />
        </div>
      </div>

      {/* Main Info Content */}
      <div className="p-6 pt-2 flex-grow flex flex-col z-10">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">{koName}</h2>
          <p className="text-slate-400 text-xs capitalize mt-0.5 font-semibold tracking-wider">{details.name}</p>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-slate-800/80 mb-5">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-2 text-sm font-extrabold transition-all border-b-2 ${
              activeTab === 'info'
                ? 'border-blue-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <i className="fa-solid fa-circle-info mr-1.5"></i> 분석 정보
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-2 text-sm font-extrabold transition-all border-b-2 ${
              activeTab === 'stats'
                ? 'border-blue-500 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <i className="fa-solid fa-chart-simple mr-1.5"></i> 기본 스탯
          </button>
        </div>

        {/* Tab Contents */}
        <div className="flex-grow">
          {activeTab === 'info' ? (
            <div className="space-y-5 animate-fadeIn">
              {/* Type Grid */}
              <div>
                <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <i className="fa-solid fa-tags text-[10px] text-blue-400"></i> 속성 타입
                </h4>
                <div className="flex gap-2">
                  {details.types.map((type) => {
                    const tDetails = getTypeDetails(type.type.name)
                    return (
                      <span
                        key={type.type.name}
                        className={`px-3 py-1 rounded-xl text-xs font-bold border border-white/5 uppercase shadow-md ${tDetails.bg} ${tDetails.text}`}
                        style={{ boxShadow: `0 2px 10px 0 ${tDetails.glow}` }}
                      >
                        {tDetails.ko}
                      </span>
                    )
                  })}
                </div>
              </div>

              {/* Physical Dimension Grid */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-2xl flex flex-col justify-center">
                  <span className="text-[10px] font-extrabold text-slate-400 flex items-center justify-center gap-1">
                    <i className="fa-solid fa-ruler-vertical text-cyan-400"></i> 신장 (키)
                  </span>
                  <p className="font-digital text-lg font-black text-white mt-1">
                    {(details.height / 10).toFixed(1)} <span className="text-xs text-slate-400 font-sans">m</span>
                  </p>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/80 p-3 rounded-2xl flex flex-col justify-center">
                  <span className="text-[10px] font-extrabold text-slate-400 flex items-center justify-center gap-1">
                    <i className="fa-solid fa-weight-hanging text-amber-400"></i> 체중 (무게)
                  </span>
                  <p className="font-digital text-lg font-black text-white mt-1">
                    {(details.weight / 10).toFixed(1)} <span className="text-xs text-slate-400 font-sans">kg</span>
                  </p>
                </div>
              </div>

              {/* Abilities translation list */}
              <div>
                <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <i className="fa-solid fa-brain text-[10px] text-blue-400"></i> 포켓몬 특성
                </h4>
                <div className="space-y-2">
                  {details.abilities.map((ability) => {
                    const abDetails = getAbilityDetails(ability.ability.name)
                    return (
                      <div
                        key={ability.ability.name}
                        className="bg-slate-900/40 border border-slate-900/80 p-3 rounded-2xl text-left"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-blue-400">
                            {abDetails.ko}
                          </span>
                          {ability.is_hidden && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-500 font-extrabold border border-slate-800/50">
                              숨겨진 특성
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                          {abDetails.desc}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* Stats Tab Contents with glowing progress bars */
            <div className="space-y-4 animate-fadeIn">
              <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <i className="fa-solid fa-sliders text-[10px] text-blue-400"></i> 스탯 차트
              </h4>
              <div className="space-y-3">
                {details.stats.map((stat) => {
                  const statKo = getStatKoName(stat.stat.name)
                  const percent = Math.min(100, (stat.base_stat / 150) * 100)
                  return (
                    <div key={stat.stat.name} className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 font-bold">{statKo}</span>
                        <span className="font-digital font-black text-white">{stat.base_stat}</span>
                      </div>
                      <div className="w-full bg-slate-900 border border-slate-800/80 rounded-full h-3.5 p-[2px] overflow-hidden flex">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ease-out`}
                          style={{
                            width: `${percent}%`,
                            backgroundColor: typeInfo.color,
                            boxShadow: `0 0 8px 1px ${typeInfo.color}`
                          }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
