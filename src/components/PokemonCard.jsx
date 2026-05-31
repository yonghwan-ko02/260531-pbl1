import { useState } from 'react'
import { getPokemonKoName, getTypeDetails } from '../utils/pokemonData'

export default function PokemonCard({ pokemon, onClick, isSelected }) {
  const [isHovered, setIsHovered] = useState(false)
  
  // App에서 상세 데이터가 사전 로드되어 들어온다고 가정합니다 (id, types 등)
  const pokeId = pokemon.id || pokemon.url.split('/')[6]
  const mainType = pokemon.types ? pokemon.types[0]?.type.name : 'normal'
  const typeInfo = getTypeDetails(mainType)
  const koName = getPokemonKoName(pokemon.name)
  const formattedId = String(pokeId).padStart(3, '0')

  // 이미지 경로 설정
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeId}.png`

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative cursor-pointer overflow-hidden rounded-2xl bg-slate-950/45 border backdrop-blur-md transition-all duration-300 transform ${
        isSelected 
          ? 'scale-[1.02] border-blue-500 shadow-lg' 
          : 'border-slate-800/80 hover:-translate-y-1.5'
      }`}
      style={{
        boxShadow: isSelected
          ? `0 0 20px 2px rgba(59, 130, 246, 0.25)`
          : isHovered
          ? `0 10px 25px -5px ${typeInfo.glow}, 0 0 12px 1px ${typeInfo.glow}`
          : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        borderColor: isSelected 
          ? '#3b82f6' 
          : isHovered 
          ? typeInfo.color 
          : 'rgba(30, 41, 59, 0.8)'
      }}
    >
      {/* Dynamic Type Gradient Background Header */}
      <div className={`h-24 bg-gradient-to-b ${typeInfo.gradient} opacity-20 absolute top-0 left-0 right-0 pointer-events-none`}></div>
      
      {/* Pokemon Image Area */}
      <div className="relative pt-6 pb-2 flex justify-center z-10">
        {/* Glowing Circle Behind Artwork */}
        <div 
          className="absolute w-24 h-24 rounded-full blur-xl opacity-40 transition-all duration-300"
          style={{ 
            backgroundColor: typeInfo.color,
            transform: isHovered ? 'scale(1.2)' : 'scale(1)'
          }}
        ></div>
        <div className="relative w-28 h-28 flex items-center justify-center bg-slate-900/40 rounded-full border border-slate-800/50 backdrop-blur-sm shadow-inner">
          <img
            src={imageUrl}
            alt={pokemon.name}
            className={`w-24 h-24 object-contain transition-transform duration-300 ${
              isHovered ? 'scale-110 -rotate-3' : 'scale-100'
            }`}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/128?text=No+Image'
            }}
          />
        </div>
      </div>

      {/* Info Content Area */}
      <div className="p-4 text-center relative z-10">
        {/* ID Badge */}
        <span className="font-digital text-xs font-bold text-slate-500 tracking-wider">
          #{formattedId}
        </span>
        
        {/* Name */}
        <h3 className="font-extrabold text-lg text-white mt-0.5 tracking-tight">
          {koName}
        </h3>
        <p className="text-slate-400 text-xs capitalize font-medium tracking-wide">
          {pokemon.name}
        </p>

        {/* Localized Type Badges */}
        {pokemon.types && (
          <div className="flex justify-center gap-1.5 mt-3">
            {pokemon.types.map((t) => {
              const tDetails = getTypeDetails(t.type.name)
              return (
                <span
                  key={t.type.name}
                  className={`px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold tracking-wider border border-white/5 uppercase ${tDetails.bg} ${tDetails.text}`}
                >
                  {tDetails.ko}
                </span>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
