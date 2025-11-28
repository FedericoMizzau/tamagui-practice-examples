import React, { useState } from 'react'
import { YStack, XStack, Button, Text, ScrollView, Separator } from 'tamagui'
import { useThemeName, setThemeName } from 'tamagui'
import ComponentesBasicos from '../screens/ComponentesBasicos'
import TemasYEstilos from '../screens/TemasYEstilos'
import VariantesYProps from '../screens/VariantesYProps'
import Animaciones from '../screens/Animaciones'
import ResponsiveDesign from '../screens/ResponsiveDesign'
import OptimizacionRendimiento from '../screens/OptimizacionRendimiento'

type Screen = 
  | 'home'
  | 'componentes'
  | 'temas'
  | 'variantes'
  | 'animaciones'
  | 'responsive'
  | 'optimizacion'

export default function MainNavigator() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home')
  const themeName = useThemeName()
  const isDark = themeName === 'dark'

  const screens: { id: Screen; label: string; icon: string }[] = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'componentes', label: 'Componentes', icon: '🧩' },
    { id: 'temas', label: 'Temas', icon: '🎨' },
    { id: 'variantes', label: 'Variantes', icon: '🔀' },
    { id: 'animaciones', label: 'Animaciones', icon: '✨' },
    { id: 'responsive', label: 'Responsive', icon: '📱' },
    { id: 'optimizacion', label: 'Rendimiento', icon: '⚡' },
  ]

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen screens={screens} onNavigate={setCurrentScreen} />
      case 'componentes':
        return <ComponentesBasicos />
      case 'temas':
        return <TemasYEstilos />
      case 'variantes':
        return <VariantesYProps />
      case 'animaciones':
        return <Animaciones />
      case 'responsive':
        return <ResponsiveDesign />
      case 'optimizacion':
        return <OptimizacionRendimiento />
      default:
        return <HomeScreen screens={screens} onNavigate={setCurrentScreen} />
    }
  }

  return (
    <YStack flex={1} bg="$background">
      {/* Header */}
      <XStack
        bg="$background"
        borderBottomWidth={1}
        borderBottomColor="$borderColor"
        p="$3"
        jc="space-between"
        ai="center"
      >
        <Text fontSize="$6" fontWeight="bold" color="$color">
          Tamagui Examples
        </Text>
        <Button
          size="$3"
          variant="outlined"
          onPress={() => setThemeName(isDark ? 'light' : 'dark')}
        >
          {isDark ? '☀️' : '🌙'}
        </Button>
      </XStack>

      {/* Navigation */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <XStack gap="$2" p="$3" ai="center">
          {screens.map(screen => (
            <Button
              key={screen.id}
              size="$3"
              variant={currentScreen === screen.id ? 'outlined' : 'ghost'}
              onPress={() => setCurrentScreen(screen.id)}
            >
              <XStack gap="$2" ai="center">
                <Text>{screen.icon}</Text>
                <Text>{screen.label}</Text>
              </XStack>
            </Button>
          ))}
        </XStack>
      </XStack>

      <Separator />

      {/* Content */}
      <ScrollView flex={1}>
        {renderScreen()}
      </ScrollView>
    </YStack>
  )
}

function HomeScreen({
  screens,
  onNavigate,
}: {
  screens: { id: Screen; label: string; icon: string }[]
  onNavigate: (screen: Screen) => void
}) {
  return (
    <YStack flex={1} p="$4" gap="$4">
      <YStack gap="$2">
        <Text fontSize="$10" fontWeight="bold" color="$color">
          Bienvenido a Tamagui
        </Text>
        <Text fontSize="$5" color="$color" opacity={0.7}>
          Explora las características principales del framework
        </Text>
      </YStack>

      <YStack gap="$3" mt="$4">
        {screens
          .filter(s => s.id !== 'home')
          .map(screen => (
            <Button
              key={screen.id}
              size="$4"
              variant="outlined"
              onPress={() => onNavigate(screen.id)}
            >
              <XStack gap="$3" ai="center" jc="flex-start" flex={1}>
                <Text fontSize="$6">{screen.icon}</Text>
                <YStack flex={1} ai="flex-start">
                  <Text fontSize="$5" fontWeight="600">
                    {screen.label}
                  </Text>
                </YStack>
              </XStack>
            </Button>
          ))}
      </YStack>

      <YStack mt="$6" p="$4" bg="$blue2" borderRadius="$4" gap="$2">
        <Text fontSize="$5" fontWeight="600" color="$blue11">
          💡 Tip
        </Text>
        <Text fontSize="$4" color="$blue11" opacity={0.8}>
          Navega entre las diferentes secciones para ver ejemplos prácticos
          de cada característica de Tamagui. Cada pantalla incluye código
          comentado que puedes revisar.
        </Text>
      </YStack>
    </YStack>
  )
}

