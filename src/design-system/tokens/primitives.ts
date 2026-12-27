/** Primitive color ramps. Raw values live here and nowhere else. */
export const ramps = {
  primary: {
    50: '#EFF3FF', 100: '#DEE6FF', 200: '#C0CEFF', 300: '#98ADFF', 400: '#6D86FA', 500: '#4A63EE',
    600: '#3448D8', 700: '#2A39B0', 800: '#26338C', 900: '#232F6E', 950: '#161D45',
  },
  secondary: {
    50: '#EDFAF8', 100: '#D1F2ED', 200: '#A5E3DB', 300: '#6ECDC3', 400: '#3CB1A7', 500: '#0B988C',
    600: '#157872', 700: '#15605C', 800: '#154D4A', 900: '#15403E', 950: '#062624',
  },
  neutral: {
    0: '#FFFFFF', 50: '#F7F8F9', 100: '#EFF0F3', 200: '#E2E4E9', 300: '#CDD0D8', 400: '#A0A5B1', 500: '#6B7180',
    600: '#565C69', 700: '#414651', 800: '#2D313B', 850: '#23262E', 900: '#1A1D23', 950: '#111318', 1000: '#0A0B0E',
  },
  success: {
    50: '#EDFBF2', 100: '#D2F4DF', 200: '#A8E8C2', 300: '#70D59D', 400: '#3BBB77', 500: '#1B9E5C',
    600: '#107F49', 700: '#0F653C', 800: '#105032', 900: '#0F422B', 950: '#042517',
  },
  warning: {
    50: '#FFF9EB', 100: '#FEEFC7', 200: '#FDDD8A', 300: '#FBC54D', 400: '#F8AE24', 500: '#E88F0C',
    600: '#C06A07', 700: '#984C0A', 800: '#7C3D0F', 900: '#673310', 950: '#3B1904',
  },
  danger: {
    50: '#FFF1F1', 100: '#FFE0E0', 200: '#FFC7C7', 300: '#FFA0A1', 400: '#FB6C6E', 500: '#EF4245',
    600: '#D2272B', 700: '#AE1D21', 800: '#901C1F', 900: '#781E20', 950: '#410A0C',
  },
  information: {
    50: '#EFF8FF', 100: '#DBEFFE', 200: '#BEE2FD', 300: '#90CFFB', 400: '#5BB3F6', 500: '#3494EC',
    600: '#1E76D4', 700: '#195FAD', 800: '#1A508E', 900: '#1B4476', 950: '#132B4C',
  },
} as const;

export type RampName = keyof typeof ramps;
export type PrimitiveColorName = {
  [R in RampName]: `color.${R}.${Extract<keyof (typeof ramps)[R], number>}`;
}[RampName];
