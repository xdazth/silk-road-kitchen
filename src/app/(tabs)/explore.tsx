import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const dishes = [
  { id: 'plov', name: 'Silk Road Plov', price: '68,000 UZS', description: 'Slow-cooked rice with tender beef, sweet carrots and fragrant spices.', ingredients: 'Rice, beef, carrots, onion, cumin, garlic' },
  { id: 'manti', name: 'Handmade Manti', price: '54,000 UZS', description: 'Steamed dumplings filled with seasoned beef and onion.', ingredients: 'Wheat flour, beef, onion, black pepper, yogurt' },
  { id: 'samsa', name: 'Tandoor Samsa', price: '22,000 UZS', description: 'Golden pastry baked until crisp around a savory lamb filling.', ingredients: 'Wheat flour, lamb, onion, sesame, cumin' },
  { id: 'lagman', name: 'Uyghur Lagman', price: '62,000 UZS', description: 'Hand-pulled noodles served with a rich beef and vegetable sauce.', ingredients: 'Wheat noodles, beef, bell pepper, tomato, onion, herbs' },
];

export default function MenuScreen() {
  const [added, setAdded] = useState('');
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text><Text style={styles.title}>Our menu</Text><Text style={styles.body}>Traditional favourites, made with care.</Text>
    {added ? <Text accessibilityLiveRegion="polite" style={styles.status}>{added} added to your pre-order.</Text> : null}
    <Pressable style={styles.cartButton} onPress={() => router.push('/cart')}><Text style={styles.buttonText}>Go to cart</Text></Pressable>
    {dishes.map((dish) => <View key={dish.id} style={styles.card}>
      <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/dish/[id]', params: { id: dish.id } })}><View style={styles.cardTop}><Text style={styles.name}>{dish.name}</Text><Text style={styles.price}>{dish.price}</Text></View><Text style={styles.description}>{dish.description}</Text><Text style={styles.more}>View dish details →</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => { const cart = globalThis as typeof globalThis & { restaurantCart?: Record<string, number> }; cart.restaurantCart = { ...cart.restaurantCart, [dish.id]: (cart.restaurantCart?.[dish.id] ?? 0) + 1 }; setAdded(dish.name); }} style={styles.addButton}><Text style={styles.buttonText}>Add to cart</Text></Pressable>
    </View>)}
  </ScrollView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#10232D' }, content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 24, paddingTop: 36, paddingBottom: 40 }, eyebrow: { color: '#57D5D0', fontWeight: '700', fontSize: 14, letterSpacing: 1.5 }, title: { color: '#F4FAFC', fontSize: 34, fontWeight: '800', marginTop: 8 }, body: { color: '#C6D8DF', fontSize: 17, marginTop: 8, marginBottom: 18 }, card: { backgroundColor: '#193641', borderColor: '#2B5360', borderWidth: 1, borderRadius: 16, padding: 18, marginTop: 12 }, cardTop: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }, name: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', flexShrink: 1 }, price: { color: '#70E1DC', fontSize: 17, fontWeight: '700' }, description: { color: '#E0EAED', fontSize: 16, lineHeight: 23, marginTop: 12 }, more: { color: '#70E1DC', fontSize: 15, fontWeight: '700', marginTop: 12 }, addButton: { backgroundColor: '#126B83', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 14 }, cartButton: { backgroundColor: '#193641', padding: 12, borderRadius: 10, alignItems: 'center', marginBottom: 4 }, buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 }, status: { color: '#70E1DC', fontSize: 15, marginBottom: 10 } });
