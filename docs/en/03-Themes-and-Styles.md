# Theme and Style System in Tamagui

Tamagui provides a robust theme system that allows you to create applications with support for light and dark modes, as well as custom themes.

## Fundamental Concepts

### Tokens

Tokens are reusable design values defined in the configuration. Tamagui includes predefined tokens for:

- **Colors**: `$blue1` to `$blue12`, `$red1` to `$red12`, etc.
- **Spacing**: `$0.5`, `$1`, `$2`, `$3`, `$4`, etc.
- **Typography**: `$1` to `$15` for font sizes
- **Borders**: `$0`, `$1`, `$2`, `$4`, etc. for border radius

### Themes

Themes are collections of tokens that define your application's appearance. Tamagui supports multiple themes and allows you to switch between them dynamically.

## Theme Configuration

In `tamagui.config.ts`:

```typescript
import { createTamagui } from 'tamagui'
import { config } from '@tamagui/config/v3'

const tamaguiConfig = createTamagui({
  ...config,
  themes: {
    light: {
      background: '#ffffff',
      backgroundHover: '#f5f5f5',
      backgroundPress: '#e0e0e0',
      color: '#000000',
      colorHover: '#333333',
      borderColor: '#e0e0e0',
      // You can add custom colors
      primary: '#007AFF',
      secondary: '#5856D6',
      success: '#34C759',
      warning: '#FF9500',
      error: '#FF3B30',
    },
    dark: {
      background: '#000000',
      backgroundHover: '#1a1a1a',
      backgroundPress: '#2a2a2a',
      color: '#ffffff',
      colorHover: '#e0e0e0',
      borderColor: '#404040',
      primary: '#0A84FF',
      secondary: '#5E5CE6',
      success: '#30D158',
      warning: '#FF9F0A',
      error: '#FF453A',
    },
    // You can create custom themes
    blue: {
      background: '#E3F2FD',
      color: '#1565C0',
      primary: '#1976D2',
    },
  },
})
```

## Using Themes in Components

### Accessing Theme Values

Use the `$` prefix to access theme values:

```tsx
import { View, Text } from 'tamagui'

<View bg="$background" p="$4">
  <Text color="$color" fontSize="$6">
    This text uses the theme color
  </Text>
  <Text color="$primary">
    Custom primary color
  </Text>
</View>
```

### Dynamic Theme Switching

```tsx
import { useThemeName, setThemeName } from 'tamagui'
import { Button } from 'tamagui'

export function ThemeToggle() {
  const themeName = useThemeName()
  const isDark = themeName === 'dark'

  return (
    <Button
      onPress={() => setThemeName(isDark ? 'light' : 'dark')}
    >
      Switch to {isDark ? 'Light' : 'Dark'}
    </Button>
  )
}
```

## Interaction States

Tamagui provides automatic states for interactions:

- `backgroundHover`: Background color on hover (web)
- `backgroundPress`: Background color on press
- `backgroundFocus`: Background color on focus
- `colorHover`, `colorPress`, `colorFocus`: Similar for text color

```tsx
<Button 
  bg="$background"
  hoverStyle={{ bg: '$backgroundHover' }}
  pressStyle={{ bg: '$backgroundPress' }}
  focusStyle={{ bg: '$backgroundFocus' }}
>
  Button with states
</Button>
```

## Using Spacing Tokens

```tsx
import { YStack, View } from 'tamagui'

// Using spacing tokens
<YStack gap="$4" p="$4">
  <View p="$2">Small padding</View>
  <View p="$4">Medium padding</View>
  <View p="$6">Large padding</View>
</YStack>

// Horizontal and vertical spacing
<View px="$4" py="$2">
  Horizontal and vertical padding
</View>
```

## Color Tokens

Tamagui includes a complete color palette with 12 intensity levels:

```tsx
import { View, Text } from 'tamagui'

// Blue scale (1 = lightest, 12 = darkest)
<View bg="$blue1">Very light</View>
<View bg="$blue5">Medium</View>
<View bg="$blue10">Dark</View>
<View bg="$blue12">Very dark</View>

// Other available colors
<View bg="$red5" />
<View bg="$green5" />
<View bg="$yellow5" />
<View bg="$purple5" />
```

## Conditional Styles

You can apply styles based on the current theme:

```tsx
import { useThemeName } from 'tamagui'

export function ThemedComponent() {
  const themeName = useThemeName()
  const isDark = themeName === 'dark'

  return (
    <View
      bg={isDark ? '$gray1' : '$gray12'}
      borderColor={isDark ? '$gray8' : '$gray4'}
    >
      <Text color={isDark ? '$color' : '$color'}>
        Adaptive content
      </Text>
    </View>
  )
}
```

## Creating Themed Components

You can create components that automatically adapt to the theme:

```tsx
import { styled, View, Text } from 'tamagui'

const ThemedCard = styled(View, {
  bg: '$background',
  borderColor: '$borderColor',
  borderWidth: 1,
  borderRadius: '$4',
  p: '$4',
  
  variants: {
    elevated: {
      true: {
        elevate: true,
        shadowColor: '$shadowColor',
      },
    },
  },
})

const ThemedText = styled(Text, {
  color: '$color',
  fontSize: '$4',
  
  variants: {
    variant: {
      title: {
        fontSize: '$8',
        fontWeight: 'bold',
      },
      subtitle: {
        fontSize: '$6',
        fontWeight: '600',
      },
      body: {
        fontSize: '$4',
      },
    },
  },
})

// Usage
<ThemedCard elevated>
  <ThemedText variant="title">Title</ThemedText>
  <ThemedText variant="body">Body text</ThemedText>
</ThemedCard>
```

## Complete Example: Themed Screen

```tsx
import { YStack, XStack, Text, Button, Card } from 'tamagui'
import { useThemeName, setThemeName } from 'tamagui'

export function ThemedScreen() {
  const themeName = useThemeName()
  const isDark = themeName === 'dark'

  return (
    <YStack flex={1} bg="$background" p="$4" gap="$4">
      <XStack jc="space-between" ai="center">
        <Text fontSize="$8" fontWeight="bold" color="$color">
          Theme Settings
        </Text>
        <Button
          size="$3"
          onPress={() => setThemeName(isDark ? 'light' : 'dark')}
        >
          {isDark ? '☀️' : '🌙'}
        </Button>
      </XStack>

      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Current Theme: {themeName}
          </Text>
          <Text color="$color" opacity={0.7}>
            This content automatically adapts to the selected theme.
          </Text>
        </YStack>
      </Card>

      <YStack gap="$2">
        <View bg="$blue5" p="$3" br="$3">
          <Text color="$blue11">Light blue color</Text>
        </View>
        <View bg="$red5" p="$3" br="$3">
          <Text color="$red11">Light red color</Text>
        </View>
        <View bg="$green5" p="$3" br="$3">
          <Text color="$green11">Light green color</Text>
        </View>
      </YStack>
    </YStack>
  )
}
```

## Best Practices

1. **Use tokens whenever possible**: Instead of hardcoded values, use theme tokens
2. **Define custom colors in the theme**: Don't use hexadecimal colors directly
3. **Leverage automatic states**: Use `backgroundHover`, `backgroundPress`, etc.
4. **Maintain consistency**: Use the same token scale throughout the application
5. **Test both themes**: Make sure your UI looks good in both light and dark mode

## Next Steps

- [Variants and Props](./04-Variants-and-Props.md)
- [Animations](./05-Animations.md)

