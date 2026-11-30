export type ThemeMode = 'light' | 'dark';

export type PaperFlowTheme = {
  mode: ThemeMode;
  colors: {
    background: string;
    surface: string;
    surfaceMuted: string;
    text: string;
    textMuted: string;
    primary: string;
    primarySoft: string;
    accent: string;
    border: string;
    success: string;
    tabBar: string;
  };
};

export const themes: Record<ThemeMode, PaperFlowTheme> = {
  light: {
    mode: 'light',
    colors: {
      background: '#F7F8FA', surface: '#FFFFFF', surfaceMuted: '#EFF2F6',
      text: '#17212B', textMuted: '#6C7885', primary: '#246BFD',
      primarySoft: '#E8F0FF', accent: '#DDF4EC', border: '#E4E8ED',
      success: '#17875D', tabBar: '#FFFFFF',
    },
  },
  dark: {
    mode: 'dark',
    colors: {
      background: '#10151B', surface: '#19212A', surfaceMuted: '#232D38',
      text: '#F1F4F7', textMuted: '#A0ACB8', primary: '#76A3FF',
      primarySoft: '#24344F', accent: '#243C35', border: '#2B3641',
      success: '#75D3AE', tabBar: '#19212A',
    },
  },
};
