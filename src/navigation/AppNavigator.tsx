import React from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from './types';
import type { PaperFlowTheme } from '../theme/themes';
import { HomeScreen } from '../screens/HomeScreen';
import { ToolsScreen } from '../screens/ToolsScreen';
import { FilesScreen } from '../screens/FilesScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { IconMark } from '../components/IconMark';
import { usePaperFlowStore } from '../state/usePaperFlowStore';
import { themes } from '../theme/themes';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator<RootTabParamList>();
const tabIconRenderers: Record<keyof RootTabParamList, (props: { focused: boolean; color: string }) => React.JSX.Element> = {
  Home: ({ color }) => <IconMark name="home" theme={themes[usePaperFlowStore.getState().themeMode]} size={19} color={color} />,
  Tools: ({ color }) => <IconMark name="tools" theme={themes[usePaperFlowStore.getState().themeMode]} size={19} color={color} />,
  Files: ({ color }) => <IconMark name="folder" theme={themes[usePaperFlowStore.getState().themeMode]} size={19} color={color} />,
  Settings: ({ color }) => <IconMark name="settings" theme={themes[usePaperFlowStore.getState().themeMode]} size={19} color={color} />,
};

function HomeTabScreen(props: BottomTabScreenProps<RootTabParamList, 'Home'>) {
  const theme = themes[usePaperFlowStore(state => state.themeMode)];
  return <HomeScreen {...props} theme={theme} />;
}
function ToolsTabScreen() {
  const theme = themes[usePaperFlowStore(state => state.themeMode)];
  return <ToolsScreen theme={theme} />;
}
function FilesTabScreen() {
  const theme = themes[usePaperFlowStore(state => state.themeMode)];
  return <FilesScreen theme={theme} />;
}
function SettingsTabScreen() {
  const theme = themes[usePaperFlowStore(state => state.themeMode)];
  return <SettingsScreen theme={theme} />;
}

export function AppNavigator({ theme }: { theme: PaperFlowTheme }) {
  const baseTheme = theme.mode === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <NavigationContainer theme={{ ...baseTheme, colors: { ...baseTheme.colors, background: theme.colors.background, card: theme.colors.tabBar, text: theme.colors.text, border: theme.colors.border, primary: theme.colors.primary } }}>
      <Tab.Navigator screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: { backgroundColor: theme.colors.tabBar, borderTopColor: theme.colors.border, height: 64, paddingTop: 5, paddingBottom: 7 },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
        tabBarIcon: tabIconRenderers[route.name],
      })}>
        <Tab.Screen name="Home" component={HomeTabScreen} />
        <Tab.Screen name="Tools" component={ToolsTabScreen} />
        <Tab.Screen name="Files" component={FilesTabScreen} />
        <Tab.Screen name="Settings" component={SettingsTabScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
