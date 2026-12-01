import React from 'react';
import { Image } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAlertas } from '../../contexts/alertas';
import { cores } from '../../theme';

export default function AbasLayout() {
  const { naoLidos } = useAlertas();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: cores.marca,
        tabBarInactiveTintColor: cores.suave,
        headerStyle: { backgroundColor: cores.fundo },
        headerShadowVisible: false,
        headerTransparent: false,
        headerTitleStyle: { fontWeight: '700', color: cores.tinta },
        sceneStyle: { backgroundColor: cores.fundo },
        headerRight: () => (
          <Image
            source={require('../../../assets/images/losango.png')}
            style={{ width: 26, height: 29, marginRight: 16 }}
            accessibilityLabel="Comercial do Trigo"
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Indicadores',
          tabBarIcon: ({ color, size }) => <Ionicons name="speedometer-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="equipe"
        options={{
          title: 'Equipe',
          tabBarIcon: ({ color, size }) => <Ionicons name="people-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="alertas"
        options={{
          title: 'Alertas',
          tabBarBadge: naoLidos > 0 ? (naoLidos > 99 ? '99+' : naoLidos) : undefined,
          tabBarBadgeStyle: { backgroundColor: cores.ruim },
          tabBarIcon: ({ color, size }) => <Ionicons name="notifications-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
