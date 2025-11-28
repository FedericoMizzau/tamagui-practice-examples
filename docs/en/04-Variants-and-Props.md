# Variants and Props in Tamagui

One of Tamagui's most powerful features is its variant system, which allows you to create flexible and reusable components with multiple style options.

## What are Variants?

Variants are different "versions" of a component that you can activate through props. For example, a button can have size variants (`small`, `medium`, `large`) and style variants (`outlined`, `filled`, `ghost`).

## Predefined Variants

Many Tamagui components come with predefined variants:

### Button - Size Variants

```tsx
import { Button } from 'tamagui'

<Button size="$2">Small</Button>
<Button size="$3">Medium</Button>
<Button size="$4">Large</Button>
<Button size="$5">Extra Large</Button>
```

### Button - Style Variants

```tsx
<Button variant="outlined">Outlined</Button>
<Button variant="filled">Filled</Button>
<Button variant="ghost">Ghost</Button>
```

### Button - Theme Variants

```tsx
<Button theme="blue">Blue</Button>
<Button theme="red">Red</Button>
<Button theme="green">Green</Button>
<Button theme="yellow">Yellow</Button>
```

## Creating Components with Variants

You can create your own components with variants using `styled`:

```tsx
import { styled, View, Text } from 'tamagui'

const CustomCard = styled(View, {
  bg: '$background',
  p: '$4',
  borderRadius: '$4',
  borderWidth: 1,
  borderColor: '$borderColor',
  
  // Size variants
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
    
    // Style variants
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
    
    // Theme variants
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
  
  // Default values
  defaultVariants: {
    size: 'medium',
    variant: 'filled',
  },
})

// Usage
<CustomCard size="large" variant="elevated" color="blue">
  Content
</CustomCard>
```

## Boolean Variants

Boolean variants are useful for on/off features:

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

// Usage
<Badge success>Success</Badge>
<Badge error>Error</Badge>
<Badge warning>Warning</Badge>
```

## Composite Variants

You can combine multiple variants:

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

// Combined usage
<Alert type="success" size="large">
  Operation completed successfully
</Alert>
```

## Responsive Props

Tamagui supports props that change based on screen size:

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
    Responsive text
  </Text>
</View>
```

## Conditional Props

You can use functions for conditional props:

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

// Usage
<DynamicButton loading={isLoading} disabled={!isValid}>
  Submit
</DynamicButton>
```

## Complete Example: Avatar Component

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

// Usage
<Avatar name="John Doe" size="large" shape="circle" status="online" />
```

## Best Practices

1. **Use variants instead of multiple components**: Create one component with variants instead of several similar components
2. **Define default values**: Use `defaultVariants` to set default values
3. **Name variants descriptively**: Use clear names like `size`, `variant`, `color`
4. **Combine variants logically**: Make sure variant combinations make sense
5. **Document your variants**: Comment what each variant does in your code

## Next Steps

- [Animations](./05-Animations.md)
- [Responsive Design](./06-Responsive-Design.md)

