import { typeTranslations } from '../utils/pokemonData'

export default function SearchBar({
  onSearch,
  value,
  selectedTypes,
  onSelectTypes,
  filterMode,
  onFilterModeChange,
  sortBy,
  onSortChange
}) {
  const typesList = Object.keys(typeTranslations);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 mb-8">
      {/* Search Input and Sort Row */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search Input Box */}
        <div className="relative w-full md:max-w-xl">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            <i className="fas fa-search text-lg"></i>
          </span>
          <input
            type="text"
            placeholder="포켓몬 이름으로 검색하세요..."
            value={value}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-11 pr-10 py-3.5 bg-slate-900/60 backdrop-blur-md border border-slate-700/50 text-white rounded-2xl shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder-slate-500 text-base"
          />
          {value && (
            <button
              onClick={() => onSearch('')}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-white transition-colors"
            >
              <i className="fas fa-times-circle text-lg"></i>
            </button>
          )}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <label className="text-slate-400 text-sm font-medium whitespace-nowrap flex items-center gap-1.5">
            <i className="fas fa-sort-amount-down-alt"></i> 정렬 기준:
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-4 py-2.5 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 text-white rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all cursor-pointer text-sm font-semibold"
          >
            <option value="id-asc">도감 번호순 ↑</option>
            <option value="id-desc">도감 번호순 ↓</option>
            <option value="name-asc">이름 가나다순 ↑</option>
            <option value="name-desc">이름 가나다순 ↓</option>
          </select>
        </div>
      </div>

      {/* Filter Mode Toggle */}
      {selectedTypes.length > 0 && (
        <div className="flex gap-2 items-center">
          <span className="text-slate-400 text-xs font-semibold">필터 모드:</span>
          <button
            onClick={() => onFilterModeChange('or')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterMode === 'or'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            🔗 OR 필터
          </button>
          <button
            onClick={() => onFilterModeChange('and')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterMode === 'and'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            ⛓️ AND 필터
          </button>
        </div>
      )}

      {/* Type Filter Panel */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-slate-400 text-xs font-semibold px-1">
          <span className="flex items-center gap-1.5">
            <i className="fas fa-tags text-blue-400"></i> 속성별 필터
          </span>
          {selectedTypes.length > 0 && (
            <button
              onClick={() => onSelectTypes([])}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              필터 해제 <i className="fas fa-rotate-left ml-0.5"></i>
            </button>
          )}
        </div>
        
        {/* Horizontal scrollable types bar */}
        <div className="flex overflow-x-auto gap-2 pb-2 pt-1 -mx-2 px-2 scrollbar-none mask-image">
          {/* ALL (전체) Button */}
          <button
            onClick={() => onSelectTypes([])}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-1.5 ${
              selectedTypes.length === 0
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-105 border border-blue-400/30'
                : 'bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <i className="fas fa-th-large text-xs"></i> 전체 포켓몬
          </button>

          {/* Types List */}
          {typesList.map((typeKey) => {
            const typeInfo = typeTranslations[typeKey];
            const isSelected = selectedTypes.includes(typeKey);

            return (
              <button
                key={typeKey}
                onClick={() => {
                  if (isSelected) {
                    onSelectTypes(selectedTypes.filter(t => t !== typeKey));
                  } else {
                    onSelectTypes([...selectedTypes, typeKey]);
                  }
                }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-1.5 border ${
                  isSelected
                    ? `${typeInfo.bg} ${typeInfo.text} shadow-lg scale-105 border-white/20`
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
                style={{
                  boxShadow: isSelected ? `0 4px 14px 0 ${typeInfo.glow}` : 'none'
                }}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full inline-block ${
                    isSelected ? 'bg-white' : ''
                  }`}
                  style={{
                    backgroundColor: isSelected ? undefined : typeInfo.color
                  }}
                ></span>
                {typeInfo.ko}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  )
}
