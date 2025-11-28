# Optimización de Rendimiento en Tamagui

Tamagui está diseñado con el rendimiento en mente. Sin embargo, hay varias prácticas que puedes seguir para asegurar que tu aplicación sea lo más eficiente posible.

## Características de Optimización de Tamagui

### 1. Extracción Estática de Estilos

Tamagui extrae estilos estáticos en tiempo de compilación, reduciendo el overhead en tiempo de ejecución.

```tsx
// ✅ Bueno: Estilos estáticos
<View bg="$blue5" p="$4" borderRadius="$4" />

// ⚠️ Menos óptimo: Estilos dinámicos complejos
<View style={{ backgroundColor: dynamicColor, padding: dynamicPadding }} />
```

### 2. Compilación en Tiempo de Ejecución

Los estilos se compilan una vez y se reutilizan, no se recalculan en cada render.

### 3. Uso de Tokens

Los tokens son más eficientes que valores hardcodeados:

```tsx
// ✅ Eficiente
<View p="$4" gap="$2" />

// ⚠️ Menos eficiente
<View padding={16} gap={8} />
```

## Mejores Prácticas

### 1. Usa `memo` para Componentes Pesados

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

### 2. Evita Re-renders Innecesarios

```tsx
// ❌ Malo: Crea nuevo objeto en cada render
<View style={{ padding: 16, margin: 8 }} />

// ✅ Bueno: Usa props directas
<View p="$4" m="$2" />
```

### 3. Usa `useMemo` para Cálculos Costosos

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

### 4. Lazy Loading de Componentes

```tsx
import { lazy, Suspense } from 'react'
import { View, Text } from 'tamagui'

const HeavyComponent = lazy(() => import('./HeavyComponent'))

export function App() {
  return (
    <Suspense fallback={<Text>Cargando...</Text>}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### 5. Optimiza Listas con `FlatList`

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

### 6. Evita Animaciones en Listas Largas

```tsx
// ❌ Malo: Anima cada item en una lista larga
{items.map(item => (
  <View key={item.id} animation="bouncy">
    <Text>{item.name}</Text>
  </View>
))}

// ✅ Bueno: Solo anima cuando es necesario
{items.map(item => (
  <View key={item.id}>
    <Text>{item.name}</Text>
  </View>
))}
```

### 7. Usa Variantes en lugar de Estilos Condicionales

```tsx
// ❌ Menos eficiente
<Button
  bg={isPrimary ? '$blue10' : '$gray10'}
  color={isPrimary ? 'white' : 'black'}
/>

// ✅ Más eficiente
<Button theme={isPrimary ? 'blue' : 'gray'} />
```

### 8. Minimiza el Uso de `styled` en Componentes Dinámicos

```tsx
// ✅ Bueno: styled fuera del componente
const StyledCard = styled(Card, {
  p: '$4',
  borderRadius: '$4',
})

export function MyComponent() {
  return <StyledCard>Contenido</StyledCard>
}

// ⚠️ Menos óptimo: styled dentro del componente
export function MyComponent() {
  const StyledCard = styled(Card, {
    p: '$4',
    borderRadius: '$4',
  })
  return <StyledCard>Contenido</StyledCard>
}
```

## Optimización de Imágenes

```tsx
import { Image } from 'react-native'

// Usa imágenes optimizadas
<Image
  source={{ uri: imageUrl }}
  resizeMode="cover"
  // Evita re-renders innecesarios
  defaultSource={require('./placeholder.png')}
/>
```

## Debouncing y Throttling

```tsx
import { useCallback } from 'react'
import { debounce } from 'lodash'
import { Input } from 'tamagui'

export function SearchInput() {
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      // Realizar búsqueda
      performSearch(query)
    }, 300),
    []
  )

  return (
    <Input
      placeholder="Buscar..."
      onChangeText={debouncedSearch}
    />
  )
}
```

## Profiling y Debugging

### React DevTools Profiler

Usa el Profiler de React DevTools para identificar componentes que se re-renderizan frecuentemente.

### Performance Monitor

```tsx
import { PerformanceMonitor } from 'react-native'

// Monitorea el rendimiento
<PerformanceMonitor onMetrics={metrics => {
  console.log('FPS:', metrics.fps)
  console.log('Memory:', metrics.memory)
}} />
```

## Ejemplo: Componente Optimizado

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
        <Button size="$3">Ver</Button>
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
        Productos ({sortedItems.length})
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

## Checklist de Optimización

- [ ] Usa tokens en lugar de valores hardcodeados
- [ ] Memoiza componentes pesados
- [ ] Evita crear objetos/arrays nuevos en props
- [ ] Usa `useMemo` para cálculos costosos
- [ ] Usa `useCallback` para funciones pasadas como props
- [ ] Implementa lazy loading para componentes pesados
- [ ] Optimiza listas con `FlatList` y props de optimización
- [ ] Minimiza animaciones en listas largas
- [ ] Usa variantes en lugar de estilos condicionales
- [ ] Define componentes `styled` fuera de componentes funcionales
- [ ] Implementa debouncing/throttling para eventos frecuentes
- [ ] Monitorea el rendimiento regularmente

## Recursos Adicionales

- [React Performance Optimization](https://react.dev/learn/render-and-commit)
- [React Native Performance](https://reactnative.dev/docs/performance)
- [Tamagui Performance Guide](https://tamagui.dev/docs/core/performance)

