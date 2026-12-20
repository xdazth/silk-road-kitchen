import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

const dishes: Record<string, { name: string; price: string; description: string; ingredients: string }> = {
  plov: { name: 'Silk Road Plov', price: '68,000 UZS', description: 'Slow-cooked rice with tender beef, sweet carrots and fragrant spices.', ingredients: 'Rice, beef, carrots, onion, cumin, garlic' },
  manti: { name: 'Handmade Manti', price: '54,000 UZS', description: 'Steamed dumplings filled with seasoned beef and onion.', ingredients: 'Wheat flour, beef, onion, black pepper, yogurt' },
  samsa: { name: 'Tandoor Samsa', price: '22,000 UZS', description: 'Golden pastry baked until crisp around a savory lamb filling.', ingredients: 'Wheat flour, lamb, onion, sesame, cumin' },
  lagman: { name: 'Uyghur Lagman', price: '62,000 UZS', description: 'Hand-pulled noodles served with a rich beef and vegetable sauce.', ingredients: 'Wheat noodles, beef, bell pepper, tomato, onion, herbs' },
};

export default function DishScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = dishes[id ?? ''] ?? dishes.plov;
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}><Pressable onPress={() => router.back()}><Text style={styles.back}>‹ Back to menu</Text></Pressable><Text style={styles.title}>{dish.name}</Text><Text style={styles.price}>{dish.price}</Text><Text style={styles.description}>{dish.description}</Text><Text style={styles.heading}>Ingredients</Text><Text style={styles.ingredients}>{dish.ingredients}</Text></ScrollView>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#10232D' }, content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 24, paddingTop: 36 }, back: { color: '#70E1DC', fontSize: 17, paddingVertical: 8 }, title: { color: '#F4FAFC', fontSize: 32, fontWeight: '800', marginTop: 28 }, price: { color: '#70E1DC', fontSize: 22, fontWeight: '700', marginTop: 12 }, description: { color: '#E0EAED', fontSize: 18, lineHeight: 28, marginTop: 24 }, heading: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginTop: 28 }, ingredients: { color: '#C6D8DF', fontSize: 17, lineHeight: 26, marginTop: 10 } });
