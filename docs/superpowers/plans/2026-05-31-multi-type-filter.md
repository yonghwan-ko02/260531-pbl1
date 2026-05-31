# 다중 타입 필터 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 포켓몬 타입을 여러 개 동시에 선택하고, OR/AND 필터링 모드를 토글하여 필터링할 수 있도록 구현합니다.

**Architecture:** 
- App.jsx에서 상태를 `selectedTypes` (배열)과 `filterMode` ('or'/'and')로 관리
- SearchBar.jsx에서 다중 선택 UI와 모드 토글 버튼 제공
- 필터링 로직은 App.jsx의 useEffect에서 선택된 모드에 따라 OR/AND 분기 처리

**Tech Stack:** React, Tailwind CSS, PokéAPI

---

## Task 1: App.jsx 상태 추가 및 필터링 로직 수정

**Files:**
- Modify: `src/App.jsx:8-14` (상태 선언)
- Modify: `src/App.jsx:44-90` (필터링 useEffect)

- [ ] **Step 1: 상태 변수 변경**

기존 코드 (line 13):
```javascript
const [selectedType, setSelectedType] = useState(null)
```

변경할 코드:
```javascript
const [selectedTypes, setSelectedTypes] = useState([])
const [filterMode, setFilterMode] = useState('or')
```

`src/App.jsx` line 12-14를 다음으로 수정:
```javascript
const [selectedTypes, setSelectedTypes] = useState([])
const [selectedType, setSelectedType] = useState(null)
const [filterMode, setFilterMode] = useState('or')
```

(주: 일단 기존 `selectedType` 유지 - SearchBar가 아직 참조하고 있을 수 있음)

- [ ] **Step 2: 필터링 useEffect 수정 - 타입 필터링 로직 교체**

기존 코드 (line 58-63):
```javascript
if (selectedType) {
  filtered = filtered.filter((poke) =>
    poke.types.some((t) => t.type.name === selectedType)
  )
}
```

변경 후:
```javascript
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
```

`src/App.jsx` line 58-63을 위 코드로 교체.

- [ ] **Step 3: useEffect 의존성 배열 업데이트**

기존 (line 90):
```javascript
}, [searchQuery, selectedType, sortBy, pokemonList])
```

변경:
```javascript
}, [searchQuery, selectedTypes, filterMode, sortBy, pokemonList])
```

- [ ] **Step 4: SearchBar props 업데이트**

기존 (line 155-162):
```javascript
<SearchBar
  onSearch={setSearchQuery}
  value={searchQuery}
  selectedType={selectedType}
  onSelectType={setSelectedType}
  sortBy={sortBy}
  onSortChange={setSortBy}
/>
```

변경:
```javascript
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
```

- [ ] **Step 5: 커밋**

```bash
git add src/App.jsx
git commit -m "feat: add multi-type filter state and logic (OR/AND modes)"
```

---

## Task 2: SearchBar.jsx - 필터 모드 토글 버튼 추가

**Files:**
- Modify: `src/components/SearchBar.jsx:1-10` (props)
- Modify: `src/components/SearchBar.jsx:57-71` (필터 패널 상단에 토글 추가)

- [ ] **Step 1: Props 수정**

기존 (line 3-10):
```javascript
export default function SearchBar({
  onSearch,
  value,
  selectedType,
  onSelectType,
  sortBy,
  onSortChange
})
```

변경:
```javascript
export default function SearchBar({
  onSearch,
  value,
  selectedTypes,
  onSelectTypes,
  filterMode,
  onFilterModeChange,
  sortBy,
  onSortChange
})
```

- [ ] **Step 2: 필터 모드 토글 버튼 섹션 추가**

기존 코드 (line 57-71)는 "Type Filter Panel" 주석 부분입니다.
주석 바로 아래에 토글 섹션을 추가:

기존:
```javascript
      {/* Type Filter Panel */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-slate-400 text-xs font-semibold px-1">
          <span className="flex items-center gap-1.5">
            <i className="fas fa-tags text-blue-400"></i> 속성별 필터
          </span>
```

변경 (토글 섹션 추가):
```javascript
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
```

- [ ] **Step 3: 커밋**

```bash
git add src/components/SearchBar.jsx
git commit -m "feat: add filter mode toggle buttons (OR/AND)"
```

---

## Task 3: SearchBar.jsx - 타입 버튼 다중 선택 로직 수정

**Files:**
- Modify: `src/components/SearchBar.jsx:75-85` ("ALL" 버튼)
- Modify: `src/components/SearchBar.jsx:86-116` (타입 버튼들)

- [ ] **Step 1: "전체 포켓몬" 버튼 수정**

기존 (line 75-85):
```javascript
          <button
            onClick={() => onSelectType(null)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-1.5 ${
              selectedType === null
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-105 border border-blue-400/30'
                : 'bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <i className="fas fa-th-large text-xs"></i> 전체 포켓몬
          </button>
```

변경:
```javascript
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
```

- [ ] **Step 2: 타입 버튼 다중 선택 로직 수정**

기존 (line 86-116)의 타입 버튼 부분:
```javascript
          {typesList.map((typeKey) => {
            const typeInfo = typeTranslations[typeKey];
            const isSelected = selectedType === typeKey;

            return (
              <button
                key={typeKey}
                onClick={() => onSelectType(typeKey)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-1.5 border ${
                  isSelected
                    ? `${typeInfo.bg} ${typeInfo.text} shadow-lg scale-105 border-white/20`
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
                style={{
                  boxShadow: isSelected ? `0 4px 14px 0 ${typeInfo.glow}` : 'none'
                }}
              >
```

변경 (onClick 로직과 isSelected 로직):
```javascript
          {typesList.map((typeKey) => {
            const typeInfo = typeTranslations[typeKey];
            const isSelected = selectedTypes.includes(typeKey);

            const toggleType = () => {
              if (isSelected) {
                // 이미 선택되면 제거
                onSelectTypes(selectedTypes.filter((t) => t !== typeKey))
              } else {
                // 선택되지 않으면 추가
                onSelectTypes([...selectedTypes, typeKey])
              }
            };

            return (
              <button
                key={typeKey}
                onClick={toggleType}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap flex items-center gap-1.5 border ${
                  isSelected
                    ? `${typeInfo.bg} ${typeInfo.text} shadow-lg scale-105 border-white/20`
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
                style={{
                  boxShadow: isSelected ? `0 4px 14px 0 ${typeInfo.glow}` : 'none'
                }}
              >
```

- [ ] **Step 3: 필터 해제 버튼 문구 수정**

기종 (line 63-69):
```javascript
          {selectedType && (
            <button
              onClick={() => onSelectType(null)}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              필터 해제 <i className="fas fa-rotate-left ml-0.5"></i>
            </button>
          )}
```

변경:
```javascript
          {selectedTypes.length > 0 && (
            <button
              onClick={() => onSelectTypes([])}
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              필터 해제 <i className="fas fa-rotate-left ml-0.5"></i>
            </button>
          )}
```

- [ ] **Step 4: 커밋**

```bash
git add src/components/SearchBar.jsx
git commit -m "feat: implement multi-select type buttons with toggle logic"
```

---

## Task 4: 기존 코드 정리 및 테스트

**Files:**
- Modify: `src/App.jsx:12-14` (기존 `selectedType` 제거)

- [ ] **Step 1: App.jsx에서 기존 `selectedType` 제거**

line 13 제거:
```javascript
const [selectedType, setSelectedType] = useState(null)
```

최종 상태 선언부:
```javascript
const [pokemonList, setPokemonList] = useState([])
const [filteredPokemon, setFilteredPokemon] = useState([])
const [selectedPokemon, setSelectedPokemon] = useState(null)
const [loading, setLoading] = useState(true)
const [searchQuery, setSearchQuery] = useState('')
const [selectedTypes, setSelectedTypes] = useState([])
const [filterMode, setFilterMode] = useState('or')
const [sortBy, setSortBy] = useState('id-asc')
```

- [ ] **Step 2: App.jsx에서 기존 `selectedType` 업데이트 로직 제거**

line 85-88 찾기:
```javascript
if (selectedPokemon && !filtered.some((p) => p.id === selectedPokemon.id)) {
  // 선택을 굳이 초기화하지 않고 상세 정보는 유지하되, 리스트 하이라이트만 해제되도록 함
}
```

이 부분은 그대로 둡니다 (주석만 있음).

- [ ] **Step 3: 커밋**

```bash
git add src/App.jsx
git commit -m "refactor: remove deprecated selectedType state"
```

---

## Task 5: 개발 서버에서 테스트

**Files:**
- Test in browser: `http://localhost:3000`

- [ ] **Step 1: 개발 서버 시작**

```bash
npm run dev
```

Expected: 
```
  VITE v8.x.x  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

- [ ] **Step 2: OR 필터 테스트**

1. "불꽃" 타입 선택 → 불꽃 포켓몬만 표시 확인
2. "풀" 타입도 추가 선택 → 토글 버튼 "🔗 OR 필터" 활성화 확인
3. 결과: 불꽃 포켓몬 + 풀 포켓몬 모두 표시되는지 확인 (더 많은 포켓몬)

- [ ] **Step 3: AND 필터 테스트**

1. "🔗 OR 필터" 버튼 클릭 → "⛓️ AND 필터" 로 전환
2. 동일한 조건 (불꽃 + 풀)에서:
3. 결과: 불꽃/풀 복합 타입 포켓몬만 표시 (더 적은 포켓몬)

예상: 불꽃/풀 타입 포켓몬은 몇 개 없음 (예: 파이리는 불꽃 단독 타입이므로 제외)

- [ ] **Step 4: 초기화 테스트**

1. 타입 여러 개 선택 상태에서
2. "전체 포켓몬" 버튼 클릭
3. 결과: 모든 필터 제거, 151개 모두 표시, 토글 버튼 사라짐

- [ ] **Step 5: 검색과 함께 테스트**

1. 검색어 입력 (예: "피")
2. 동시에 타입 필터 선택 (예: "풀")
3. 결과: "피"가 이름에 포함되고 "풀" 타입인 포켓몬만 표시
   (예: 피츄, 피지, 피향)

- [ ] **Step 6: 모바일 반응형 확인**

1. 브라우저 개발자 도구 (F12) 열기
2. 디바이스 에뮬레이션 → 모바일 크기 (375px)
3. 토글 버튼과 타입 버튼들이 제대로 표시되고 동작하는지 확인

- [ ] **Step 7: 커밋**

모든 테스트 통과 후:

```bash
git add -A
git commit -m "feat: complete multi-type filter with OR/AND toggle

- Add selectedTypes array state management
- Implement OR/AND filtering logic
- Add filter mode toggle buttons
- Enable multi-select for type buttons
- Test all scenarios (OR, AND, clear, mobile)"
```

---

## 스펙 커버리지 확인

✅ **다중 타입 필터** - Task 1, 3
✅ **OR/AND 로직** - Task 1 (필터링), Task 2 (토글)
✅ **토글 버튼** - Task 2
✅ **UI 변경** - Task 2, 3
✅ **테스트** - Task 5

