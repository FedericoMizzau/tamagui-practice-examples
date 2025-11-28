import React, { useState } from 'react'
import { YStack, XStack, Text, Button, Card, View } from 'tamagui'
import { styled } from 'tamagui'

// Componente con variantes personalizadas
const CustomCard = styled(Card, {
  p: '$4',
  borderRadius: '$4',
  borderWidth: 1,
  borderColor: '$borderColor',
  
  variants: {
    size: {
      small: {
        p: '$2',
        borderRadius: '$2',
      },
      medium: {
        p: '$4',
        borderRadius: '$4',
      },
      large: {
        p: '$6',
        borderRadius: '$6',
      },
    },
    variant: {
      outlined: {
        bg: 'transparent',
        borderWidth: 2,
      },
      filled: {
        bg: '$blue5',
        borderWidth: 0,
      },
      elevated: {
        bg: '$background',
        elevate: true,
        borderWidth: 0,
      },
    },
    color: {
      blue: {
        borderColor: '$blue8',
        bg: '$blue2',
      },
      red: {
        borderColor: '$red8',
        bg: '$red2',
      },
      green: {
        borderColor: '$green8',
        bg: '$green2',
      },
    },
  },
  
  defaultVariants: {
    size: 'medium',
    variant: 'filled',
  },
})

// Badge con variantes booleanas
const Badge = styled(Text, {
  fontSize: '$2',
  px: '$2',
  py: '$1',
  borderRadius: '$10',
  bg: '$gray5',
  color: '$gray11',
  
  variants: {
    success: {
      true: {
        bg: '$green5',
        color: '$green11',
      },
    },
    error: {
      true: {
        bg: '$red5',
        color: '$red11',
      },
    },
    warning: {
      true: {
        bg: '$yellow5',
        color: '$yellow11',
      },
    },
  },
})

// Alert con variantes compuestas
const Alert = styled(View, {
  p: '$4',
  borderRadius: '$4',
  borderWidth: 1,
  
  variants: {
    type: {
      info: {
        bg: '$blue2',
        borderColor: '$blue8',
      },
      success: {
        bg: '$green2',
        borderColor: '$green8',
      },
      warning: {
        bg: '$yellow2',
        borderColor: '$yellow8',
      },
      error: {
        bg: '$red2',
        borderColor: '$red8',
      },
    },
    size: {
      small: {
        p: '$2',
      },
      medium: {
        p: '$4',
      },
      large: {
        p: '$6',
      },
    },
  },
  
  defaultVariants: {
    type: 'info',
    size: 'medium',
  },
})

export default function VariantesYProps() {
  const [selectedSize, setSelectedSize] = useState<'small' | 'medium' | 'large'>('medium')
  const [selectedVariant, setSelectedVariant] = useState<'outlined' | 'filled' | 'elevated'>('filled')
  const [selectedColor, setSelectedColor] = useState<'blue' | 'red' | 'green'>('blue')

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text fontSize="$8" fontWeight="bold" color="$color" mb="$2">
        Variantes y Props
      </Text>

      {/* Variantes de Button */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Variantes Predefinidas de Button
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Botones con diferentes tamaños, estilos y temas
          </Text>
          
          <YStack gap="$3">
            <YStack gap="$2">
              <Text fontSize="$4" color="$color" opacity={0.7}>
                Tamaños
              </Text>
              <XStack gap="$2" flexWrap="wrap">
                <Button size="$2">Pequeño</Button>
                <Button size="$3">Mediano</Button>
                <Button size="$4">Grande</Button>
                <Button size="$5">Extra Grande</Button>
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Text fontSize="$4" color="$color" opacity={0.7}>
                Estilos
              </Text>
              <XStack gap="$2" flexWrap="wrap">
                <Button variant="outlined">Outlined</Button>
                <Button variant="filled">Filled</Button>
                <Button variant="ghost">Ghost</Button>
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Text fontSize="$4" color="$color" opacity={0.7}>
                Temas
              </Text>
              <XStack gap="$2" flexWrap="wrap">
                <Button theme="blue">Azul</Button>
                <Button theme="red">Rojo</Button>
                <Button theme="green">Verde</Button>
                <Button theme="yellow">Amarillo</Button>
              </XStack>
            </YStack>
          </YStack>
        </YStack>
      </Card>

      {/* CustomCard con Variantes */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Componente Personalizado con Variantes
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            CustomCard con variantes de tamaño, estilo y color
          </Text>

          {/* Controles */}
          <YStack gap="$3" p="$3" bg="$gray3" br="$3">
            <YStack gap="$2">
              <Text fontSize="$4" fontWeight="600">Tamaño:</Text>
              <XStack gap="$2">
                {(['small', 'medium', 'large'] as const).map(size => (
                  <Button
                    key={size}
                    size="$2"
                    variant={selectedSize === size ? 'outlined' : 'ghost'}
                    onPress={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Text fontSize="$4" fontWeight="600">Variante:</Text>
              <XStack gap="$2" flexWrap="wrap">
                {(['outlined', 'filled', 'elevated'] as const).map(variant => (
                  <Button
                    key={variant}
                    size="$2"
                    variant={selectedVariant === variant ? 'outlined' : 'ghost'}
                    onPress={() => setSelectedVariant(variant)}
                  >
                    {variant}
                  </Button>
                ))}
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Text fontSize="$4" fontWeight="600">Color:</Text>
              <XStack gap="$2">
                {(['blue', 'red', 'green'] as const).map(color => (
                  <Button
                    key={color}
                    size="$2"
                    variant={selectedColor === color ? 'outlined' : 'ghost'}
                    theme={color}
                    onPress={() => setSelectedColor(color)}
                  >
                    {color}
                  </Button>
                ))}
              </XStack>
            </YStack>
          </YStack>

          {/* Preview */}
          <CustomCard
            size={selectedSize}
            variant={selectedVariant}
            color={selectedColor}
          >
            <Text color="$color">
              Preview: {selectedSize} + {selectedVariant} + {selectedColor}
            </Text>
          </CustomCard>
        </YStack>
      </Card>

      {/* Badges con Variantes Booleanas */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Variantes Booleanas
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Badges que activan estilos con props booleanas
          </Text>
          <XStack gap="$2" flexWrap="wrap">
            <Badge>Default</Badge>
            <Badge success>Éxito</Badge>
            <Badge error>Error</Badge>
            <Badge warning>Advertencia</Badge>
          </XStack>
        </YStack>
      </Card>

      {/* Alert con Variantes Compuestas */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Variantes Compuestas
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Alert que combina múltiples variantes
          </Text>
          <YStack gap="$3">
            <Alert type="info" size="small">
              <Text color="$blue11">Información pequeña</Text>
            </Alert>
            <Alert type="success" size="medium">
              <Text color="$green11">Éxito mediano</Text>
            </Alert>
            <Alert type="warning" size="large">
              <Text color="$yellow11">Advertencia grande</Text>
            </Alert>
            <Alert type="error" size="medium">
              <Text color="$red11">Error mediano</Text>
            </Alert>
          </YStack>
        </YStack>
      </Card>

      {/* Ejemplo: Avatar Component */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Ejemplo: Avatar con Variantes
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Componente Avatar con variantes de tamaño, forma y estado
          </Text>
          <XStack gap="$3" flexWrap="wrap" ai="center">
            {(['small', 'medium', 'large'] as const).map(size => (
              <YStack key={size} ai="center" gap="$2">
                <View
                  bg="$blue5"
                  width={size === 'small' ? 32 : size === 'medium' ? 48 : 64}
                  height={size === 'small' ? 32 : size === 'medium' ? 48 : 64}
                  borderRadius="$10"
                  ai="center"
                  jc="center"
                  borderWidth={2}
                  borderColor="$blue9"
                >
                  <Text
                    color="$blue11"
                    fontSize={size === 'small' ? '$2' : size === 'medium' ? '$3' : '$4'}
                    fontWeight="600"
                  >
                    JD
                  </Text>
                </View>
                <Text fontSize="$2" opacity={0.7}>{size}</Text>
              </YStack>
            ))}
          </XStack>
        </YStack>
      </Card>
    </YStack>
  )
}

