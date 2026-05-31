# 다중 타입 필터 설계 문서

**작성일**: 2026-05-31  
**기능**: 다중 타입 필터 + OR/AND 로직 전환  
**범위**: 포켓몬 도감 필터 시스템 확장

---

## 개요

현재는 포켓몬 타입을 1개만 선택할 수 있습니다. 이를 확장하여:
- **다중 타입 선택** (여러 타입을 동시에 선택)
- **OR/AND 필터링 모드** (선택한 타입 중 하나 vs 모두 포함)
- **토글 버튼** (필터 모드 전환)

---

## 상태 관리 변경

### App.jsx

**기존:**
```javascript
const [selectedType, setSelectedType] = useState(null)
```

**변경:**
```javascript
const [selectedTypes, setSelectedTypes] = useState([])      // 배열로 변경
const [filterMode, setFilterMode] = useState('or')          // 'or' | 'and'
```

---

## 필터링 로직

### 타입 필터링 (App.jsx의 useEffect)

**OR 모드** (선택한 타입 중 하나라도 가진 포켓몬)
```javascript
if (selectedTypes.length > 0) {
  filtered = filtered.filter((poke) =>
    poke.types.some((t) => selectedTypes.includes(t.type.name))
  )
}
```

**AND 모드** (선택한 모든 타입을 가진 포켓몬)
```javascript
if (selectedTypes.length > 0) {
  filtered = filtered.filter((poke) =>
    selectedTypes.every((type) =>
      poke.types.some((t) => t.type.name === type)
    )
  )
}
```

---

## UI 변경

### SearchBar.jsx

**1. 필터 모드 토글 섹션 (new)**
- 위치: 타입 필터 패널 상단
- 버튼: "🔗 OR 필터" / "⛓️ AND 필터" (토글)
- 현재 활성 모드 색상으로 강조
- 클릭 시 `onFilterModeChange` 호출

**2. 타입 버튼 (수정)**
- 동작: 클릭 → 배열에서 추가/제거 (토글)
- 선택 여부: `selectedTypes.includes(typeKey)`로 판단
- "전체 포켓몬" 버튼: 눌리면 `selectedTypes = []` 및 모드 초기화

**Props 변경:**
```javascript
// 기존
selectedType={selectedType}
onSelectType={setSelectedType}

// 변경
selectedTypes={selectedTypes}
onSelectTypes={setSelectedTypes}
filterMode={filterMode}
onFilterModeChange={setFilterMode}
```

---

## 구현 단계

1. **상태 추가** (App.jsx)
   - `selectedTypes` 배열 추가
   - `filterMode` 상태 추가

2. **필터링 로직 수정** (App.jsx의 useEffect)
   - OR/AND 모드 분기 로직 추가
   - 의존성 배열 업데이트

3. **SearchBar UI 수정** (SearchBar.jsx)
   - 필터 모드 토글 버튼 추가
   - 타입 버튼 선택 로직 수정 (단일 → 다중)
   - Props 이름 변경

4. **PokemonList props 업데이트**
   - `selectedPokemon`은 유지 (변경 없음)

---

## 테스트 시나리오

1. **OR 모드 테스트**
   - 불꽃 + 풀 선택 → 불꽃 포켓몬 + 풀 포켓몬 모두 표시
   - 결과: 더 많은 포켓몬 표시

2. **AND 모드 테스트**
   - 불꽃 + 풀 선택 → 불꽃/풀 복합 타입만 표시 (예: 파이리 등 제외, 해맞이/몬순 등만)
   - 결과: 더 적은 포켓몬 표시

3. **전환 테스트**
   - OR → AND 전환 시 결과 변경 확인
   - AND → OR 전환 시 결과 변경 확인

4. **초기화 테스트**
   - "전체 포켓몬" 버튼 클릭 → 모든 필터 해제
   - 결과: 151개 모두 표시

---

## 주요 고려사항

- **정렬**: 기존 정렬 로직 유지 (도감번호, 이름)
- **검색**: 기존 이름 검색과 타입 필터 모두 동시 작동
- **모바일**: 기존 반응형 디자인 유지
- **초기값**: `selectedTypes = []`, `filterMode = 'or'`

