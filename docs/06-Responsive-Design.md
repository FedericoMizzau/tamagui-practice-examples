# Responsive Design en Tamagui

Tamagui proporciona un sistema potente para crear interfaces que se adaptan a diferentes tamaños de pantalla y orientaciones. Esto es especialmente útil en React Native donde las aplicaciones se ejecutan en dispositivos con tamaños muy variados.

## Breakpoints Predefinidos

Tamagui incluye breakpoints predefinidos:

- `$xs`: Extra pequeño (< 400px)
- `$sm`: Pequeño (≥ 400px)
- `$md`: Mediano (≥ 600px)
- `$lg`: Grande (≥ 900px)
- `$xl`: Extra grande (≥ 1200px)

## Props Responsivas

Puedes usar props que cambian según el tamaño de pantalla usando el prefijo `$`:

```tsx
import { View, Text, YStack } from 'tamagui'

<View
  width="100%"
  $sm={{ width: '50%' }}
  $md={{ width: '33%' }}
  $lg={{ width: '25%' }}
>
  <Text
    fontSize={14}
    $sm={{ fontSize: 16 }}
    $md={{ fontSize: 18 }}
    $lg={{ fontSize: 20 }}
  >
    Texto responsivo
  </Text>
</View>
```

## Ejemplo: Grid Responsivo

```tsx
import { YStack, XStack, View, Card } from 'tamagui'

export function ResponsiveGrid() {
  return (
    <YStack gap="$4" p="$4">
      <XStack
        flexWrap="wrap"
        gap="$4"
        jc="flex-start"
      >
        {[1, 2, 3, 4, 5, 6].map(item => (
          <Card
            key={item}
            elevate
            size="$4"
            width="100%"
            $sm={{ width: '48%' }}
            $md={{ width: '31%' }}
            $lg={{ width: '23%' }}
            p="$4"
          >
            <Text>Item {item}</Text>
          </Card>
        ))}
      </XStack>
    </YStack>
  )
}
```

## Layout Adaptativo

Puedes cambiar completamente el layout según el tamaño de pantalla:

```tsx
import { YStack, XStack, View, Text } from 'tamagui'
import { useMedia } from 'tamagui'

export function AdaptiveLayout() {
  const media = useMedia()
  const isSmall = media.sm

  return (
    <YStack flex={1} p="$4" gap="$4">
      {isSmall ? (
        // Layout vertical para pantallas pequeñas
        <YStack gap="$4">
          <View bg="$blue5" p="$4" br="$4">
            <Text>Sección 1</Text>
          </View>
          <View bg="$green5" p="$4" br="$4">
            <Text>Sección 2</Text>
          </View>
        </YStack>
      ) : (
        // Layout horizontal para pantallas grandes
        <XStack gap="$4">
          <View bg="$blue5" p="$4" br="$4" flex={1}>
            <Text>Sección 1</Text>
          </View>
          <View bg="$green5" p="$4" br="$4" flex={1}>
            <Text>Sección 2</Text>
          </View>
        </XStack>
      )}
    </YStack>
  )
}
```

## Hook useMedia

El hook `useMedia` proporciona información sobre el tamaño actual de la pantalla:

```tsx
import { useMedia } from 'tamagui'

export function MediaInfo() {
  const media = useMedia()

  return (
    <YStack gap="$2">
      <Text>XS: {media.xs ? 'Sí' : 'No'}</Text>
      <Text>SM: {media.sm ? 'Sí' : 'No'}</Text>
      <Text>MD: {media.md ? 'Sí' : 'No'}</Text>
      <Text>LG: {media.lg ? 'Sí' : 'No'}</Text>
      <Text>XL: {media.xl ? 'Sí' : 'No'}</Text>
    </YStack>
  )
}
```

## Componentes Condicionales

Puedes mostrar/ocultar componentes según el tamaño de pantalla:

```tsx
import { useMedia } from 'tamagui'

export function ConditionalComponents() {
  const media = useMedia()

  return (
    <YStack gap="$4">
      {media.lg && (
        <View bg="$blue5" p="$4">
          <Text>Visible solo en pantallas grandes</Text>
        </View>
      )}
      
      {!media.md && (
        <View bg="$red5" p="$4">
          <Text>Visible solo en pantallas pequeñas</Text>
        </View>
      )}
    </YStack>
  )
}
```

## Ejemplo: Navegación Adaptativa

```tsx
import { YStack, XStack, Button, Text } from 'tamagui'
import { useMedia } from 'tamagui'
import { useState } from 'react'

export function AdaptiveNavigation() {
  const media = useMedia()
  const [selected, setSelected] = useState('home')

  const items = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'search', label: 'Buscar', icon: '🔍' },
    { id: 'profile', label: 'Perfil', icon: '👤' },
  ]

  if (media.lg) {
    // Navegación horizontal para pantallas grandes
    return (
      <XStack
        bg="$background"
        borderTopWidth={1}
        borderTopColor="$borderColor"
        p="$3"
        gap="$2"
      >
        {items.map(item => (
          <Button
            key={item.id}
            flex={1}
            variant={selected === item.id ? 'outlined' : 'ghost'}
            onPress={() => setSelected(item.id)}
          >
            <XStack gap="$2" ai="center">
              <Text>{item.icon}</Text>
              <Text>{item.label}</Text>
            </XStack>
          </Button>
        ))}
      </XStack>
    )
  }

  // Navegación vertical para pantallas pequeñas
  return (
    <YStack
      bg="$background"
      borderRightWidth={1}
      borderRightColor="$borderColor"
      p="$3"
      gap="$2"
      width={80}
    >
      {items.map(item => (
        <Button
          key={item.id}
          variant={selected === item.id ? 'outlined' : 'ghost'}
          onPress={() => setSelected(item.id)}
        >
          <YStack ai="center" gap="$1">
            <Text fontSize="$6">{item.icon}</Text>
            <Text fontSize="$1">{item.label}</Text>
          </YStack>
        </Button>
      ))}
    </YStack>
  )
}
```

## Espaciado Responsivo

Ajusta el espaciado según el tamaño de pantalla:

```tsx
<YStack
  gap="$2"
  $sm={{ gap: '$3' }}
  $md={{ gap: '$4' }}
  $lg={{ gap: '$5' }}
  p="$3"
  $sm={{ p: '$4' }}
  $md={{ p: '$6' }}
>
  <Text>Contenido</Text>
</YStack>
```

## Tipografía Responsiva

```tsx
<Text
  fontSize="$4"
  $sm={{ fontSize: '$5' }}
  $md={{ fontSize: '$6' }}
  $lg={{ fontSize: '$8' }}
>
  Título Responsivo
</Text>
```

## Ejemplo Completo: Dashboard Responsivo

```tsx
import { YStack, XStack, Card, Text, View } from 'tamagui'
import { useMedia } from 'tamagui'

export function ResponsiveDashboard() {
  const media = useMedia()

  const stats = [
    { label: 'Usuarios', value: '1,234', color: '$blue5' },
    { label: 'Ventas', value: '$56,789', color: '$green5' },
    { label: 'Pedidos', value: '890', color: '$yellow5' },
    { label: 'Ganancias', value: '$12,345', color: '$purple5' },
  ]

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text
        fontSize="$8"
        fontWeight="bold"
        $sm={{ fontSize: '$10' }}
      >
        Dashboard
      </Text>

      <XStack
        flexWrap="wrap"
        gap="$4"
      >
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
              <Text fontSize="$3" opacity={0.7}>
                {stat.label}
              </Text>
              <Text
                fontSize="$6"
                fontWeight="bold"
                $sm={{ fontSize: '$7' }}
                $md={{ fontSize: '$8' }}
              >
                {stat.value}
              </Text>
            </YStack>
          </Card>
        ))}
      </XStack>

      <XStack
        gap="$4"
        flexDirection={media.md ? 'row' : 'column'}
      >
        <Card
          elevate
          size="$4"
          p="$4"
          flex={media.md ? 2 : 1}
        >
          <Text fontSize="$6" fontWeight="600" mb="$3">
            Gráfico Principal
          </Text>
          <View bg="$gray5" h={200} br="$4" />
        </Card>

        <Card
          elevate
          size="$4"
          p="$4"
          flex={media.md ? 1 : 1}
        >
          <Text fontSize="$6" fontWeight="600" mb="$3">
            Actividad Reciente
          </Text>
          <YStack gap="$2">
            {[1, 2, 3].map(i => (
              <View key={i} bg="$gray5" p="$2" br="$2">
                <Text>Actividad {i}</Text>
              </View>
            ))}
          </YStack>
        </Card>
      </XStack>
    </YStack>
  )
}
```

## Mejores Prácticas

1. **Mobile First**: Diseña primero para pantallas pequeñas y luego expande
2. **Usa breakpoints consistentes**: Mantén los mismos breakpoints en toda la app
3. **Prueba en diferentes tamaños**: Verifica tu diseño en varios dispositivos
4. **Optimiza imágenes**: Usa diferentes tamaños de imagen según el breakpoint
5. **Considera la orientación**: Algunos layouts pueden necesitar ajustes para landscape

## Próximos Pasos

- [Optimización de Rendimiento](./07-Optimizacion-Rendimiento.md)

