import React, { useState, useEffect } from 'react'
import { YStack, XStack, Text, Button, Card, View } from 'tamagui'
import { AnimatePresence } from 'tamagui'
import Animated, {
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated'

export default function Animaciones() {
  const [visible, setVisible] = useState(true)
  const [expanded, setExpanded] = useState(false)
  const [progress, setProgress] = useState(0)

  // Animación de número
  const scale = useSharedValue(1)

  useEffect(() => {
    scale.value = withRepeat(
      withSpring(expanded ? 1.2 : 1, { damping: 10 }),
      -1,
      true
    )
  }, [expanded])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  // Progress bar
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 1) return 0
        return prev + 0.02
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress * 100}%`,
  }))

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text fontSize="$8" fontWeight="bold" color="$color" mb="$2">
        Animaciones
      </Text>

      {/* Fade In/Out */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Fade In/Out
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Animación de entrada y salida con AnimatePresence
          </Text>
          <AnimatePresence>
            {visible && (
              <View
                key="box"
                animation="bouncy"
                enterStyle={{ opacity: 0, scale: 0.5, y: -20 }}
                exitStyle={{ opacity: 0, scale: 0.5, y: 20 }}
                opacity={1}
                scale={1}
                y={0}
                bg="$blue5"
                p="$4"
                borderRadius="$4"
              >
                <Text color="$blue11" fontSize="$5">
                  Contenido Animado
                </Text>
              </View>
            )}
          </AnimatePresence>
          <Button onPress={() => setVisible(!visible)}>
            {visible ? 'Ocultar' : 'Mostrar'}
          </Button>
        </YStack>
      </Card>

      {/* Scale Animation */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Animación de Escala
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Botón con animación de escala al presionar
          </Text>
          <XStack gap="$3" ai="center">
            <Animated.View style={animatedStyle}>
              <View
                bg="$green5"
                width={expanded ? 120 : 80}
                height={expanded ? 120 : 80}
                borderRadius="$4"
                ai="center"
                jc="center"
              >
                <Text color="$green11" fontSize="$4" fontWeight="600">
                  {expanded ? 'Grande' : 'Pequeño'}
                </Text>
              </View>
            </Animated.View>
            <Button onPress={() => setExpanded(!expanded)}>
              {expanded ? 'Contraer' : 'Expandir'}
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Hover y Press Animations */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Animaciones de Interacción
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Animaciones automáticas en hover y press
          </Text>
          <XStack gap="$3" flexWrap="wrap">
            <Button
              scale={1}
              hoverStyle={{ scale: 1.05 }}
              pressStyle={{ scale: 0.95 }}
              animation="bouncy"
            >
              Bouncy
            </Button>
            <Card
              scale={1}
              hoverStyle={{ scale: 1.02 }}
              pressStyle={{ scale: 0.98 }}
              animation="quick"
              elevate
              p="$4"
            >
              <Text>Tarjeta Animada</Text>
            </Card>
          </XStack>
        </YStack>
      </Card>

      {/* Tipos de Animación */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Tipos de Animación
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Diferentes estilos de animación predefinidos
          </Text>
          <YStack gap="$2">
            {(['quick', 'smooth', 'bouncy', 'slow'] as const).map(type => (
              <View
                key={type}
                animation={type}
                bg="$purple5"
                p="$3"
                br="$3"
                opacity={1}
                x={0}
                enterStyle={{ opacity: 0, x: -20 }}
              >
                <Text color="$purple11">Animación: {type}</Text>
              </View>
            ))}
          </YStack>
        </YStack>
      </Card>

      {/* Progress Bar */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Progress Bar Animada
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Barra de progreso con animación suave
          </Text>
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
                progressStyle,
              ]}
            />
          </View>
          <Text fontSize="$3" opacity={0.7} ta="center">
            {Math.round(progress * 100)}%
          </Text>
        </YStack>
      </Card>

      {/* Lista Animada */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Lista Animada
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Items con animación de entrada
          </Text>
          <AnimatedListExample />
        </YStack>
      </Card>
    </YStack>
  )
}

function AnimatedListExample() {
  const [items, setItems] = useState([1, 2, 3])

  const addItem = () => {
    setItems([...items, items.length + 1])
  }

  const removeItem = (id: number) => {
    setItems(items.filter(item => item !== id))
  }

  return (
    <YStack gap="$3">
      <Button size="$3" onPress={addItem}>
        Agregar Item
      </Button>
      <AnimatePresence>
        {items.map((item, index) => (
          <XStack
            key={item}
            animation="bouncy"
            enterStyle={{ opacity: 0, x: -20 }}
            exitStyle={{ opacity: 0, x: 20 }}
            opacity={1}
            x={0}
            bg="$blue5"
            p="$3"
            borderRadius="$3"
            jc="space-between"
            ai="center"
          >
            <Text color="$blue11">Item {item}</Text>
            <Button
              size="$2"
              theme="red"
              onPress={() => removeItem(item)}
            >
              Eliminar
            </Button>
          </XStack>
        ))}
      </AnimatePresence>
    </YStack>
  )
}

