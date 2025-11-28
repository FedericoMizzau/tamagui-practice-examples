# Animations in Tamagui

Tamagui provides a powerful and easy-to-use animation system based on `react-native-reanimated`. Animations are declarative, performant, and run on the native thread.

## Setup

Make sure you have `react-native-reanimated` installed and configured:

```bash
npm install react-native-reanimated
```

And in `babel.config.js`:

```js
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: ['react-native-reanimated/plugin'],
}
```

## Basic Animations

### useAnimatedNumber

To animate numeric values:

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
        Increment
      </Button>
    </View>
  )
}
```

### Animations with States

You can animate properties based on states:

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
        {expanded ? 'Collapse' : 'Expand'}
      </Button>
    </View>
  )
}
```

## Enter and Exit Animations

Tamagui provides animated components for transitions:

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
            <Text>Animated content</Text>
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

## Hover and Press Animations

Tamagui components support automatic animations on interactions:

```tsx
import { Button, Card } from 'tamagui'

<Button
  scale={1}
  hoverStyle={{ scale: 1.05 }}
  pressStyle={{ scale: 0.95 }}
  animation="bouncy"
>
  Animated Button
</Button>

<Card
  scale={1}
  hoverStyle={{ scale: 1.02 }}
  pressStyle={{ scale: 0.98 }}
  animation="quick"
  elevate
>
  Animated Card
</Card>
```

## Animation Types

Tamagui includes several predefined animation types:

```tsx
// Quick animation
<View animation="quick" scale={isPressed ? 0.95 : 1}>
  Content
</View>

// Smooth animation
<View animation="smooth" opacity={isVisible ? 1 : 0}>
  Content
</View>

// Bouncy animation
<View animation="bouncy" rotate={isRotated ? '45deg' : '0deg'}>
  Content
</View>

// Slow animation
<View animation="slow" y={isMoved ? 50 : 0}>
  Content
</View>

// No animation
<View animation={null} opacity={isVisible ? 1 : 0}>
  Content
</View>
```

## Custom Animations

You can create custom animations using `createAnimations`:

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

## Example: Animated List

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
      <Button onPress={addItem}>Add Item</Button>
      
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
              Remove
            </Button>
          </XStack>
        ))}
      </AnimatePresence>
    </YStack>
  )
}
```

## Example: Skeleton Loading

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

// Usage
<YStack gap="$2">
  <Skeleton width={200} height={20} />
  <Skeleton width={150} height={20} />
  <Skeleton width={180} height={20} />
</YStack>
```

## Example: Animated Progress Bar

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

// Usage
const [progress, setProgress] = useState(0)

useEffect(() => {
  const interval = setInterval(() => {
    setProgress(prev => Math.min(prev + 0.1, 1))
  }, 100)
  return () => clearInterval(interval)
}, [])

<AnimatedProgress progress={progress} />
```

## Best Practices

1. **Use native animations**: Prefer Tamagui animations over JavaScript animations
2. **Keep animations simple**: Complex animations can affect performance
3. **Use `AnimatePresence` for lists**: Makes enter/exit animations easier
4. **Consider performance**: Animations on the native thread are more performant
5. **Provide visual feedback**: Animations improve user experience

## Next Steps

- [Responsive Design](./06-Responsive-Design.md)
- [Performance Optimization](./07-Performance-Optimization.md)

