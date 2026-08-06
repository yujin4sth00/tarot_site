// TODO: 5단계(기능 구현)에서 백엔드 카드 API 연동으로 교체 예정.
// 지금은 프론트 구조/흐름 검증용 임시 데이터입니다.
export const mockCards = [
  {
    id: 1,
    nameKo: '바보',
    nameEn: 'The Fool',
    arcana: 'MAJOR',
    keywords: {
      upright: ['새로운 시작', '순수함'],
      reversed: ['무모함', '경솔함'],
    },
  },
  {
    id: 2,
    nameKo: '마법사',
    nameEn: 'The Magician',
    arcana: 'MAJOR',
    keywords: {
      upright: ['창조력', '의지력'],
      reversed: ['능력 낭비', '자신감 부족'],
    },
  },
  {
    id: 3,
    nameKo: '여사제',
    nameEn: 'The High Priestess',
    arcana: 'MAJOR',
    keywords: {
      upright: ['직관', '신비'],
      reversed: ['비밀', '판단력 흐림'],
    },
  },
  {
    id: 4,
    nameKo: '여황제',
    nameEn: 'The Empress',
    arcana: 'MAJOR',
    keywords: {
      upright: ['풍요', '모성애'],
      reversed: ['의존', '과잉보호'],
    },
  },
  {
    id: 5,
    nameKo: '황제',
    nameEn: 'The Emperor',
    arcana: 'MAJOR',
    keywords: {
      upright: ['권위', '안정'],
      reversed: ['독선', '경직됨'],
    },
  },
  {
    id: 6,
    nameKo: '연인',
    nameEn: 'The Lovers',
    arcana: 'MAJOR',
    keywords: {
      upright: ['사랑', '조화'],
      reversed: ['갈등', '잘못된 선택'],
    },
  },
  {
    id: 7,
    nameKo: '완드 에이스',
    nameEn: 'Ace of Wands',
    arcana: 'MINOR',
    keywords: {
      upright: ['새로운 열정', '영감'],
      reversed: ['동기 부족', '지연'],
    },
  },
  {
    id: 8,
    nameKo: '컵 2',
    nameEn: 'Two of Cups',
    arcana: 'MINOR',
    keywords: {
      upright: ['유대', '파트너십'],
      reversed: ['불균형', '이별'],
    },
  },
  {
    id: 9,
    nameKo: '소드 3',
    nameEn: 'Three of Swords',
    arcana: 'MINOR',
    keywords: {
      upright: ['상심', '슬픔'],
      reversed: ['치유', '용서'],
    },
  },
  {
    id: 10,
    nameKo: '펜타클 킹',
    nameEn: 'King of Pentacles',
    arcana: 'MINOR',
    keywords: {
      upright: ['풍요', '안정적 리더십'],
      reversed: ['물질주의', '완고함'],
    },
  },
]
