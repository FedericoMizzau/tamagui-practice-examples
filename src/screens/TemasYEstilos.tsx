import React from 'react'
import { YStack, XStack, Text, Button, Card, View } from 'tamagui'
import { useThemeName, setThemeName } from 'tamagui'

export default function TemasYEstilos() {
  const themeName = useThemeName()
  const isDark = themeName === 'dark'

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text fontSize="$8" fontWeight="bold" color="$color" mb="$2">
        Temas y Estilos
      </Text>

      {/* Toggle de Tema */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <XStack jc="space-between" ai="center">
            <YStack flex={1}>
              <Text fontSize="$6" fontWeight="600" color="$color">
                Cambio de Tema
              </Text>
              <Text fontSize="$4" color="$color" opacity={0.7} mt="$1">
                Tema actual: {themeName}
              </Text>
            </YStack>
            <Button
              size="$4"
              onPress={() => setThemeName(isDark ? 'light' : 'dark')}
            >
              {isDark ? '☀️ Claro' : '🌙 Oscuro'}
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Tokens de Color */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Tokens de Color
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Escala de colores con 12 niveles de intensidad
          </Text>
          <YStack gap="$2">
            <Text fontSize="$4" color="$color" opacity={0.7}>
              Escala de Azules
            </Text>
            <XStack gap="$2" flexWrap="wrap">
              {[1, 3, 5, 7, 9, 11].map(level => (
                <YStack
                  key={level}
                  bg={`$blue${level}`}
                  p="$3"
                  br="$3"
                  ai="center"
                  minWidth={60}
                >
                  <Text
                    color={level <= 6 ? '$blue11' : '$blue1'}
                    fontSize="$2"
                    fontWeight="600"
                  >
                    {level}
                  </Text>
                </YStack>
              ))}
            </XStack>
          </YStack>
        </YStack>
      </Card>

      {/* Colores Personalizados del Tema */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Colores del Tema
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Valores que cambian automáticamente con el tema
          </Text>
          <YStack gap="$2">
            <View bg="$background" p="$3" br="$3" borderWidth={1} borderColor="$borderColor">
              <Text color="$color">background y color</Text>
            </View>
            <View bg="$backgroundHover" p="$3" br="$3">
              <Text color="$color">backgroundHover</Text>
            </View>
            <View bg="$backgroundPress" p="$3" br="$3">
              <Text color="$color">backgroundPress</Text>
            </View>
          </YStack>
        </YStack>
      </Card>

      {/* Tokens de Espaciado */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Tokens de Espaciado
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Sistema de espaciado consistente
          </Text>
          <YStack gap="$2">
            {[1, 2, 3, 4, 5, 6].map(size => (
              <View
                key={size}
                bg="$blue5"
                p={`$${size}`}
                br="$2"
              >
                <Text color="$blue11" fontSize="$3">
                  Padding: ${size} (p={`$${size}`})
                </Text>
              </View>
            ))}
          </YStack>
        </YStack>
      </Card>

      {/* Shorthands */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Shorthands (Atajos)
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Propiedades abreviadas para código más limpio
          </Text>
          <YStack gap="$2">
            <View bg="$green5" p="$4" m="$2" br="$4">
              <Text color="$green11">
                bg (backgroundColor), p (padding), m (margin), br (borderRadius)
              </Text>
            </View>
            <View bg="$purple5" px="$4" py="$2" mx="$3" my="$1">
              <Text color="$purple11">
                px (paddingHorizontal), py (paddingVertical), mx, my
              </Text>
            </View>
            <View bg="$yellow5" w={200} h={60} ai="center" jc="center">
              <Text color="$yellow11">
                w (width), h (height), ai (alignItems), jc (justifyContent)
              </Text>
            </View>
          </YStack>
        </YStack>
      </Card>

      {/* Estados de Interacción */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Estados de Interacción
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Estados automáticos para hover, press y focus
          </Text>
          <XStack gap="$3" flexWrap="wrap">
            <Button
              bg="$blue5"
              hoverStyle={{ bg: '$blue6', scale: 1.05 }}
              pressStyle={{ bg: '$blue7', scale: 0.95 }}
            >
              Hover & Press
            </Button>
            <Button
              bg="$green5"
              focusStyle={{ bg: '$green6', borderWidth: 2, borderColor: '$green9' }}
            >
              Focus
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Ejemplo Completo */}
      <Card elevate size="$4" p="$4" bg="$background">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Ejemplo Completo
          </Text>
          <View
            bg="$background"
            borderWidth={1}
            borderColor="$borderColor"
            p="$4"
            br="$4"
            gap="$3"
          >
            <Text fontSize="$5" fontWeight="600" color="$color">
              Tarjeta Temática
            </Text>
            <Text fontSize="$4" color="$color" opacity={0.7}>
              Este componente usa tokens del tema y se adapta automáticamente
              cuando cambias entre modo claro y oscuro.
            </Text>
            <XStack gap="$2" mt="$2">
              <View bg="$blue5" p="$2" br="$2">
                <Text color="$blue11" fontSize="$3">Azul</Text>
              </View>
              <View bg="$red5" p="$2" br="$2">
                <Text color="$red11" fontSize="$3">Rojo</Text>
              </View>
              <View bg="$green5" p="$2" br="$2">
                <Text color="$green11" fontSize="$3">Verde</Text>
              </View>
            </XStack>
          </View>
        </YStack>
      </Card>
    </YStack>
  )
}

