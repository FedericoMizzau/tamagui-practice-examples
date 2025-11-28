# Sistema de Temas y Estilos en Tamagui

Tamagui proporciona un sistema robusto de temas que permite crear aplicaciones con soporte para modo claro y oscuro, así como temas personalizados.

## Conceptos Fundamentales

### Tokens

Los tokens son valores de diseño reutilizables que se definen en la configuración. Tamagui incluye tokens predefinidos para:

- **Colores**: `$blue1` a `$blue12`, `$red1` a `$red12`, etc.
- **Espaciado**: `$0.5`, `$1`, `$2`, `$3`, `$4`, etc.
- **Tipografía**: `$1` a `$15` para tamaños de fuente
- **Bordes**: `$0`, `$1`, `$2`, `$4`, etc. para border radius

### Temas

Los temas son colecciones de tokens que definen la apariencia de tu aplicación. Tamagui soporta múltiples temas y permite cambiar entre ellos dinámicamente.

## Configuración de Temas

En `tamagui.config.ts`:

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
      // Puedes agregar colores personalizados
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
    // Puedes crear temas personalizados
    blue: {
      background: '#E3F2FD',
      color: '#1565C0',
      primary: '#1976D2',
    },
  },
})
```

## Uso de Temas en Componentes

### Acceso a Valores del Tema

Usa el prefijo `$` para acceder a valores del tema:

```tsx
import { View, Text } from 'tamagui'

<View bg="$background" p="$4">
  <Text color="$color" fontSize="$6">
    Este texto usa el color del tema
  </Text>
  <Text color="$primary">
    Color primario personalizado
  </Text>
</View>
```

### Cambio Dinámico de Tema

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
      Cambiar a {isDark ? 'Claro' : 'Oscuro'}
    </Button>
  )
}
```

## Estados de Interacción

Tamagui proporciona estados automáticos para interacciones:

- `backgroundHover`: Color de fondo al pasar el mouse (web)
- `backgroundPress`: Color de fondo al presionar
- `backgroundFocus`: Color de fondo al enfocar
- `colorHover`, `colorPress`, `colorFocus`: Similar para el color del texto

```tsx
<Button 
  bg="$background"
  hoverStyle={{ bg: '$backgroundHover' }}
  pressStyle={{ bg: '$backgroundPress' }}
  focusStyle={{ bg: '$backgroundFocus' }}
>
  Botón con estados
</Button>
```

## Uso de Tokens de Espaciado

```tsx
import { YStack, View } from 'tamagui'

// Usando tokens de espaciado
<YStack gap="$4" p="$4">
  <View p="$2">Padding pequeño</View>
  <View p="$4">Padding mediano</View>
  <View p="$6">Padding grande</View>
</YStack>

// Espaciado horizontal y vertical
<View px="$4" py="$2">
  Padding horizontal y vertical
</View>
```

## Tokens de Color

Tamagui incluye una paleta completa de colores con 12 niveles de intensidad:

```tsx
import { View, Text } from 'tamagui'

// Escala de azules (1 = más claro, 12 = más oscuro)
<View bg="$blue1">Muy claro</View>
<View bg="$blue5">Medio</View>
<View bg="$blue10">Oscuro</View>
<View bg="$blue12">Muy oscuro</View>

// Otros colores disponibles
<View bg="$red5" />
<View bg="$green5" />
<View bg="$yellow5" />
<View bg="$purple5" />
```

## Estilos Condicionales

Puedes aplicar estilos basados en el tema actual:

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
        Contenido adaptativo
      </Text>
    </View>
  )
}
```

## Creación de Componentes Temáticos

Puedes crear componentes que automáticamente se adapten al tema:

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

// Uso
<ThemedCard elevated>
  <ThemedText variant="title">Título</ThemedText>
  <ThemedText variant="body">Cuerpo del texto</ThemedText>
</ThemedCard>
```

## Ejemplo Completo: Pantalla con Tema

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
          Configuración de Tema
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
            Tema Actual: {themeName}
          </Text>
          <Text color="$color" opacity={0.7}>
            Este contenido se adapta automáticamente al tema seleccionado.
          </Text>
        </YStack>
      </Card>

      <YStack gap="$2">
        <View bg="$blue5" p="$3" br="$3">
          <Text color="$blue11">Color azul claro</Text>
        </View>
        <View bg="$red5" p="$3" br="$3">
          <Text color="$red11">Color rojo claro</Text>
        </View>
        <View bg="$green5" p="$3" br="$3">
          <Text color="$green11">Color verde claro</Text>
        </View>
      </YStack>
    </YStack>
  )
}
```

## Mejores Prácticas

1. **Usa tokens siempre que sea posible**: En lugar de valores hardcodeados, usa tokens del tema
2. **Define colores personalizados en el tema**: No uses colores hexadecimales directamente
3. **Aprovecha los estados automáticos**: Usa `backgroundHover`, `backgroundPress`, etc.
4. **Mantén consistencia**: Usa la misma escala de tokens en toda la aplicación
5. **Prueba ambos temas**: Asegúrate de que tu UI se vea bien en modo claro y oscuro

## Próximos Pasos

- [Variantes y Props](./04-Variantes-y-Props.md)
- [Animaciones](./05-Animaciones.md)

