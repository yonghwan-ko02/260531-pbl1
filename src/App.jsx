import { useState, useEffect } from 'react'
import PokemonList from './components/PokemonList'
import SearchBar from './components/SearchBar'
import PokemonDetail from './components/PokemonDetail'
import { getPokemonKoName } from './utils/pokemonData'

export default function App() {
  const [pokemonList, setPokemonList] = useState([])
  const [filteredPokemon, setFilteredPokemon] = useState([])
  const [selectedPokemon, setSelectedPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedType, setSelectedType] = useState(null)  // 임시로 유지 (Task 4에서 제거)
  const [filterMode, setFilterMode] = useState('or')
  const [sortBy, setSortBy] = useState('id-asc')

  useEffect(() => {
    fetchPokemonList()
  }, [])

  const fetchPokemonList = async () => {
    try {
      setLoading(true)
      // 1세대 151마리 모두 조회
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
      const data = await response.json()
      
      // 사용자 경험 극대화를 위해 각 포켓몬의 상세 데이터(타입, 스탯, 이미지 등)를 병렬 사전 로딩합니다.
      const detailedList = await Promise.all(
        data.results.map(async (pokemon) => {
          const detailRes = await fetch(pokemon.url)
          return detailRes.json()
        })
      )
      
      setPokemonList(detailedList)
      setFilteredPokemon(detailedList)
    } catch (error) {
      console.error('포켓몬 목록을 불러올 수 없습니다:', error)
    } finally {
      setLoading(false)
    }
  }

  // 검색어, 속성 필터, 정렬 기준 변경 시 실시간 필터링
  useEffect(() => {
    if (pokemonList.length > 0) {
      let filtered = [...pokemonList]

      // 1. 이름 검색 (한글 또는 영문 대소문자 매칭)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim()
        filtered = filtered.filter((poke) => {
          const koName = getPokemonKoName(poke.name)
          return poke.name.toLowerCase().includes(query) || koName.includes(query)
        })
      }

      // 2. 속성(타입) 필터링
      if (selectedTypes.length > 0) {
        if (filterMode === 'or') {
          // OR 모드: 선택한 타입 중 하나라도 가진 포켓몬
          filtered = filtered.filter((poke) =>
            poke.types.some((t) => selectedTypes.includes(t.type.name))
          )
        } else {
          // AND 모드: 선택한 모든 타입을 가진 포켓몬
          filtered = filtered.filter((poke) =>
            selectedTypes.every((type) =>
              poke.types.some((t) => t.type.name === type)
            )
          )
        }
      }

      // 3. 정렬 기준 정렬
      filtered.sort((a, b) => {
        if (sortBy === 'id-asc') {
          return a.id - b.id
        } else if (sortBy === 'id-desc') {
          return b.id - a.id
        } else if (sortBy === 'name-asc') {
          const nameA = getPokemonKoName(a.name)
          const nameB = getPokemonKoName(b.name)
          return nameA.localeCompare(nameB, 'ko')
        } else if (sortBy === 'name-desc') {
          const nameA = getPokemonKoName(a.name)
          const nameB = getPokemonKoName(b.name)
          return nameB.localeCompare(nameA, 'ko')
        }
        return a.id - b.id
      })

      setFilteredPokemon(filtered)
      
      // 만약 검색으로 필터링되어 현재 선택된 포켓몬이 목록에 없다면 디테일 선택 초기화
      if (selectedPokemon && !filtered.some((p) => p.id === selectedPokemon.id)) {
        // 선택을 굳이 초기화하지 않고 상세 정보는 유지하되, 리스트 하이라이트만 해제되도록 함
      }
    }
  }, [searchQuery, selectedTypes, filterMode, sortBy, pokemonList])

  // 로딩 오버레이 뷰
  if (loading) {
    return (
      <div className="min-h-screen bg-[#06080c] text-white flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background blur effects */}
        <div className="absolute w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[100px] pulse-glow"></div>
        <div className="absolute w-[350px] h-[350px] rounded-full bg-red-600/5 blur-[90px] pulse-glow" style={{ animationDelay: '1.5s' }}></div>

        {/* Cyber Pokéball Spinner */}
        <div className="relative mb-8">
          <div className="w-24 h-24 rounded-full border-[6px] border-slate-900 border-t-red-500 border-b-slate-100 animate-spin"></div>
          <div className="absolute inset-0 m-auto w-7 h-7 rounded-full bg-slate-950 border-[4px] border-slate-900 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
          </div>
        </div>

        <h1 className="text-3xl font-black font-digital tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-blue-400 mb-3">
          NEO POKÉDEX
        </h1>
        <p className="text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase animate-pulse">
          LNK_ESTABLISHED // DATABASE SCAN IN PROGRESS...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 pb-16 relative overflow-hidden px-4 md:px-6">
      {/* Background Decor - Floating Pokéball */}
      <svg 
        className="opacity-[0.02] text-white spin-slow absolute -top-40 -right-40 w-[450px] h-[450px] pointer-events-none" 
        viewBox="0 0 24 24" 
        fill="currentColor"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 8c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-8.93 2c.5-4.04 3.7-7.24 7.74-7.74V10c-2.44.46-4.34 2.36-4.8 4.8H3.07zM12 3.07c4.04.5 7.24 3.7 7.74 7.74H16.8c-.46-2.44-2.36-4.34-4.8-4.8V3.07zm0 17.86c-4.04-.5-7.24-3.7-7.74-7.74h2.94c.46 2.44 2.36 4.34 4.8 4.8v2.94zm0-3.93c-2.44-.46-4.34-2.36-4.8-4.8h2.94c.5 4.04 3.7 7.24 7.74 7.74v-2.94zm8.93-4.8H18c-.46 2.44-2.36 4.34-4.8 4.8v2.94c4.04-.5 7.24-3.7 7.74-7.74z"/>
      </svg>

      <div className="container mx-auto max-w-7xl pt-10">
        {/* Digital Header */}
        <header className="text-center mb-10 relative">
          <div className="inline-block relative">
            <h1 className="text-5xl font-black tracking-tighter text-white mb-2 relative z-10 select-none">
              <span className="text-red-500">N</span>EO POKÉDEX
            </h1>
            <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-red-500/0 via-red-500/80 to-blue-500/0 blur-[1px]"></div>
          </div>
          
          <p className="text-slate-400 text-sm font-medium tracking-wide mt-2">
            1세대 관동지방 151마리의 공식 생체 데이터를 시각화합니다.
          </p>

          {/* Mini digital counters */}
          <div className="flex justify-center gap-4 mt-4">
            <span className="text-[10px] font-digital font-bold text-slate-500 bg-slate-950/80 border border-slate-900 px-3 py-1 rounded-full">
              TOTAL INDEXED: <span className="text-red-400">{pokemonList.length}</span>
            </span>
            <span className="text-[10px] font-digital font-bold text-slate-500 bg-slate-950/80 border border-slate-900 px-3 py-1 rounded-full">
              FILTERED: <span className="text-blue-400">{filteredPokemon.length}</span>
            </span>
          </div>
        </header>

        {/* Global Controls */}
        <SearchBar
          onSearch={setSearchQuery}
          value={searchQuery}
          selectedTypes={selectedTypes}
          onSelectTypes={setSelectedTypes}
          filterMode={filterMode}
          onFilterModeChange={setFilterMode}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Main Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
          {/* Left: Pokemon Grid List */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <PokemonList
              pokemon={filteredPokemon}
              selectedPokemon={selectedPokemon}
              onSelectPokemon={setSelectedPokemon}
            />
          </div>

          {/* Right: Floating Sticky Detail Dashboard */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="lg:sticky lg:top-6">
              <PokemonDetail pokemon={selectedPokemon} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
