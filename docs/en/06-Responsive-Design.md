# Responsive Design in Tamagui

Tamagui provides a powerful system for creating interfaces that adapt to different screen sizes and orientations. This is especially useful in React Native where applications run on devices with very varied sizes.

## Predefined Breakpoints

Tamagui includes predefined breakpoints:

- `$xs`: Extra small (< 400px)
- `$sm`: Small (≥ 400px)
- `$md`: Medium (≥ 600px)
- `$lg`: Large (≥ 900px)
- `$xl`: Extra large (≥ 1200px)

## Responsive Props

You can use props that change based on screen size using the `$` prefix:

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
    Responsive text
  </Text>
</View>
```

## Example: Responsive Grid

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

## Adaptive Layout

You can completely change the layout based on screen size:

```tsx
import { YStack, XStack, View, Text } from 'tamagui'
import { useMedia } from 'tamagui'

export function AdaptiveLayout() {
  const media = useMedia()
  const isSmall = media.sm

  return (
    <YStack flex={1} p="$4" gap="$4">
      {isSmall ? (
        // Vertical layout for small screens
        <YStack gap="$4">
          <View bg="$blue5" p="$4" br="$4">
            <Text>Section 1</Text>
          </View>
          <View bg="$green5" p="$4" br="$4">
            <Text>Section 2</Text>
          </View>
        </YStack>
      ) : (
        // Horizontal layout for large screens
        <XStack gap="$4">
          <View bg="$blue5" p="$4" br="$4" flex={1}>
            <Text>Section 1</Text>
          </View>
          <View bg="$green5" p="$4" br="$4" flex={1}>
            <Text>Section 2</Text>
          </View>
        </XStack>
      )}
    </YStack>
  )
}
```

## useMedia Hook

The `useMedia` hook provides information about the current screen size:

```tsx
import { useMedia } from 'tamagui'

export function MediaInfo() {
  const media = useMedia()

  return (
    <YStack gap="$2">
      <Text>XS: {media.xs ? 'Yes' : 'No'}</Text>
      <Text>SM: {media.sm ? 'Yes' : 'No'}</Text>
      <Text>MD: {media.md ? 'Yes' : 'No'}</Text>
      <Text>LG: {media.lg ? 'Yes' : 'No'}</Text>
      <Text>XL: {media.xl ? 'Yes' : 'No'}</Text>
    </YStack>
  )
}
```

## Conditional Components

You can show/hide components based on screen size:

```tsx
import { useMedia } from 'tamagui'

export function ConditionalComponents() {
  const media = useMedia()

  return (
    <YStack gap="$4">
      {media.lg && (
        <View bg="$blue5" p="$4">
          <Text>Visible only on large screens</Text>
        </View>
      )}
      
      {!media.md && (
        <View bg="$red5" p="$4">
          <Text>Visible only on small screens</Text>
        </View>
      )}
    </YStack>
  )
}
```

## Example: Adaptive Navigation

```tsx
import { YStack, XStack, Button, Text } from 'tamagui'
import { useMedia } from 'tamagui'
import { useState } from 'react'

export function AdaptiveNavigation() {
  const media = useMedia()
  const [selected, setSelected] = useState('home')

  const items = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'search', label: 'Search', icon: '🔍' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ]

  if (media.lg) {
    // Horizontal navigation for large screens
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

  // Vertical navigation for small screens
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

## Responsive Spacing

Adjust spacing based on screen size:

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
  <Text>Content</Text>
</YStack>
```

## Responsive Typography

```tsx
<Text
  fontSize="$4"
  $sm={{ fontSize: '$5' }}
  $md={{ fontSize: '$6' }}
  $lg={{ fontSize: '$8' }}
>
  Responsive Title
</Text>
```

## Complete Example: Responsive Dashboard

```tsx
import { YStack, XStack, Card, Text, View } from 'tamagui'
import { useMedia } from 'tamagui'

export function ResponsiveDashboard() {
  const media = useMedia()

  const stats = [
    { label: 'Users', value: '1,234', color: '$blue5' },
    { label: 'Sales', value: '$56,789', color: '$green5' },
    { label: 'Orders', value: '890', color: '$yellow5' },
    { label: 'Revenue', value: '$12,345', color: '$purple5' },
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
            Main Chart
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
            Recent Activity
          </Text>
          <YStack gap="$2">
            {[1, 2, 3].map(i => (
              <View key={i} bg="$gray5" p="$2" br="$2">
                <Text>Activity {i}</Text>
              </View>
            ))}
          </YStack>
        </Card>
      </XStack>
    </YStack>
  )
}
```

## Best Practices

1. **Mobile First**: Design first for small screens and then expand
2. **Use consistent breakpoints**: Keep the same breakpoints throughout the app
3. **Test on different sizes**: Verify your design on various devices
4. **Optimize images**: Use different image sizes based on breakpoint
5. **Consider orientation**: Some layouts may need adjustments for landscape

## Next Steps

- [Performance Optimization](./07-Performance-Optimization.md)

