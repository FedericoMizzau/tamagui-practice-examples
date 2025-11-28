# Basic Components in Tamagui

Tamagui provides a wide range of pre-built components that are optimized for React Native. All components follow a consistent API and support the same style properties.

## Main Components

### View

The `View` component is the basic container, similar to React Native's `View` but with additional superpowers.

```tsx
import { View } from 'tamagui'

// Basic usage
<View bg="$background" p={16} borderRadius={8}>
  Content
</View>

// With shorthands
<View bg="$blue5" p="$4" m="$2" br="$4">
  Content with spacing using tokens
</View>
```

### Text

Text component with support for advanced styles and tokens.

```tsx
import { Text } from 'tamagui'

// Basic text
<Text color="$color" fontSize={16}>
  Normal text
</Text>

// Text with styles
<Text 
  fontSize={24} 
  fontWeight="bold" 
  color="$blue10"
  textAlign="center"
>
  Title
</Text>

// Using size tokens
<Text fontSize="$6" lineHeight="$6">
  Text with token size
</Text>
```

### Button

Buttons with multiple variants and states.

```tsx
import { Button } from 'tamagui'

// Basic button
<Button onPress={() => console.log('Pressed')}>
  Press Me
</Button>

// Button with variants
<Button 
  size="$4" 
  theme="blue"
  variant="outlined"
  onPress={handlePress}
>
  Styled Button
</Button>

// Disabled button
<Button disabled onPress={handlePress}>
  Disabled
</Button>

// Button with icon
<Button icon={Check} onPress={handlePress}>
  With Icon
</Button>
```

### Input

Text input field with consistent styles.

```tsx
import { Input } from 'tamagui'

// Basic input
<Input 
  placeholder="Type something..."
  value={text}
  onChangeText={setText}
/>

// Input with styles
<Input
  size="$4"
  borderWidth={1}
  borderColor="$borderColor"
  borderRadius="$4"
  placeholder="Email"
  keyboardType="email-address"
/>

// Input with label
<YStack gap="$2">
  <Text fontSize="$4" fontWeight="600">
    Email
  </Text>
  <Input placeholder="your@email.com" />
</YStack>
```

### Stack Components (XStack, YStack, ZStack)

Layout components that facilitate content organization.

#### YStack (Vertical Stack)

```tsx
import { YStack } from 'tamagui'

<YStack gap="$4" p="$4">
  <Text>Item 1</Text>
  <Text>Item 2</Text>
  <Text>Item 3</Text>
</YStack>
```

#### XStack (Horizontal Stack)

```tsx
import { XStack } from 'tamagui'

<XStack gap="$3" ai="center" jc="space-between">
  <Text>Left</Text>
  <Text>Right</Text>
</XStack>
```

#### ZStack (Overlay Stack)

```tsx
import { ZStack } from 'tamagui'

<ZStack w={200} h={200}>
  <View bg="$blue5" w="100%" h="100%" />
  <Text pos="absolute" top={10} left={10}>
    Overlaid text
  </Text>
</ZStack>
```

### Card

Card component for containers with elevation.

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
      Card Title
    </Text>
  </Card.Header>
  <Card.Body>
    <Text>Card content</Text>
  </Card.Body>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

### Separator

Divider line to separate content.

```tsx
import { Separator } from 'tamagui'

<YStack>
  <Text>Above</Text>
  <Separator />
  <Text>Below</Text>
</YStack>
```

### Switch

Toggle switch for boolean values.

```tsx
import { Switch } from 'tamagui'

<Switch 
  checked={isEnabled}
  onCheckedChange={setIsEnabled}
  size="$4"
/>
```

### Checkbox

Checkbox for boolean values.

```tsx
import { Checkbox } from 'tamagui'

<Checkbox 
  checked={isChecked}
  onCheckedChange={setIsChecked}
  size="$4"
/>
```

## Common Properties

All components share common properties:

- **Styles**: `bg`, `color`, `p`, `m`, `w`, `h`, etc.
- **Layout**: `flex`, `ai` (alignItems), `jc` (justifyContent), `fd` (flexDirection)
- **Positioning**: `pos`, `top`, `left`, `right`, `bottom`
- **Borders**: `borderWidth`, `borderColor`, `borderRadius` (`br`)
- **Shadow**: `elevate`, `shadowColor`, `shadowOffset`, etc.

## Complete Example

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
            Sign In
          </Text>
          
          <YStack gap="$2">
            <Text fontSize="$4">Email</Text>
            <Input
              placeholder="your@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </YStack>
          
          <YStack gap="$2">
            <Text fontSize="$4">Password</Text>
            <Input
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </YStack>
          
          <Button size="$4" theme="blue" onPress={handleLogin}>
            Sign In
          </Button>
        </YStack>
      </Card>
    </YStack>
  )
}
```

## Next Steps

- [Theme System](./03-Themes-and-Styles.md)
- [Variants and Props](./04-Variants-and-Props.md)

