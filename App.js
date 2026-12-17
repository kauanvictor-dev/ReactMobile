import { useState } from 'react';
import * as SQLite from 'expo-sqlite';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

const DADOS_INICIAIS = [
  { id: '1', titulo: 'Revisar API de Login', categoria: 'Back-End' },
  { id: '2', titulo: 'Criar Tela de Produtos', categoria: 'Mobile' },
  { id: '3', titulo: 'Modelar Banco SQLite', categoria: 'Banco' },
];

export default function App() {
  const [itens, setItens] = useState(DADOS_INICIAIS);
  const [busca, setBusca] = useState('');
  const [ordemAsc, setOrdemAsc] = useState(true);
  const [tela, setTela] = useState('lista'); // 'lista' | 'cadastro'
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaCategoria, setNovaCategoria] = useState('');

  const termo = busca.trim().toLowerCase();

  const itensVisiveis = [...itens]
    .filter(
      (item) =>
        item.titulo.toLowerCase().includes(termo) ||
        item.categoria.toLowerCase().includes(termo)
    )
    .sort((a, b) =>
      ordemAsc
        ? a.titulo.localeCompare(b.titulo)
        : b.titulo.localeCompare(a.titulo)
    );

  const adicionarItem = () => {
    if (!novoTitulo.trim() || !novaCategoria.trim()) {
      Alert.alert('Atenção', 'Preencha título e categoria.');
      return;
    }
    const novo = {
      id: String(Date.now()),
      titulo: novoTitulo.trim(),
      categoria: novaCategoria.trim(),
    };
    setItens((prev) => [novo, ...prev]);
    setNovoTitulo('');
    setNovaCategoria('');
    setTela('lista');
  };

  if (tela === 'cadastro') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.titulo}>Novo Item</Text>
          <TextInput
            style={styles.input}
            placeholder="Título da tarefa/item"
            placeholderTextColor="#64748b"
            value={novoTitulo}
            onChangeText={setNovoTitulo}
          />
          <TextInput
            style={styles.input}
            placeholder="Categoria (ex.: Mobile)"
            placeholderTextColor="#64748b"
            value={novaCategoria}
            onChangeText={setNovaCategoria}
          />
          <TouchableOpacity style={styles.btnPrimario} onPress={adicionarItem}>
            <Text style={styles.btnTexto}>Salvar Item</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnSecundario}
            onPress={() => setTela('lista')}
          >
            <Text style={styles.btnTexto}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Lista Dinâmica</Text>
          <TouchableOpacity
            style={styles.btnNovo}
            onPress={() => setTela('cadastro')}
          >
            <Text style={styles.btnTexto}>+ Novo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="Buscar..."
            placeholderTextColor="#64748b"
            value={busca}
            onChangeText={setBusca}
          />
          <TouchableOpacity
            style={styles.btnOrdenar}
            onPress={() => setOrdemAsc(!ordemAsc)}
          >
            <Text style={styles.btnTexto}>{ordemAsc ? 'A-Z' : 'Z-A'}</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={itensVisiveis}
          keyExtractor={(item) => item.id}
          style={{ marginTop: 14 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardSub}>{item.categoria}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.vazio}>Nenhum item encontrado para "{busca}".</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  content: { flex: 1, padding: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  titulo: { color: '#f8fafc', fontSize: 22, fontWeight: 'bold' },
  input: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12,
  },
  btnNovo: {
    backgroundColor: '#0284c7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnOrdenar: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnPrimario: {
    backgroundColor: '#16a34a',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnSecundario: {
    backgroundColor: '#334155',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnTexto: { color: '#fff', fontWeight: 'bold' },
  card: {
    backgroundColor: '#1e293b',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardTitulo: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold' },
  cardSub: { color: '#38bdf8', fontSize: 13, marginTop: 4 },
  vazio: { color: '#94a3b8', textAlign: 'center', marginTop: 30 },
});

let dbInstance = null;

export async function getDatabase() {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('uc10_app.db');
    await dbInstance.execAsync(`
      CREATE TABLE IF NOT EXISTS itens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        categoria TEXT NOT NULL,
        concluido INTEGER DEFAULT 0,
        criado_em TEXT DEFAULT (datetime('now'))
      );
    `);
  }
  return dbInstance;
}

export async function listarItens() {
  const db = await getDatabase();
  return await db.getAllAsync('SELECT * FROM itens ORDER BY id DESC;');
}

export async function inserirItem(titulo, categoria) {
  const db = await getDatabase();
  return await db.runAsync(
    'INSERT INTO itens (titulo, categoria) VALUES (?, ?);',
    [titulo, categoria]
  );
}

export async function alternarConcluido(id, statusAtual) {
  const db = await getDatabase();
  const novoStatus = statusAtual ? 0 : 1;
  return await db.runAsync(
    'UPDATE itens SET concluido = ? WHERE id = ?;',
    [novoStatus, id]
  );
}

export async function removerItem(id) {
  const db = await getDatabase();
  return await db.runAsync('DELETE FROM itens WHERE id = ?;', [id]);
}