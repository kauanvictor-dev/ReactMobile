import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  useWindowDimensions,
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const { width } = useWindowDimensions();

  const handleEntrar = () => {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Atenção', 'Preencha nome e e-mail para continuar.');
      return;
    }
    Alert.alert('Bem-vindo(a)!', `Olá, ${nome}! Acesso mobile liberado.`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={[styles.card, { maxWidth: width > 500 ? 420 : '100%' }]}>
            <Text style={styles.badge}>UC10 · MOBILE</Text>
            <Text style={styles.titulo}>SenacCheck · Tarefas de Campo</Text>
            <Text style={styles.subtitulo}>
              Construído com React Native + Expo
            </Text>

            <Text style={styles.label}>Nome completo</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: Ana Silva"
              placeholderTextColor="#64748b"
              value={nome}
              onChangeText={setNome}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="ana@senac.br"
              placeholderTextColor="#64748b"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <TouchableOpacity style={styles.botao} onPress={handleEntrar}>
              <Text style={styles.botaoTexto}>Acessar Sistema</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f172a' },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#ff0000ef',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  badge: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  titulo: { color: '#f8fafc', fontSize: 24, fontWeight: 'bold' },
  subtitulo: { color: '#94a3b8', fontSize: 14, marginBottom: 20, marginTop: 4 },
  label: { color: '#cbd5e1', fontSize: 14, marginBottom: 6, marginTop: 10 },
  input: {
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#0284c7',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 22,
  },
  botaoTexto: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
});