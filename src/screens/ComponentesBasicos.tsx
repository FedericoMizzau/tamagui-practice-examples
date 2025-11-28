import React, { useState } from 'react'
import {
  YStack,
  XStack,
  Text,
  Button,
  Input,
  Card,
  Separator,
  Switch,
  Checkbox,
  View,
} from 'tamagui'

export default function ComponentesBasicos() {
  const [inputValue, setInputValue] = useState('')
  const [switchValue, setSwitchValue] = useState(false)
  const [checkboxValue, setCheckboxValue] = useState(false)

  return (
    <YStack flex={1} p="$4" gap="$4">
      <Text fontSize="$8" fontWeight="bold" color="$color" mb="$2">
        Componentes Básicos
      </Text>

      {/* View y Text */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            View y Text
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Componentes fundamentales para layout y texto
          </Text>
          <View bg="$blue5" p="$4" borderRadius="$4">
            <Text color="$blue11" fontSize="$5">
              Contenedor con View y Text estilizado
            </Text>
          </View>
        </YStack>
      </Card>

      {/* Buttons */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Botones
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Diferentes variantes y tamaños de botones
          </Text>
          <XStack gap="$3" flexWrap="wrap">
            <Button size="$3" onPress={() => alert('Presionado!')}>
              Default
            </Button>
            <Button size="$3" variant="outlined" theme="blue">
              Outlined
            </Button>
            <Button size="$3" variant="ghost" theme="red">
              Ghost
            </Button>
            <Button size="$4" theme="green" disabled>
              Disabled
            </Button>
          </XStack>
          <XStack gap="$3" flexWrap="wrap" mt="$2">
            <Button size="$2" theme="blue">Pequeño</Button>
            <Button size="$3" theme="blue">Mediano</Button>
            <Button size="$4" theme="blue">Grande</Button>
            <Button size="$5" theme="blue">Extra Grande</Button>
          </XStack>
        </YStack>
      </Card>

      {/* Inputs */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Inputs
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            Campos de entrada de texto con diferentes configuraciones
          </Text>
          <YStack gap="$3">
            <YStack gap="$2">
              <Text fontSize="$4">Input básico</Text>
              <Input
                placeholder="Escribe algo..."
                value={inputValue}
                onChangeText={setInputValue}
              />
            </YStack>
            <YStack gap="$2">
              <Text fontSize="$4">Input con tipo email</Text>
              <Input
                placeholder="tu@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </YStack>
            <YStack gap="$2">
              <Text fontSize="$4">Input con contraseña</Text>
              <Input
                placeholder="Contraseña"
                secureTextEntry
              />
            </YStack>
          </YStack>
        </YStack>
      </Card>

      {/* Stacks */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Stacks (Layout)
          </Text>
          <Text fontSize="$4" color="$color" opacity={0.7} mb="$2">
            YStack (vertical), XStack (horizontal), ZStack (overlay)
          </Text>
          <YStack gap="$2">
            <Text fontSize="$4" color="$color" opacity={0.7}>
              YStack (Vertical)
            </Text>
            <YStack gap="$2" p="$3" bg="$gray3" borderRadius="$3">
              <View bg="$blue5" p="$2" br="$2">
                <Text color="$blue11">Item 1</Text>
              </View>
              <View bg="$green5" p="$2" br="$2">
                <Text color="$green11">Item 2</Text>
              </View>
              <View bg="$red5" p="$2" br="$2">
                <Text color="$red11">Item 3</Text>
              </View>
            </YStack>
          </YStack>
          <YStack gap="$2" mt="$3">
            <Text fontSize="$4" color="$color" opacity={0.7}>
              XStack (Horizontal)
            </Text>
            <XStack gap="$2" p="$3" bg="$gray3" borderRadius="$3">
              <View bg="$blue5" p="$2" br="$2" flex={1}>
                <Text color="$blue11" ta="center">Izq</Text>
              </View>
              <View bg="$green5" p="$2" br="$2" flex={1}>
                <Text color="$green11" ta="center">Centro</Text>
              </View>
              <View bg="$red5" p="$2" br="$2" flex={1}>
                <Text color="$red11" ta="center">Der</Text>
              </View>
            </XStack>
          </YStack>
        </YStack>
      </Card>

      {/* Separator */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Separator
          </Text>
          <YStack gap="$2">
            <Text>Arriba</Text>
            <Separator />
            <Text>Abajo</Text>
          </YStack>
        </YStack>
      </Card>

      {/* Switch y Checkbox */}
      <Card elevate size="$4" p="$4">
        <YStack gap="$3">
          <Text fontSize="$6" fontWeight="600" color="$color">
            Switch y Checkbox
          </Text>
          <XStack gap="$4" ai="center">
            <YStack gap="$2" ai="center">
              <Text fontSize="$4">Switch</Text>
              <Switch
                checked={switchValue}
                onCheckedChange={setSwitchValue}
                size="$4"
              />
              <Text fontSize="$3" opacity={0.7}>
                {switchValue ? 'Activado' : 'Desactivado'}
              </Text>
            </YStack>
            <YStack gap="$2" ai="center">
              <Text fontSize="$4">Checkbox</Text>
              <Checkbox
                checked={checkboxValue}
                onCheckedChange={setCheckboxValue}
                size="$4"
              />
              <Text fontSize="$3" opacity={0.7}>
                {checkboxValue ? 'Marcado' : 'Sin marcar'}
              </Text>
            </YStack>
          </XStack>
        </YStack>
      </Card>
    </YStack>
  )
}

