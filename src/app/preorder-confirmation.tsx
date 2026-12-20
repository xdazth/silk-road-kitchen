import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function PreOrderConfirmationScreen() {
  const state = globalThis as typeof globalThis & { confirmedPreOrder?: { lines: Array<{ name: string; quantity: number }>; total: number } };
  const order = state.confirmedPreOrder;
  return <View style={styles.page}><Text style={styles.mark}>✓</Text><Text style={styles.title}>Pre-order confirmed!</Text><Text style={styles.note}>Please pay cash at the restaurant.</Text><View style={styles.receipt}>{order?.lines.map((line) => <Text key={line.name} style={styles.line}>{line.name} × {line.quantity}</Text>)}<Text style={styles.total}>Total: {order?.total.toLocaleString('en-US')} UZS</Text></View><Pressable style={styles.button} onPress={() => router.replace('/explore')}><Text style={styles.buttonText}>Back to menu</Text></Pressable></View>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#10232D', justifyContent: 'center', alignItems: 'center', padding: 24 }, mark: { color: '#70E1DC', fontSize: 72 }, title: { color: '#F4FAFC', fontSize: 28, fontWeight: '800', textAlign: 'center' }, note: { color: '#D4E2E6', fontSize: 17, marginTop: 12 }, receipt: { width: '100%', maxWidth: 480, backgroundColor: '#193641', borderRadius: 16, padding: 18, marginTop: 22 }, line: { color: '#FFFFFF', fontSize: 16, marginVertical: 5 }, total: { color: '#70E1DC', fontWeight: '700', fontSize: 18, marginTop: 12 }, button: { width: '100%', maxWidth: 480, minHeight: 56, backgroundColor: '#126B83', borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 22 }, buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
