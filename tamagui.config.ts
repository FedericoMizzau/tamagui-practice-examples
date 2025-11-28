import { createTamagui } from 'tamagui'
import { config } from '@tamagui/config/v3'

const tamaguiConfig = createTamagui({
  ...config,
  themes: {
    light: {
      ...config.themes.light,
      background: '#ffffff',
      backgroundHover: '#f5f5f5',
      backgroundPress: '#e0e0e0',
      backgroundFocus: '#e8e8e8',
      color: '#000000',
      colorHover: '#333333',
      colorPress: '#666666',
      borderColor: '#e0e0e0',
      placeholderColor: '#999999',
    },
    dark: {
      ...config.themes.dark,
      background: '#1a1a1a',
      backgroundHover: '#2a2a2a',
      backgroundPress: '#3a3a3a',
      backgroundFocus: '#2f2f2f',
      color: '#ffffff',
      colorHover: '#e0e0e0',
      colorPress: '#b0b0b0',
      borderColor: '#404040',
      placeholderColor: '#666666',
    },
  },
  shorthands: {
    ...config.shorthands,
    bg: 'backgroundColor',
    fg: 'color',
    p: 'padding',
    px: 'paddingHorizontal',
    py: 'paddingVertical',
    pt: 'paddingTop',
    pb: 'paddingBottom',
    pl: 'paddingLeft',
    pr: 'paddingRight',
    m: 'margin',
    mx: 'marginHorizontal',
    my: 'marginVertical',
    mt: 'marginTop',
    mb: 'marginBottom',
    ml: 'marginLeft',
    mr: 'marginRight',
    w: 'width',
    h: 'height',
    minW: 'minWidth',
    minH: 'minHeight',
    maxW: 'maxWidth',
    maxH: 'maxHeight',
  },
})

export type AppConfig = typeof tamaguiConfig

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default tamaguiConfig

