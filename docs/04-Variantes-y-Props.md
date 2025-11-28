# Variantes y Props en Tamagui

Una de las características más poderosas de Tamagui es su sistema de variantes, que permite crear componentes flexibles y reutilizables con múltiples opciones de estilo.

## ¿Qué son las Variantes?

Las variantes son diferentes "versiones" de un componente que puedes activar mediante props. Por ejemplo, un botón puede tener variantes de tamaño (`small`, `medium`, `large`) y estilo (`outlined`, `filled`, `ghost`).

## Variantes Predefinidas

Muchos componentes de Tamagui vienen con variantes predefinidas:

### Button - Variantes de Tamaño

```tsx
import { Button } from 'tamagui'

<Button size="$2">Pequeño</Button>
<Button size="$3">Mediano</Button>
<Button size="$4">Grande</Button>
<Button size="$5">Extra Grande</Button>
```

### Button - Variantes de Estilo

```tsx
<Button variant="outlined">Outlined</Button>
<Button variant="filled">Filled</Button>
<Button variant="ghost">Ghost</Button>
```

### Button - Variantes de Tema

```tsx
<Button theme="blue">Azul</Button>
<Button theme="red">Rojo</Button>
<Button theme="green">Verde</Button>
<Button theme="yellow">Amarillo</Button>
```

## Creación de Componentes con Variantes

Puedes crear tus propios componentes con variantes usando `styled`:

```tsx
import { styled, View, Text } from 'tamagui'

const CustomCard = styled(View, {
  bg: '$background',
  p: '$4',
  borderRadius: '$4',
  borderWidth: 1,
  borderColor: '$borderColor',
  
  // Variantes de tamaño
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
    
    // Variantes de estilo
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
    
    // Variantes de tema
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
  
  // Valores por defecto
  defaultVariants: {
    size: 'medium',
    variant: 'filled',
  },
})

// Uso
<CustomCard size="large" variant="elevated" color="blue">
  Contenido
</CustomCard>
```

## Variantes Booleanas

Las variantes booleanas son útiles para características on/off:

```tsx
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

// Uso
<Badge success>Éxito</Badge>
<Badge error>Error</Badge>
<Badge warning>Advertencia</Badge>
```

## Variantes Compuestas

Puedes combinar múltiples variantes:

```tsx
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
        fontSize: '$3',
      },
      medium: {
        p: '$4',
        fontSize: '$4',
      },
      large: {
        p: '$6',
        fontSize: '$5',
      },
    },
  },
  
  defaultVariants: {
    type: 'info',
    size: 'medium',
  },
})

// Uso combinado
<Alert type="success" size="large">
  Operación completada exitosamente
</Alert>
```

## Props Responsivas

Tamagui soporta props que cambian según el tamaño de pantalla:

```tsx
import { View, Text } from 'tamagui'

<View
  width="100%"
  $sm={{ width: '50%' }}
  $md={{ width: '33%' }}
  $lg={{ width: '25%' }}
>
  <Text
    fontSize={16}
    $sm={{ fontSize: 18 }}
    $md={{ fontSize: 20 }}
    $lg={{ fontSize: 24 }}
  >
    Texto responsivo
  </Text>
</View>
```

## Props Condicionales

Puedes usar funciones para props condicionales:

```tsx
const DynamicButton = styled(Button, {
  variants: {
    loading: {
      true: {
        opacity: 0.6,
        pointerEvents: 'none',
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        pointerEvents: 'none',
      },
    },
  },
})

// Uso
<DynamicButton loading={isLoading} disabled={!isValid}>
  Enviar
</DynamicButton>
```

## Ejemplo Completo: Componente de Avatar

```tsx
import { styled, View, Text } from 'tamagui'

const AvatarContainer = styled(View, {
  borderRadius: '$10',
  ai: 'center',
  jc: 'center',
  bg: '$gray5',
  
  variants: {
    size: {
      small: {
        width: 32,
        height: 32,
      },
      medium: {
        width: 48,
        height: 48,
      },
      large: {
        width: 64,
        height: 64,
      },
      xl: {
        width: 96,
        height: 96,
      },
    },
    shape: {
      circle: {
        borderRadius: '$10',
      },
      rounded: {
        borderRadius: '$4',
      },
      square: {
        borderRadius: 0,
      },
    },
    status: {
      online: {
        borderWidth: 2,
        borderColor: '$green9',
      },
      offline: {
        borderWidth: 2,
        borderColor: '$gray8',
      },
      away: {
        borderWidth: 2,
        borderColor: '$yellow9',
      },
    },
  },
  
  defaultVariants: {
    size: 'medium',
    shape: 'circle',
  },
})

const AvatarText = styled(Text, {
  color: '$color',
  fontWeight: '600',
  
  variants: {
    size: {
      small: { fontSize: '$2' },
      medium: { fontSize: '$3' },
      large: { fontSize: '$4' },
      xl: { fontSize: '$6' },
    },
  },
})

export function Avatar({ 
  name, 
  size = 'medium', 
  shape = 'circle',
  status 
}: {
  name: string
  size?: 'small' | 'medium' | 'large' | 'xl'
  shape?: 'circle' | 'rounded' | 'square'
  status?: 'online' | 'offline' | 'away'
}) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <AvatarContainer size={size} shape={shape} status={status}>
      <AvatarText size={size}>{initials}</AvatarText>
    </AvatarContainer>
  )
}

// Uso
<Avatar name="Juan Pérez" size="large" shape="circle" status="online" />
```

## Mejores Prácticas

1. **Usa variantes en lugar de múltiples componentes**: Crea un componente con variantes en lugar de varios componentes similares
2. **Define valores por defecto**: Usa `defaultVariants` para establecer valores predeterminados
3. **Nombra variantes descriptivamente**: Usa nombres claros como `size`, `variant`, `color`
4. **Combina variantes lógicamente**: Asegúrate de que las combinaciones de variantes tengan sentido
5. **Documenta tus variantes**: Comenta qué hace cada variante en tu código

## Próximos Pasos

- [Animaciones](./05-Animaciones.md)
- [Responsive Design](./06-Responsive-Design.md)

