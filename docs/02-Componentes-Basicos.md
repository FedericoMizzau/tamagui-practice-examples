# Componentes Básicos de Tamagui

Tamagui proporciona una amplia gama de componentes preconstruidos que están optimizados para React Native. Todos los componentes siguen una API consistente y soportan las mismas propiedades de estilo.

## Componentes Principales

### View

El componente `View` es el contenedor básico, similar al `View` de React Native pero con superpoderes adicionales.

```tsx
import { View } from 'tamagui'

// Uso básico
<View bg="$background" p={16} borderRadius={8}>
  Contenido
</View>

// Con shorthands
<View bg="$blue5" p="$4" m="$2" br="$4">
  Contenido con espaciado usando tokens
</View>
```

### Text

Componente de texto con soporte para estilos avanzados y tokens.

```tsx
import { Text } from 'tamagui'

// Texto básico
<Text color="$color" fontSize={16}>
  Texto normal
</Text>

// Texto con estilos
<Text 
  fontSize={24} 
  fontWeight="bold" 
  color="$blue10"
  textAlign="center"
>
  Título
</Text>

// Usando tokens de tamaño
<Text fontSize="$6" lineHeight="$6">
  Texto con tamaño de token
</Text>
```

### Button

Botones con múltiples variantes y estados.

```tsx
import { Button } from 'tamagui'

// Botón básico
<Button onPress={() => console.log('Presionado')}>
  Presióname
</Button>

// Botón con variantes
<Button 
  size="$4" 
  theme="blue"
  variant="outlined"
  onPress={handlePress}
>
  Botón Estilizado
</Button>

// Botón deshabilitado
<Button disabled onPress={handlePress}>
  Deshabilitado
</Button>

// Botón con icono
<Button icon={Check} onPress={handlePress}>
  Con Icono
</Button>
```

### Input

Campo de entrada de texto con estilos consistentes.

```tsx
import { Input } from 'tamagui'

// Input básico
<Input 
  placeholder="Escribe algo..."
  value={text}
  onChangeText={setText}
/>

// Input con estilos
<Input
  size="$4"
  borderWidth={1}
  borderColor="$borderColor"
  borderRadius="$4"
  placeholder="Email"
  keyboardType="email-address"
/>

// Input con label
<YStack gap="$2">
  <Text fontSize="$4" fontWeight="600">
    Email
  </Text>
  <Input placeholder="tu@email.com" />
</YStack>
```

### Stack Components (XStack, YStack, ZStack)

Componentes de layout que facilitan la organización del contenido.

#### YStack (Vertical Stack)

```tsx
import { YStack } from 'tamagui'

<YStack gap="$4" p="$4">
  <Text>Elemento 1</Text>
  <Text>Elemento 2</Text>
  <Text>Elemento 3</Text>
</YStack>
```

#### XStack (Horizontal Stack)

```tsx
import { XStack } from 'tamagui'

<XStack gap="$3" ai="center" jc="space-between">
  <Text>Izquierda</Text>
  <Text>Derecha</Text>
</XStack>
```

#### ZStack (Overlay Stack)

```tsx
import { ZStack } from 'tamagui'

<ZStack w={200} h={200}>
  <View bg="$blue5" w="100%" h="100%" />
  <Text pos="absolute" top={10} left={10}>
    Texto superpuesto
  </Text>
</ZStack>
```

### Card

Componente de tarjeta para contenedores con elevación.

```tsx
import { Card } from 'tamagui'

<Card 
  elevate 
  size="$4" 
  bordered 
  p="$4"
>
  <Card.Header>
    <Text fontSize="$6" fontWeight="bold">
      Título de la Tarjeta
    </Text>
  </Card.Header>
  <Card.Body>
    <Text>Contenido de la tarjeta</Text>
  </Card.Body>
  <Card.Footer>
    <Button>Acción</Button>
  </Card.Footer>
</Card>
```

### Separator

Línea divisoria para separar contenido.

```tsx
import { Separator } from 'tamagui'

<YStack>
  <Text>Arriba</Text>
  <Separator />
  <Text>Abajo</Text>
</YStack>
```

### Switch

Interruptor para valores booleanos.

```tsx
import { Switch } from 'tamagui'

<Switch 
  checked={isEnabled}
  onCheckedChange={setIsEnabled}
  size="$4"
/>
```

### Checkbox

Casilla de verificación.

```tsx
import { Checkbox } from 'tamagui'

<Checkbox 
  checked={isChecked}
  onCheckedChange={setIsChecked}
  size="$4"
/>
```

## Propiedades Comunes

Todos los componentes comparten propiedades comunes:

- **Estilos**: `bg`, `color`, `p`, `m`, `w`, `h`, etc.
- **Layout**: `flex`, `ai` (alignItems), `jc` (justifyContent), `fd` (flexDirection)
- **Posicionamiento**: `pos`, `top`, `left`, `right`, `bottom`
- **Bordes**: `borderWidth`, `borderColor`, `borderRadius` (`br`)
- **Sombra**: `elevate`, `shadowColor`, `shadowOffset`, etc.

## Ejemplo Completo

```tsx
import { YStack, XStack, Text, Button, Input, Card } from 'tamagui'

export function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <YStack flex={1} bg="$background" p="$4" gap="$4" ai="center" jc="center">
      <Card elevate size="$4" p="$4" w="100%" maxWidth={400}>
        <YStack gap="$4">
          <Text fontSize="$8" fontWeight="bold" ta="center">
            Iniciar Sesión
          </Text>
          
          <YStack gap="$2">
            <Text fontSize="$4">Email</Text>
            <Input
              placeholder="tu@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </YStack>
          
          <YStack gap="$2">
            <Text fontSize="$4">Contraseña</Text>
            <Input
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </YStack>
          
          <Button size="$4" theme="blue" onPress={handleLogin}>
            Iniciar Sesión
          </Button>
        </YStack>
      </Card>
    </YStack>
  )
}
```

## Próximos Pasos

- [Sistema de Temas](./03-Temas-y-Estilos.md)
- [Variantes y Props](./04-Variantes-y-Props.md)

