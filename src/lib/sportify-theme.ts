/**
 * Sportify Design System Theme
 * Baseado no design system: https://www.figma.com/design/bLGTqPfpqjQ3UW3egFFHN7/Sportify
 */

export const sportifyColors = {
  // Cores Principais
  black: 'rgb(21, 0, 0)',
  pinkMaybe: 'rgb(255, 80, 80)',
  smoke: 'rgb(250, 250, 250)',

  // Escala de Cinzas
  grays: {
    100: 'rgb(50, 45, 45)',    // Mais escuro
    80: 'rgb(91, 87, 87)',
    60: 'rgb(132, 129, 129)',
    40: 'rgb(173, 171, 171)',
    20: 'rgb(214, 213, 213)',
    10: 'rgb(255, 255, 255)',  // Branco
  },

  // Cores de Ação
  action: {
    pressed: 'rgb(47, 0, 0)',
    pressedSecondary: 'rgb(204, 64, 64)',
  },
} as const;

export const sportifyTypography = {
  // Manrope
  manrope: {
    regular: {
      10: { fontSize: '10px', fontWeight: 400, fontFamily: 'Manrope' },
      12: { fontSize: '12px', fontWeight: 400, fontFamily: 'Manrope' },
      14: { fontSize: '14px', fontWeight: 400, fontFamily: 'Manrope' },
      16: { fontSize: '16px', fontWeight: 400, fontFamily: 'Manrope' },
      20: { fontSize: '20px', fontWeight: 400, fontFamily: 'Manrope' },
      24: { fontSize: '24px', fontWeight: 400, fontFamily: 'Manrope' },
      32: { fontSize: '32px', fontWeight: 400, fontFamily: 'Manrope' },
      36: { fontSize: '36px', fontWeight: 400, fontFamily: 'Manrope' },
      40: { fontSize: '40px', fontWeight: 400, fontFamily: 'Manrope' },
    },
    medium: {
      10: { fontSize: '10px', fontWeight: 500, fontFamily: 'Manrope' },
      12: { fontSize: '12px', fontWeight: 500, fontFamily: 'Manrope' },
      14: { fontSize: '14px', fontWeight: 500, fontFamily: 'Manrope' },
      16: { fontSize: '16px', fontWeight: 500, fontFamily: 'Manrope' },
      20: { fontSize: '20px', fontWeight: 500, fontFamily: 'Manrope' },
      24: { fontSize: '24px', fontWeight: 500, fontFamily: 'Manrope' },
      32: { fontSize: '32px', fontWeight: 500, fontFamily: 'Manrope' },
      36: { fontSize: '36px', fontWeight: 500, fontFamily: 'Manrope' },
      40: { fontSize: '40px', fontWeight: 500, fontFamily: 'Manrope' },
    },
    semibold: {
      10: { fontSize: '10px', fontWeight: 600, fontFamily: 'Manrope' },
      12: { fontSize: '12px', fontWeight: 600, fontFamily: 'Manrope' },
      14: { fontSize: '14px', fontWeight: 600, fontFamily: 'Manrope' },
      16: { fontSize: '16px', fontWeight: 600, fontFamily: 'Manrope' },
      20: { fontSize: '20px', fontWeight: 600, fontFamily: 'Manrope' },
      24: { fontSize: '24px', fontWeight: 600, fontFamily: 'Manrope' },
      32: { fontSize: '32px', fontWeight: 600, fontFamily: 'Manrope' },
      36: { fontSize: '36px', fontWeight: 600, fontFamily: 'Manrope' },
      40: { fontSize: '40px', fontWeight: 600, fontFamily: 'Manrope' },
    },
  },
  // Bebas Neue
  bebasNeue: {
    14: { fontSize: '14px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    16: { fontSize: '16px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    18: { fontSize: '18px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    20: { fontSize: '20px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    24: { fontSize: '24px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    28: { fontSize: '28px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    30: { fontSize: '30px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    38: { fontSize: '38px', fontWeight: 700, fontFamily: 'Bebas Neue' },
    48: { fontSize: '48px', fontWeight: 700, fontFamily: 'Bebas Neue' },
  },
} as const;

export const sportifySpacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '40px',
  '4xl': '48px',
} as const;

export const sportifyRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  full: '9999px',
} as const;

