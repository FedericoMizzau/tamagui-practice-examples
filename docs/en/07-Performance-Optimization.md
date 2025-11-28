# Performance Optimization in Tamagui

Tamagui is designed with performance in mind. However, there are several practices you can follow to ensure your application is as efficient as possible.

## Tamagui Optimization Features

### 1. Static Style Extraction

Tamagui extracts static styles at compile time, reducing runtime overhead.

```tsx
// ✅ Good: Static styles
<View bg="$blue5" p="$4" borderRadius="$4" />

// ⚠️ Less optimal: Complex dynamic styles
<View style={{ backgroundColor: dynamicColor, padding: dynamicPadding }} />
```

### 2. Runtime Compilation

Styles are compiled once and reused, not recalculated on every render.

### 3. Token Usage

Tokens are more efficient than hardcoded values:

```tsx
// ✅ Efficient
<View p="$4" gap="$2" />

// ⚠️ Less efficient
<View padding={16} gap={8} />
```

## Best Practices

### 1. Use `memo` for Heavy Components

```tsx
import { memo } from 'react'
import { View, Text } from 'tamagui'

const HeavyComponent = memo(({ data }: { data: any[] }) => {
  return (
    <View>
      {data.map(item => (
        <Text key={item.id}>{item.name}</Text>
      ))}
    </View>
  )
})
```

### 2. Avoid Unnecessary Re-renders

```tsx
// ❌ Bad: Creates new object on every render
<View style={{ padding: 16, margin: 8 }} />

// ✅ Good: Use direct props
<View p="$4" m="$2" />
```

### 3. Use `useMemo` for Expensive Calculations

```tsx
import { useMemo } from 'react'
import { YStack, Text } from 'tamagui'

export function ExpensiveList({ items }: { items: any[] }) {
  const processedItems = useMemo(() => {
    return items.map(item => ({
      ...item,
      processed: expensiveCalculation(item),
    }))
  }, [items])

  return (
    <YStack>
      {processedItems.map(item => (
        <Text key={item.id}>{item.name}</Text>
      ))}
    </YStack>
  )
}
```

### 4. Lazy Loading Components

```tsx
import { lazy, Suspense } from 'react'
import { View, Text } from 'tamagui'

const HeavyComponent = lazy(() => import('./HeavyComponent'))

export function App() {
  return (
    <Suspense fallback={<Text>Loading...</Text>}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### 5. Optimize Lists with `FlatList`

```tsx
import { FlatList } from 'react-native'
import { View, Text } from 'tamagui'

export function OptimizedList({ data }: { data: any[] }) {
  const renderItem = useCallback(({ item }: { item: any }) => (
    <View p="$4" bg="$background" mb="$2">
      <Text>{item.name}</Text>
    </View>
  ), [])

  const keyExtractor = useCallback((item: any) => item.id.toString(), [])

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      removeClippedSubviews
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  )
}
```

### 6. Avoid Animations in Long Lists

```tsx
// ❌ Bad: Animates each item in a long list
{items.map(item => (
  <View key={item.id} animation="bouncy">
    <Text>{item.name}</Text>
  </View>
))}

// ✅ Good: Only animate when necessary
{items.map(item => (
  <View key={item.id}>
    <Text>{item.name}</Text>
  </View>
))}
```

### 7. Use Variants Instead of Conditional Styles

```tsx
// ❌ Less efficient
<Button
  bg={isPrimary ? '$blue10' : '$gray10'}
  color={isPrimary ? 'white' : 'black'}
/>

// ✅ More efficient
<Button theme={isPrimary ? 'blue' : 'gray'} />
```

### 8. Minimize `styled` Usage in Dynamic Components

```tsx
// ✅ Good: styled outside component
const StyledCard = styled(Card, {
  p: '$4',
  borderRadius: '$4',
})

export function MyComponent() {
  return <StyledCard>Content</StyledCard>
}

// ⚠️ Less optimal: styled inside component
export function MyComponent() {
  const StyledCard = styled(Card, {
    p: '$4',
    borderRadius: '$4',
  })
  return <StyledCard>Content</StyledCard>
}
```

## Image Optimization

```tsx
import { Image } from 'react-native'

// Use optimized images
<Image
  source={{ uri: imageUrl }}
  resizeMode="cover"
  // Avoid unnecessary re-renders
  defaultSource={require('./placeholder.png')}
/>
```

## Debouncing and Throttling

```tsx
import { useCallback } from 'react'
import { debounce } from 'lodash'
import { Input } from 'tamagui'

export function SearchInput() {
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      // Perform search
      performSearch(query)
    }, 300),
    []
  )

  return (
    <Input
      placeholder="Search..."
      onChangeText={debouncedSearch}
    />
  )
}
```

## Profiling and Debugging

### React DevTools Profiler

Use React DevTools Profiler to identify components that re-render frequently.

### Performance Monitor

```tsx
import { PerformanceMonitor } from 'react-native'

// Monitor performance
<PerformanceMonitor onMetrics={metrics => {
  console.log('FPS:', metrics.fps)
  console.log('Memory:', metrics.memory)
}} />
```

## Example: Optimized Component

```tsx
import { memo, useMemo, useCallback } from 'react'
import { YStack, XStack, Text, Button, Card } from 'tamagui'

interface Item {
  id: number
  name: string
  price: number
}

interface ProductListProps {
  items: Item[]
  onItemPress: (id: number) => void
}

const ProductCard = memo(({ 
  item, 
  onPress 
}: { 
  item: Item
  onPress: (id: number) => void 
}) => {
  const handlePress = useCallback(() => {
    onPress(item.id)
  }, [item.id, onPress])

  return (
    <Card
      elevate
      size="$4"
      p="$4"
      mb="$3"
      onPress={handlePress}
    >
      <XStack jc="space-between" ai="center">
        <YStack flex={1}>
          <Text fontSize="$5" fontWeight="600">
            {item.name}
          </Text>
          <Text fontSize="$4" color="$gray11">
            ${item.price.toFixed(2)}
          </Text>
        </YStack>
        <Button size="$3">View</Button>
      </XStack>
    </Card>
  )
})

ProductCard.displayName = 'ProductCard'

export const ProductList = memo(({ items, onItemPress }: ProductListProps) => {
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => a.price - b.price)
  }, [items])

  return (
    <YStack flex={1} p="$4">
      <Text fontSize="$8" fontWeight="bold" mb="$4">
        Products ({sortedItems.length})
      </Text>
      {sortedItems.map(item => (
        <ProductCard
          key={item.id}
          item={item}
          onPress={onItemPress}
        />
      ))}
    </YStack>
  )
})

ProductList.displayName = 'ProductList'
```

## Optimization Checklist

- [ ] Use tokens instead of hardcoded values
- [ ] Memoize heavy components
- [ ] Avoid creating new objects/arrays in props
- [ ] Use `useMemo` for expensive calculations
- [ ] Use `useCallback` for functions passed as props
- [ ] Implement lazy loading for heavy components
- [ ] Optimize lists with `FlatList` and optimization props
- [ ] Minimize animations in long lists
- [ ] Use variants instead of conditional styles
- [ ] Define `styled` components outside functional components
- [ ] Implement debouncing/throttling for frequent events
- [ ] Monitor performance regularly

## Additional Resources

- [React Performance Optimization](https://react.dev/learn/render-and-commit)
- [React Native Performance](https://reactnative.dev/docs/performance)
- [Tamagui Performance Guide](https://tamagui.dev/docs/core/performance)

