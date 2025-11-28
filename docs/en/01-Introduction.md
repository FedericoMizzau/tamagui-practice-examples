# Introduction to Tamagui

## What is Tamagui?

Tamagui is a component library and toolkit for React Native that provides a complete design system, styles, and optimized components. Unlike other UI libraries, Tamagui is specifically designed for React Native and offers unique features that significantly improve development and performance.

## Main Features

### 1. **Token System**
Tamagui uses a token system that allows you to define reusable design values (colors, spacing, typography, etc.) in a centralized way.

### 2. **Optimized Components**
All components are optimized for React Native, using advanced techniques like static style extraction and runtime compilation.

### 3. **Theme System**
Native support for light and dark themes with smooth transitions between them.

### 4. **Component Variants**
Components can have multiple variants (size, style, state) that can be easily combined.

### 5. **Shorthands**
Abbreviated properties for writing cleaner and more readable code (e.g., `bg` instead of `backgroundColor`).

### 6. **Animations**
Integrated animation system based on `react-native-reanimated` with a simple and declarative API.

### 7. **Responsive Design**
Support for adaptive layouts that respond to different screen sizes.

## Advantages over other solutions

- **Performance**: Automatic optimizations that reduce JavaScript overhead
- **TypeScript**: Full support with strict types
- **DX (Developer Experience)**: Intuitive and consistent API
- **Flexibility**: Easy to customize and extend

## Installation

```bash
npm install tamagui @tamagui/core @tamagui/config
npm install react-native-reanimated react-native-safe-area-context
```

## Basic Configuration

Tamagui requires an initial configuration in `tamagui.config.ts`:

```typescript
import { createTamagui } from 'tamagui'
import { config } from '@tamagui/config/v3'

const tamaguiConfig = createTamagui({
  ...config,
  themes: {
    light: { /* your themes */ },
    dark: { /* your themes */ },
  },
})

export default tamaguiConfig
```

## Basic Usage

```tsx
import { TamaguiProvider, View, Text, Button } from 'tamagui'
import config from './tamagui.config'

export default function App() {
  return (
    <TamaguiProvider config={config}>
      <View flex={1} bg="$background" ai="center" jc="center">
        <Text fontSize={24} color="$color">
          Hello Tamagui!
        </Text>
        <Button onPress={() => alert('Pressed')}>
          Press Me
        </Button>
      </View>
    </TamaguiProvider>
  )
}
```

## Next Steps

- [Basic Components](./02-Basic-Components.md)
- [Theme System](./03-Themes-and-Styles.md)
- [Variants and Props](./04-Variants-and-Props.md)
- [Animations](./05-Animations.md)
- [Responsive Design](./06-Responsive-Design.md)

