import PokemonCard from './PokemonCard'

export default function PokemonList({ pokemon, onSelectPokemon, selectedPokemon }) {
  if (pokemon.length === 0) {
    return (
      <div className="text-center py-16 bg-slate-950/20 rounded-3xl border border-slate-900/60 p-8 backdrop-blur-md">
        <div className="w-16 h-16 bg-slate-900/50 rounded-full flex items-center justify-center text-slate-500 text-2xl mx-auto mb-4 border border-slate-800">
          <i className="fa-solid fa-magnifying-glass animate-bounce"></i>
        </div>
        <h3 className="text-white font-extrabold text-lg mb-1 tracking-tight">검색 결과가 없습니다</h3>
        <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
          입력하신 이름 또는 활성화된 속성 필터 조합에 일치하는 포켓몬이 목록에 존재하지 않습니다. 다른 검색어를 입력해보세요.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 xl:gap-5 pb-8">
      {pokemon.map((poke) => (
        <PokemonCard
          key={poke.name}
          pokemon={poke}
          isSelected={selectedPokemon && selectedPokemon.id === poke.id}
          onClick={() => onSelectPokemon(poke)}
        />
      ))}
    </div>
  )
}
