import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const dishes = [{ id: 'plov', name: 'Silk Road Plov', price: 68000 }, { id: 'manti', name: 'Handmade Manti', price: 54000 }, { id: 'samsa', name: 'Tandoor Samsa', price: 22000 }, { id: 'lagman', name: 'Uyghur Lagman', price: 62000 }];
const money = (value: number) => `${value.toLocaleString('en-US')} UZS`;

export default function CartScreen() {
  const cart = globalThis as typeof globalThis & { restaurantCart?: Record<string, number> };
  const [items, setItems] = useState({ ...cart.restaurantCart });
  const entries = dishes.filter((dish) => (items[dish.id] ?? 0) > 0);
  const total = entries.reduce((sum, dish) => sum + dish.price * (items[dish.id] ?? 0), 0);
  function update(id: string, amount: number) {
    const next = { ...items, [id]: Math.max(0, (items[id] ?? 0) + amount) };
    setItems(next);
    cart.restaurantCart = next;
  }
  function confirmOrder() {
    if (!entries.length) return;
    const state = globalThis as typeof globalThis & { confirmedPreOrder?: { lines: Array<{ name: string; quantity: number }>; total: number } };
    state.confirmedPreOrder = { lines: entries.map((dish) => ({ name: dish.name, quantity: items[dish.id] ?? 0 })), total };
    cart.restaurantCart = {};
    router.push('/preorder-confirmation');
  }
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}><Pressable onPress={() => router.back()}><Text style={styles.back}>‹ Back to menu</Text></Pressable><Text style={styles.title}>Shopping Cart</Text>{entries.length ? entries.map((dish) => <View key={dish.id} style={styles.row}><View style={styles.info}><Text style={styles.name}>{dish.name}</Text><Text style={styles.price}>{money(dish.price * (items[dish.id] ?? 0))}</Text></View><View style={styles.quantity}><Pressable onPress={() => update(dish.id, -1)} style={styles.step}><Text style={styles.stepText}>−</Text></Pressable><Text style={styles.count}>{items[dish.id]}</Text><Pressable onPress={() => update(dish.id, 1)} style={styles.step}><Text style={styles.stepText}>+</Text></Pressable></View></View>) : <Text style={styles.body}>Your cart is empty. Go back to the menu to add dishes.</Text>}<View style={styles.totalRow}><Text style={styles.totalLabel}>Total price</Text><Text style={styles.total}>{money(total)}</Text></View><Text style={styles.cash}>Payment method: cash at the restaurant</Text><Pressable disabled={!entries.length} onPress={confirmOrder} style={[styles.button, !entries.length && styles.disabled]}><Text style={styles.buttonText}>Order</Text></Pressable></ScrollView>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#10232D' }, content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 24, paddingTop: 34 }, back: { color: '#70E1DC', fontSize: 17, paddingVertical: 8 }, title: { color: '#F4FAFC', fontSize: 32, fontWeight: '800', marginVertical: 20 }, row: { backgroundColor: '#193641', borderRadius: 14, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }, info: { flex: 1 }, name: { color: '#FFFFFF', fontWeight: '700', fontSize: 17 }, price: { color: '#70E1DC', fontSize: 15, marginTop: 6 }, quantity: { flexDirection: 'row', alignItems: 'center', gap: 10 }, step: { width: 38, height: 38, borderRadius: 10, backgroundColor: '#28505B', alignItems: 'center', justifyContent: 'center' }, stepText: { color: '#FFFFFF', fontSize: 22 }, count: { color: '#FFFFFF', fontSize: 17 }, body: { color: '#D4E2E6', fontSize: 17, lineHeight: 25 }, totalRow: { borderTopWidth: 1, borderColor: '#45636C', paddingTop: 18, marginTop: 18, flexDirection: 'row', justifyContent: 'space-between' }, totalLabel: { color: '#F4FAFC', fontSize: 19, fontWeight: '700' }, total: { color: '#70E1DC', fontSize: 19, fontWeight: '700' }, cash: { color: '#D4E2E6', fontSize: 16, marginTop: 20 }, button: { minHeight: 56, backgroundColor: '#126B83', borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 22 }, disabled: { opacity: 0.45 }, buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
