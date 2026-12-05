import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { cores } from '../theme';
import { nomeCompleto } from '../lib/vendedores';

// Chips de supervisão (gerente). Sem nenhum marcado = empresa inteira.
export function FiltroSupervisor({ areas, selecionadas, aoMudar }) {
  if (!areas?.length) return null;

  const alternar = (cod) => {
    const k = String(cod);
    const atual = selecionadas.map(String);
    aoMudar(atual.includes(k) ? atual.filter((x) => x !== k) : [...atual, k]);
  };
  const rotulo = (a) => nomeCompleto(a.supervisor || a.area || `Área ${a.cod}`);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.linha}>
      <Chip texto="Todos" ativo={!selecionadas.length} aoTocar={() => aoMudar([])} />
      {areas.map((a) => (
        <Chip key={String(a.cod)} texto={rotulo(a)} ativo={selecionadas.map(String).includes(String(a.cod))} aoTocar={() => alternar(a.cod)} />
      ))}
    </ScrollView>
  );
}

function Chip({ texto, ativo, aoTocar }) {
  return (
    <Pressable
      onPress={aoTocar}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
      style={[s.chip, ativo && s.chipAtivo]}
    >
      <Text style={[s.texto, ativo && s.textoAtivo]} numberOfLines={1}>
        {texto}
      </Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  linha: { gap: 8, paddingVertical: 2 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    maxWidth: 200,
  },
  chipAtivo: { backgroundColor: cores.marca, borderColor: cores.marca },
  texto: { fontSize: 13, color: cores.tinta, fontWeight: '500' },
  textoAtivo: { color: '#fff', fontWeight: '700' },
});
