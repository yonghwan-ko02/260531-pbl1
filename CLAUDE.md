# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요
포켓몬 도감 사이트 - React + Vite + Tailwind CSS를 사용한 포켓몬 정보 조회 웹 애플리케이션

### 주요 기능
- 원본 150개 포켓몬 목록 표시
- 포켓몬 이름으로 검색
- 포켓몬 클릭하면 상세 정보 표시 (타입, 능력, 스탯, 키, 무게 등)
- PokéAPI를 통한 실시간 데이터 조회

## 개발 명령어

```bash
npm install          # 의존성 설치
npm run dev          # 개발 서버 실행 (http://localhost:3000)
npm run build        # 프로덕션 빌드
npm run preview      # 빌드 결과 미리보기
```

## 프로젝트 구조

```
src/
├── App.jsx                    # 메인 컴포넌트 - 전체 레이아웃, 상태 관리
├── main.jsx                   # 진입점
└── components/
    ├── SearchBar.jsx          # 포켓몬 검색 입력창
    ├── PokemonList.jsx        # 포켓몬 목록 그리드
    ├── PokemonCard.jsx        # 포켓몬 카드 (목록 아이템)
    └── PokemonDetail.jsx      # 선택된 포켓몬의 상세 정보 패널
```

## 아키텍처 메모

### 상태 관리 (App.jsx)
- `pokemonList`: 전체 포켓몬 목록
- `filteredPokemon`: 검색 필터가 적용된 목록
- `selectedPokemon`: 현재 선택된 포켓몬 (PokemonDetail로 전달)
- `searchQuery`: 검색어

### 데이터 흐름
1. App이 PokéAPI에서 처음 150개 포켓몬 목록 로드
2. PokemonList에 필터링된 목록 표시
3. PokemonCard 클릭 시 selectedPokemon 업데이트
4. PokemonDetail이 해당 포켓몬의 URL에서 상세 정보 API 호출

### API 연동
- 포켓몬 목록: `https://pokeapi.co/api/v2/pokemon?limit=150`
- 포켓몬 상세: 각 포켓몬의 `url` 필드 사용
- 포켓몬 이미지: GitHub의 공식 아트워크 스프라이트 사용

### 스타일
Tailwind CSS의 CDN 링크를 index.html에 포함
- 색상: Pokemon 게임 타입별 공식 색상 코드 사용 (getTypeColor 함수)
- 반응형: 모바일 2열, 태블릿 3열, 데스크톱 3열

## 주요 개발 포인트

- **검색**: PokemonList에 전달되기 전에 App에서 필터링
- **이미지 오류**: onError 핸더러로 플레이스홀더 표시
- **로딩 상태**: 초기 로드와 상세 정보 로드 시 로딩 표시
- **포켓몬 ID**: API URL에서 파싱 (예: `/pokemon/25/` → 25번 피카츄)

## 확장 가능성
- 즐겨찾기 기능 (localStorage)
- 버전/세대별 필터링
- 능력 검색
- 다크 모드
- PWA 변환
