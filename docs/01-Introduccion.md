# Introducción a Tamagui

## ¿Qué es Tamagui?

Tamagui es una biblioteca de componentes y herramientas para React Native que proporciona un sistema completo de diseño, estilos y componentes optimizados. A diferencia de otras bibliotecas de UI, Tamagui está diseñado específicamente para React Native y ofrece características únicas que mejoran significativamente el desarrollo y el rendimiento.

## Características Principales

### 1. **Sistema de Tokens**
Tamagui utiliza un sistema de tokens que permite definir valores de diseño reutilizables (colores, espaciados, tipografías, etc.) de manera centralizada.

### 2. **Componentes Optimizados**
Todos los componentes están optimizados para React Native, utilizando técnicas avanzadas como la extracción estática de estilos y la compilación en tiempo de ejecución.

### 3. **Sistema de Temas**
Soporte nativo para temas claros y oscuros con transiciones suaves entre ellos.

### 4. **Variantes de Componentes**
Los componentes pueden tener múltiples variantes (tamaño, estilo, estado) que se pueden combinar fácilmente.

### 5. **Shorthands (Atajos)**
Propiedades abreviadas para escribir código más limpio y legible (ej: `bg` en lugar de `backgroundColor`).

### 6. **Animaciones**
Sistema de animaciones integrado basado en `react-native-reanimated` con una API simple y declarativa.

### 7. **Responsive Design**
Soporte para diseños adaptativos que responden a diferentes tamaños de pantalla.

## Ventajas sobre otras soluciones

- **Rendimiento**: Optimizaciones automáticas que reducen el overhead de JavaScript
- **TypeScript**: Soporte completo con tipos estrictos
- **DX (Developer Experience)**: API intuitiva y consistente
- **Flexibilidad**: Fácil de personalizar y extender

## Instalación

```bash
npm install tamagui @tamagui/core @tamagui/config
npm install react-native-reanimated react-native-safe-area-context
```

## Configuración Básica

Tamagui requiere una configuración inicial en `tamagui.config.ts`:

```typescript
import { createTamagui } from 'tamagui'
import { config } from '@tamagui/config/v3'

const tamaguiConfig = createTamagui({
  ...config,
  themes: {
    light: { /* tus temas */ },
    dark: { /* tus temas */ },
  },
})

export default tamaguiConfig
```

## Uso Básico

```tsx
import { TamaguiProvider, View, Text, Button } from 'tamagui'
import config from './tamagui.config'

export default function App() {
  return (
    <TamaguiProvider config={config}>
      <View flex={1} bg="$background" ai="center" jc="center">
        <Text fontSize={24} color="$color">
          ¡Hola Tamagui!
        </Text>
        <Button onPress={() => alert('Presionado')}>
          Presióname
        </Button>
      </View>
    </TamaguiProvider>
  )
}
```

## Próximos Pasos

- [Componentes Básicos](./02-Componentes-Basicos.md)
- [Sistema de Temas](./03-Temas-y-Estilos.md)
- [Variantes y Props](./04-Variantes-y-Props.md)
- [Animaciones](./05-Animaciones.md)
- [Responsive Design](./06-Responsive-Design.md)

