import 'styled-components/native';

declare module 'styled-components/native' {
  export interface DefaultTheme {
    mainBg: string;
    surface: string;
    primaryAccent: string;
    textMain: string;
    textMuted: string;
    success: string;
  }
}