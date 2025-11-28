# Tamagui Practice Examples

Complete example application with React Native and Tamagui designed to learn the main features of the framework. This project includes detailed documentation and practical examples of each functionality.

## 📋 Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Running the App](#running-the-app)
- [Main Features](#main-features)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

This project demonstrates the following main features of Tamagui:

- ✅ **Basic Components**: View, Text, Button, Input, Card, Stacks, etc.
- ✅ **Theme System**: Support for light/dark themes with tokens
- ✅ **Variants and Props**: Flexible components with multiple variants
- ✅ **Animations**: Animation system based on react-native-reanimated
- ✅ **Responsive Design**: Adaptive layouts for different screen sizes
- ✅ **Performance Optimization**: Best practices and optimization techniques

## 📱 Prerequisites

Before starting, make sure you have installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn**
- **React Native CLI** or **Expo CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)

## 🚀 Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd tamagui-practice-examples
```

2. **Install dependencies**:
```bash
npm install
# or
yarn install
```

3. **Install iOS dependencies** (macOS only):
```bash
cd ios && pod install && cd ..
```

4. **Set up the development environment**:
   - For Android: Make sure you have an Android emulator configured
   - For iOS: Make sure you have Xcode and a simulator configured

## 📁 Project Structure

```
tamagui-practice-examples/
├── docs/                          # Detailed documentation
│   ├── en/                        # English documentation
│   │   ├── 01-Introduction.md
│   │   ├── 02-Basic-Components.md
│   │   ├── 03-Themes-and-Styles.md
│   │   ├── 04-Variants-and-Props.md
│   │   ├── 05-Animations.md
│   │   ├── 06-Responsive-Design.md
│   │   └── 07-Performance-Optimization.md
│   ├── 01-Introduccion.md         # Spanish documentation
│   ├── 02-Componentes-Basicos.md
│   ├── 03-Temas-y-Estilos.md
│   ├── 04-Variantes-y-Props.md
│   ├── 05-Animaciones.md
│   ├── 06-Responsive-Design.md
│   └── 07-Optimizacion-Rendimiento.md
├── src/
│   ├── App.tsx                    # Main component
│   ├── navigation/
│   │   └── MainNavigator.tsx      # Main navigation
│   └── screens/                   # Example screens
│       ├── ComponentesBasicos.tsx
│       ├── TemasYEstilos.tsx
│       ├── VariantesYProps.tsx
│       ├── Animaciones.tsx
│       ├── ResponsiveDesign.tsx
│       └── OptimizacionRendimiento.tsx
├── tamagui.config.ts              # Tamagui configuration
├── package.json
├── tsconfig.json
├── babel.config.js
└── README.md
```

## 📚 Documentation

Complete documentation is available in the `docs/` folder. Each document includes:

- Theoretical explanation of the feature
- Practical code examples
- Best practices
- Common use cases

### Available Documents

**English Documentation** (`docs/en/`):
1. **[Introduction](./docs/en/01-Introduction.md)**: Overview of Tamagui and its main features
2. **[Basic Components](./docs/en/02-Basic-Components.md)**: Complete guide to fundamental components
3. **[Themes and Styles](./docs/en/03-Themes-and-Styles.md)**: Theme system, tokens, and styles
4. **[Variants and Props](./docs/en/04-Variants-and-Props.md)**: Creating flexible components with variants
5. **[Animations](./docs/en/05-Animations.md)**: Animation system and transitions
6. **[Responsive Design](./docs/en/06-Responsive-Design.md)**: Adaptive layouts for different screens
7. **[Performance Optimization](./docs/en/07-Performance-Optimization.md)**: Performance best practices

**Spanish Documentation** (`docs/`):
1. **[Introducción](./docs/01-Introduccion.md)**: Visión general de Tamagui y sus características principales
2. **[Componentes Básicos](./docs/02-Componentes-Basicos.md)**: Guía completa de los componentes fundamentales
3. **[Temas y Estilos](./docs/03-Temas-y-Estilos.md)**: Sistema de temas, tokens y estilos
4. **[Variantes y Props](./docs/04-Variantes-y-Props.md)**: Creación de componentes flexibles con variantes
5. **[Animaciones](./docs/05-Animaciones.md)**: Sistema de animaciones y transiciones
6. **[Responsive Design](./docs/06-Responsive-Design.md)**: Diseños adaptativos para diferentes pantallas
7. **[Optimización de Rendimiento](./docs/07-Optimizacion-Rendimiento.md)**: Mejores prácticas de rendimiento

## 🏃 Running the App

### Android

```bash
npm run android
# or
yarn android
```

### iOS

```bash
npm run ios
# or
yarn ios
```

### Metro Bundler

To start the development server:

```bash
npm start
# or
yarn start
```

## 🎯 Main Features

### 1. Basic Components

Explore Tamagui's fundamental components:
- View, Text, Button, Input
- Card, Separator
- Stack components (YStack, XStack, ZStack)
- Switch, Checkbox

### 2. Theme System

- Dynamic switching between light and dark themes
- Color, spacing, and typography tokens
- Shorthands for cleaner code
- Automatic interaction states

### 3. Variants and Props

- Components with multiple variants
- Boolean and composite variants
- Responsive props
- Custom components with styled

### 4. Animations

- Enter/exit animations
- Interaction animations (hover, press)
- Predefined animation types
- Custom animations with react-native-reanimated

### 5. Responsive Design

- Predefined breakpoints
- Responsive props
- Adaptive layout
- Conditional components based on screen size

### 6. Performance Optimization

- Using React.memo
- useMemo and useCallback
- List optimization with FlatList
- Performance best practices

## 🛠 Technologies Used

- **React Native**: Framework for mobile development
- **Tamagui**: Component and style library
- **TypeScript**: Static typing
- **React Native Reanimated**: Native animations
- **React Native Safe Area Context**: Safe area handling

## 📖 Using the Application

1. **Navigation**: Use the buttons at the top to navigate between different sections
2. **Theme Toggle**: Press the sun/moon button in the header to switch between light and dark themes
3. **Exploration**: Each screen contains interactive examples you can try
4. **Code**: Review the source code in `src/screens/` to see the implementation

## 💡 Tips for Developers with React Native Experience

If you already have experience with React Native, here are some key differences in Tamagui:

1. **Shorthands**: Tamagui uses abbreviated properties (`bg`, `p`, `m`, etc.) instead of `style`
2. **Tokens**: Use theme tokens (`$blue5`, `$4`, etc.) instead of hardcoded values
3. **Variants**: Components can have multiple variants that combine easily
4. **Themes**: The theme system is more robust and allows dynamic changes
5. **Optimization**: Tamagui automatically optimizes styles at compile time

## 🐛 Troubleshooting

### Error: "Cannot find module 'tamagui'"
```bash
npm install tamagui @tamagui/core @tamagui/config
```

### Error with react-native-reanimated
Make sure the babel plugin is correctly configured in `babel.config.js`

### Theme issues
Verify that `TamaguiProvider` is correctly wrapping your application

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Additional Notes

- This project is designed as learning material
- All examples are functional and can be modified
- Documentation is available in both English and Spanish
- Prior knowledge of React Native is assumed

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for more details.

## 🔗 Useful Links

- [Official Tamagui Documentation](https://tamagui.dev)
- [React Native Documentation](https://reactnative.dev)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)

## 👨‍💻 Author

Created as a learning project to explore Tamagui's capabilities in React Native.

---

**Enjoy learning Tamagui! 🚀**
