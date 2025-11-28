import React from 'react'
import { YStack, XStack, Text, Card, View, Button } from 'tamagui'
import { useMedia } from 'tamagui'

export default function ResponsiveDesign() {
  const media = useMedia()

  const stats = [
    { label: 'Usuarios', value: '1,234', color: '$blue5' },
    { label: 'Ventas', value: '$56,789', color: '$green5' },
    { label: 'Pedidos', value: '890', color: '$yellow5' },
    { label: 'Ganancias', value: '$12,345', color: '$purple5' },
  ]

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text fontSize="$8" fontWeight="bold" color="$color" mb="$2">
        Responsive Design
      </Text>

      {/* Media Info */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Breakpoints Activos
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Información del tamaño actual de pantalla
          </Text>
          <YStack gap="$2">
            <XStack jc="space-between">
              <Text fontSize="$4">XS:</Text>
              <Text fontSize="$4" fontWeight="600" color={media.xs ? '$green10' : '$gray10'}>
                {media.xs ? 'Activo' : 'Inactivo'}
              </Text>
            </XStack>
            <XStack jc="space-between">
              <Text fontSize="$4">SM:</Text>
              <Text fontSize="$4" fontWeight="600" color={media.sm ? '$green10' : '$gray10'}>
                {media.sm ? 'Activo' : 'Inactivo'}
              </Text>
            </XStack>
            <XStack jc="space-between">
              <Text fontSize="$4">MD:</Text>
              <Text fontSize="$4" fontWeight="600" color={media.md ? '$green10' : '$gray10'}>
                {media.md ? 'Activo' : 'Inactivo'}
              </Text>
            </XStack>
            <XStack jc="space-between">
              <Text fontSize="$4">LG:</Text>
              <Text fontSize="$4" fontWeight="600" color={media.lg ? '$green10' : '$gray10'}>
                {media.lg ? 'Activo' : 'Inactivo'}
              </Text>
            </XStack>
            <XStack jc="space-between">
              <Text fontSize="$4">XL:</Text>
              <Text fontSize="$4" fontWeight="600" color={media.xl ? '$green10' : '$gray10'}>
                {media.xl ? 'Activo' : 'Inactivo'}
              </Text>
            </XStack>
          </YStack>
        </YStack>
      </Card>

      {/* Props Responsivas */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Props Responsivas
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Componentes que cambian según el tamaño de pantalla
          </Text>
          <View
            bg="$blue5"
            p="$3"
            $sm={{ p: '$4' }}
            $md={{ p: '$5' }}
            $lg={{ p: '$6' }}
            br="$3"
          >
            <Text
              color="$blue11"
              fontSize="$4"
              $sm={{ fontSize: '$5' }}
              $md={{ fontSize: '$6' }}
              $lg={{ fontSize: '$7' }}
            >
              Padding y fontSize responsivos
            </Text>
          </View>
        </YStack>
      </Card>

      {/* Grid Responsivo */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Grid Responsivo
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Cards que se adaptan al ancho disponible
          </Text>
          <XStack flexWrap="wrap" gap="$3">
            {stats.map((stat, index) => (
              <Card
                key={index}
                elevate
                size="$4"
                p="$4"
                width="100%"
                $sm={{ width: '48%' }}
                $md={{ width: '31%' }}
                $lg={{ width: '23%' }}
                bg={stat.color}
              >
                <YStack gap="$2">
                  <Text fontSize="$3" opacity={0.7} color="$color">
                    {stat.label}
                  </Text>
                  <Text
                    fontSize="$6"
                    fontWeight="bold"
                    $sm={{ fontSize: '$7' }}
                    $md={{ fontSize: '$8' }}
                    color="$color"
                  >
                    {stat.value}
                  </Text>
                </YStack>
              </Card>
            ))}
          </XStack>
        </YStack>
      </Card>

      {/* Layout Adaptativo */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Layout Adaptativo
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Cambia de vertical a horizontal según el tamaño
          </Text>
          <XStack
            gap="$4"
            flexDirection={media.md ? 'row' : 'column'}
          >
            <Card
              elevate
              size="$4"
              p="$4"
              flex={media.md ? 2 : 1}
              bg="$blue5"
            >
              <YStack gap="$2">
                <Text fontSize="$5" fontWeight="600" color="$blue11">
                  Sección Principal
                </Text>
                <View bg="$blue7" h={150} br="$3" ai="center" jc="center">
                  <Text color="$blue11">Contenido Principal</Text>
                </View>
              </YStack>
            </Card>
            <Card
              elevate
              size="$4"
              p="$4"
              flex={media.md ? 1 : 1}
              bg="$green5"
            >
              <YStack gap="$2">
                <Text fontSize="$5" fontWeight="600" color="$green11">
                  Sidebar
                </Text>
                <YStack gap="$2">
                  {[1, 2, 3].map(i => (
                    <View key={i} bg="$green7" p="$2" br="$2">
                      <Text color="$green11" fontSize="$3">
                        Item {i}
                      </Text>
                    </View>
                  ))}
                </YStack>
              </YStack>
            </Card>
          </XStack>
        </YStack>
      </Card>

      {/* Componentes Condicionales */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Componentes Condicionales
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Mostrar/ocultar según el tamaño de pantalla
          </Text>
          <YStack gap="$3">
            {media.lg && (
              <View bg="$purple5" p="$4" br="$3">
                <Text color="$purple11">
                  🌟 Visible solo en pantallas grandes (LG+)
                </Text>
              </View>
            )}
            {!media.md && (
              <View bg="$red5" p="$4" br="$3">
                <Text color="$red11">
                  📱 Visible solo en pantallas pequeñas (menor a MD)
                </Text>
              </View>
            )}
            {media.md && !media.lg && (
              <View bg="$yellow5" p="$4" br="$3">
                <Text color="$yellow11">
                  📐 Visible solo en pantallas medianas (MD)
                </Text>
              </View>
            )}
          </YStack>
        </YStack>
      </Card>

      {/* Navegación Adaptativa */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Navegación Adaptativa
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Navegación que cambia según el tamaño
          </Text>
          {media.lg ? (
            <XStack
              bg="$gray3"
              p="$3"
              gap="$2"
              br="$3"
            >
              {['Inicio', 'Buscar', 'Perfil', 'Config'].map((item, i) => (
                <Button
                  key={i}
                  flex={1}
                  variant={i === 0 ? 'outlined' : 'ghost'}
                >
                  {item}
                </Button>
              ))}
            </XStack>
          ) : (
            <YStack
              bg="$gray3"
              p="$3"
              gap="$2"
              br="$3"
            >
              {['Inicio', 'Buscar', 'Perfil', 'Config'].map((item, i) => (
                <Button
                  key={i}
                  variant={i === 0 ? 'outlined' : 'ghost'}
                >
                  {item}
                </Button>
              ))}
            </YStack>
          )}
        </YStack>
      </Card>
    </YStack>
  )
}

