import React from 'react'
import { TamaguiProvider } from 'tamagui'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import config from '../tamagui.config'
import MainNavigator from './navigation/MainNavigator'

export default function App() {
  return (
    <SafeAreaProvider>
      <TamaguiProvider config={config} defaultTheme="light">
        <MainNavigator />
      </TamaguiProvider>
    </SafeAreaProvider>
  )
}

