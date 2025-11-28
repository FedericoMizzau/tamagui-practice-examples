# Animaciones en Tamagui

Tamagui proporciona un sistema de animaciones potente y fácil de usar basado en `react-native-reanimated`. Las animaciones son declarativas, performantes y se ejecutan en el hilo nativo.

## Configuración

Asegúrate de tener `react-native-reanimated` instalado y configurado:

```bash
npm install react-native-reanimated
```

Y en `babel.config.js`:

```js
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: ['react-native-reanimated/plugin'],
}
```

## Animaciones Básicas

### useAnimatedNumber

Para animar valores numéricos:

```tsx
import { useAnimatedNumber } from 'tamagui'
import { View, Text } from 'tamagui'

export function AnimatedCounter() {
  const number = useAnimatedNumber(0, {
    type: 'spring',
    damping: 15,
  })

  return (
    <View gap="$4">
      <Text fontSize="$8">{Math.round(number.value)}</Text>
      <Button onPress={() => number.set(number.value + 1)}>
        Incrementar
      </Button>
    </View>
  )
}
```

### Animaciones con Estados

Puedes animar propiedades basadas en estados:

```tsx
import { useState } from 'react'
import { View, Button } from 'tamagui'
import { useAnimatedStyle, withSpring } from 'react-native-reanimated'

export function AnimatedBox() {
  const [expanded, setExpanded] = useState(false)

  const animatedStyle = useAnimatedStyle(() => ({
    width: withSpring(expanded ? 200 : 100),
    height: withSpring(expanded ? 200 : 100),
    backgroundColor: expanded ? '#007AFF' : '#FF3B30',
  }))

  return (
    <View gap="$4" ai="center">
      <Animated.View style={animatedStyle} />
      <Button onPress={() => setExpanded(!expanded)}>
        {expanded ? 'Contraer' : 'Expandir'}
      </Button>
    </View>
  )
}
```

## Animaciones de Entrada y Salida

Tamagui proporciona componentes animados para transiciones:

```tsx
import { YStack, Button } from 'tamagui'
import { AnimatePresence } from 'tamagui'

export function FadeInOut() {
  const [visible, setVisible] = useState(true)

  return (
    <YStack gap="$4">
      <AnimatePresence>
        {visible && (
          <View
            key="box"
            animation="bouncy"
            enterStyle={{ opacity: 0, scale: 0.5 }}
            exitStyle={{ opacity: 0, scale: 0.5 }}
            opacity={1}
            scale={1}
            bg="$blue5"
            p="$4"
            borderRadius="$4"
          >
            <Text>Contenido animado</Text>
          </View>
        )}
      </AnimatePresence>
      <Button onPress={() => setVisible(!visible)}>
        Toggle
      </Button>
    </YStack>
  )
}
```

## Animaciones de Hover y Press

Los componentes de Tamagui soportan animaciones automáticas en interacciones:

```tsx
import { Button, Card } from 'tamagui'

<Button
  scale={1}
  hoverStyle={{ scale: 1.05 }}
  pressStyle={{ scale: 0.95 }}
  animation="bouncy"
>
  Botón Animado
</Button>

<Card
  scale={1}
  hoverStyle={{ scale: 1.02 }}
  pressStyle={{ scale: 0.98 }}
  animation="quick"
  elevate
>
  Tarjeta Animada
</Card>
```

## Tipos de Animación

Tamagui incluye varios tipos de animación predefinidos:

```tsx
// Animación rápida
<View animation="quick" scale={isPressed ? 0.95 : 1}>
  Contenido
</View>

// Animación suave
<View animation="smooth" opacity={isVisible ? 1 : 0}>
  Contenido
</View>

// Animación elástica
<View animation="bouncy" rotate={isRotated ? '45deg' : '0deg'}>
  Contenido
</View>

// Animación lenta
<View animation="slow" y={isMoved ? 50 : 0}>
  Contenido
</View>

// Sin animación
<View animation={null} opacity={isVisible ? 1 : 0}>
  Contenido
</View>
```

## Animaciones Personalizadas

Puedes crear animaciones personalizadas usando `createAnimations`:

```tsx
import { createAnimations } from 'tamagui'

const animations = createAnimations({
  bouncy: {
    type: 'spring',
    damping: 10,
    mass: 0.9,
    stiffness: 100,
  },
  lazy: {
    type: 'spring',
    damping: 20,
    stiffness: 60,
  },
  quick: {
    type: 'spring',
    damping: 20,
    mass: 1.2,
    stiffness: 250,
  },
})
```

## Ejemplo: Lista Animada

```tsx
import { YStack, XStack, Text, Button } from 'tamagui'
import { AnimatePresence } from 'tamagui'
import { useState } from 'react'

interface Item {
  id: number
  text: string
}

export function AnimatedList() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, text: 'Item 1' },
    { id: 2, text: 'Item 2' },
    { id: 3, text: 'Item 3' },
  ])

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      text: `Item ${items.length + 1}`,
    }
    setItems([...items, newItem])
  }

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id))
  }

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Button onPress={addItem}>Agregar Item</Button>
      
      <AnimatePresence>
        {items.map((item, index) => (
          <XStack
            key={item.id}
            animation="bouncy"
            enterStyle={{ opacity: 0, x: -20 }}
            exitStyle={{ opacity: 0, x: 20 }}
            opacity={1}
            x={0}
            bg="$blue5"
            p="$3"
            borderRadius="$3"
            mb="$2"
            jc="space-between"
            ai="center"
          >
            <Text>{item.text}</Text>
            <Button
              size="$2"
              theme="red"
              onPress={() => removeItem(item.id)}
            >
              Eliminar
            </Button>
          </XStack>
        ))}
      </AnimatePresence>
    </YStack>
  )
}
```

## Ejemplo: Skeleton Loading

```tsx
import { View } from 'tamagui'
import { useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated'
import Animated from 'react-native-reanimated'

export function Skeleton({ width, height }: { width: number; height: number }) {
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: withRepeat(
      withTiming(0.5, { duration: 1000 }),
      -1,
      true
    ),
  }))

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          backgroundColor: '#E0E0E0',
          borderRadius: 4,
        },
        animatedStyle,
      ]}
    />
  )
}

// Uso
<YStack gap="$2">
  <Skeleton width={200} height={20} />
  <Skeleton width={150} height={20} />
  <Skeleton width={180} height={20} />
</YStack>
```

## Ejemplo: Progress Bar Animada

```tsx
import { View } from 'tamagui'
import { useAnimatedStyle, withTiming } from 'react-native-reanimated'
import Animated from 'react-native-reanimated'

export function AnimatedProgress({ progress }: { progress: number }) {
  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress * 100}%`,
  }))

  return (
    <View
      w="100%"
      h={8}
      bg="$gray5"
      borderRadius="$10"
      overflow="hidden"
    >
      <Animated.View
        style={[
          {
            height: '100%',
            backgroundColor: '#007AFF',
            borderRadius: 4,
          },
          animatedStyle,
        ]}
      />
    </View>
  )
}

// Uso
const [progress, setProgress] = useState(0)

useEffect(() => {
  const interval = setInterval(() => {
    setProgress(prev => Math.min(prev + 0.1, 1))
  }, 100)
  return () => clearInterval(interval)
}, [])

<AnimatedProgress progress={progress} />
```

## Mejores Prácticas

1. **Usa animaciones nativas**: Prefiere las animaciones de Tamagui sobre animaciones JavaScript
2. **Mantén las animaciones simples**: Las animaciones complejas pueden afectar el rendimiento
3. **Usa `AnimatePresence` para listas**: Facilita las animaciones de entrada/salida
4. **Considera el rendimiento**: Las animaciones en el hilo nativo son más performantes
5. **Proporciona feedback visual**: Las animaciones mejoran la experiencia del usuario

## Próximos Pasos

- [Responsive Design](./06-Responsive-Design.md)
- [Optimización de Rendimiento](./07-Optimizacion-Rendimiento.md)

