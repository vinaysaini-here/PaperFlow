import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { usePaperFlowStore } from './src/state/usePaperFlowStore';
import { themes } from './src/theme/themes';

function AppContent() {
  const mode = usePaperFlowStore(state => state.themeMode);
  const theme = themes[mode];
  return (
    <>
      <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} />
      <AppNavigator theme={theme} />
    </>
  );
}

export default function App() {
  return <SafeAreaProvider><AppContent /></SafeAreaProvider>;
}
