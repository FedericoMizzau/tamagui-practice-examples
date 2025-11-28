import React, { useState, useMemo, useCallback, memo } from 'react'
import { YStack, XStack, Text, Button, Card, View } from 'tamagui'
import { FlatList } from 'react-native'

interface Item {
  id: number
  name: string
  price: number
}

// Componente memoizado
const ProductCard = memo(({
  item,
  onPress,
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

export default function OptimizacionRendimiento() {
  const [items, setItems] = useState<Item[]>([])
  const [useOptimized, setUseOptimized] = useState(true)

  // Generar datos de ejemplo
  const generateItems = useCallback(() => {
    const newItems: Item[] = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `Producto ${i + 1}`,
      price: Math.random() * 100,
    }))
    setItems(newItems)
  }, [])

  // Items ordenados (memoizado)
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => a.price - b.price)
  }, [items])

  const handleItemPress = useCallback((id: number) => {
    console.log('Item presionado:', id)
  }, [])

  const renderItem = useCallback(
    ({ item }: { item: Item }) => (
      <ProductCard item={item} onPress={handleItemPress} />
    ),
    [handleItemPress]
  )

  const keyExtractor = useCallback((item: Item) => item.id.toString(), [])

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text fontSize="$8" fontWeight="bold" color="$color" mb="$2">
        Optimización de Rendimiento
      </Text>

      {/* Introducción */}
      <Card elevate size="$4" p="$4" bg="$blue2">
        <YStack gap="$2">
          <Text fontSize="$5" fontWeight="600" color="$blue11">
            💡 Mejores Prácticas
          </Text>
          <Text fontSize="$4" color="$blue11" opacity={0.8}>
            Esta pantalla demuestra técnicas de optimización usando memo,
            useMemo, useCallback y FlatList optimizado.
          </Text>
        </YStack>
      </Card>

      {/* Controles */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <XStack jc="space-between" ai="center">
            <YStack flex={1}>
              <Text fontSize="$6" fontWeight="600" color="$color">
                Controles
              </Text>
              <Text fontSize="$4" color="$color" opacity={0.7}>
                {items.length} items generados
              </Text>
            </YStack>
            <Button onPress={generateItems}>
              Generar Items
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Lista Optimizada */}
      {items.length > 0 && (
        <Card elevate size="$4" p="$4">
          <YStack gap="$3" flex={1}>
            <XStack jc="space-between" ai="center">
              <Text fontSize="$6" fontWeight="600" color="$color">
                Lista de Productos Optimizada
              </Text>
              <Text fontSize="$4" color="$color" opacity={0.7}>
                {sortedItems.length} items
              </Text>
            </XStack>
            <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
              Usando FlatList con renderItem y keyExtractor memoizados
            </Text>
            <FlatList
              data={sortedItems}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              removeClippedSubviews
              maxToRenderPerBatch={10}
              windowSize={5}
              initialNumToRender={10}
              style={{ maxHeight: 400 }}
            />
          </YStack>
        </Card>
      )}

      {/* Técnicas de Optimización */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Técnicas Implementadas
          </Text>
          <YStack gap="$2">
            <XStack gap="$2" ai="center">
              <Text>✅</Text>
              <Text fontSize="$4" flex={1}>
                Componentes memoizados con React.memo
              </Text>
            </XStack>
            <XStack gap="$2" ai="center">
              <Text>✅</Text>
              <Text fontSize="$4" flex={1}>
                useMemo para cálculos costosos (ordenamiento)
              </Text>
            </XStack>
            <XStack gap="$2" ai="center">
              <Text>✅</Text>
              <Text fontSize="$4" flex={1}>
                useCallback para funciones pasadas como props
              </Text>
            </XStack>
            <XStack gap="$2" ai="center">
              <Text>✅</Text>
              <Text fontSize="$4" flex={1}>
                FlatList con props de optimización
              </Text>
            </XStack>
            <XStack gap="$2" ai="center">
              <Text>✅</Text>
              <Text fontSize="$4" flex={1}>
                Tokens en lugar de valores hardcodeados
              </Text>
            </XStack>
          </YStack>
        </YStack>
      </Card>

      {/* Comparación */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Comparación de Rendimiento
          </Text>
          <YStack gap="$2" p="$3" bg="$gray3" br="$3">
            <Text fontSize="$4" color="$color">
              <Text fontWeight="600">Sin optimización:</Text> Re-renderiza
              todos los componentes en cada cambio
            </Text>
            <Text fontSize="$4" color="$color" mt="$2">
              <Text fontWeight="600">Con optimización:</Text> Solo re-renderiza
              componentes que realmente cambiaron
            </Text>
          </YStack>
        </YStack>
      </Card>

      {/* Checklist */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Checklist de Optimización
          </Text>
          <YStack gap="$2">
            {[
              'Usar tokens en lugar de valores hardcodeados',
              'Memoizar componentes pesados',
              'Evitar crear objetos/arrays nuevos en props',
              'Usar useMemo para cálculos costosos',
              'Usar useCallback para funciones como props',
              'Optimizar listas con FlatList',
              'Minimizar animaciones en listas largas',
            ].map((item, i) => (
              <XStack key={i} gap="$2" ai="center">
                <Text>☑️</Text>
                <Text fontSize="$4" flex={1}>
                  {item}
                </Text>
              </XStack>
            ))}
          </YStack>
        </YStack>
      </Card>
    </YStack>
  )
}

