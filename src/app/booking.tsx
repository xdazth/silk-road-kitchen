import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const tables = [{ number: 1, seats: 2 }, { number: 2, seats: 4 }, { number: 3, seats: 4 }, { number: 4, seats: 6 }, { number: 5, seats: 6 }, { number: 6, seats: 8 }];

export default function BookingScreen() {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-12-25');
  const [time, setTime] = useState('13:00');
  const [table, setTable] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const available = tables.filter((item) => item.seats >= guests);

  function book() {
    if (!name.trim() || !phone.trim() || table === null) {
      setMessage('Enter your name and phone number, then select a table.');
      return;
    }
    const booking = { id: `${Date.now()}`, date, time, guests, table, name: name.trim(), phone: phone.trim() };
    const current = globalThis as typeof globalThis & { restaurantBookings?: typeof booking[] };
    current.restaurantBookings = [...(current.restaurantBookings ?? []), booking];
    router.replace('/booking-confirmation');
  }

  return <ScrollView style={styles.page} contentContainerStyle={styles.content}>
    <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ Back</Text></Pressable>
    <Text style={styles.title}>Book a table</Text>
    <Text style={styles.label}>How many people?</Text>
    <View style={styles.stepper}><Pressable style={styles.step} onPress={() => setGuests(Math.max(1, guests - 1))}><Text style={styles.stepText}>−</Text></Pressable><Text style={styles.count}>{guests}</Text><Pressable style={styles.step} onPress={() => setGuests(Math.min(8, guests + 1))}><Text style={styles.stepText}>+</Text></Pressable></View>
    <Text style={styles.label}>Which date?</Text><TextInput accessibilityLabel="Booking date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" style={styles.input} />
    <Text style={styles.label}>Time</Text><TextInput accessibilityLabel="Booking time" value={time} onChangeText={setTime} placeholder="HH:MM" style={styles.input} />
    <Text style={styles.label}>Select an available table</Text><View style={styles.tables}>{available.map((item) => <Pressable key={item.number} onPress={() => setTable(item.number)} style={[styles.table, table === item.number && styles.selected]}><Text style={[styles.tableText, table === item.number && styles.selectedText]}>Table {item.number}{'\n'}{item.seats} seats</Text></Pressable>)}</View>
    <Text style={styles.label}>Booking details</Text><TextInput accessibilityLabel="Your name" value={name} onChangeText={setName} placeholder="Enter name" style={styles.input} /><TextInput accessibilityLabel="Phone number" value={phone} onChangeText={setPhone} placeholder="Enter phone number" keyboardType="phone-pad" style={styles.input} />
    {message ? <Text accessibilityRole="alert" style={styles.message}>{message}</Text> : null}
    <Pressable onPress={book} style={styles.button}><Text style={styles.buttonText}>Book</Text></Pressable>
  </ScrollView>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#10232D' }, content: { maxWidth: 620, width: '100%', alignSelf: 'center', padding: 24, paddingBottom: 40 }, back: { color: '#70E1DC', fontSize: 18, paddingVertical: 8 }, title: { color: '#F4FAFC', fontSize: 32, fontWeight: '800', marginVertical: 16 }, label: { color: '#F4FAFC', fontWeight: '700', fontSize: 18, marginTop: 18, marginBottom: 8 }, stepper: { flexDirection: 'row', alignItems: 'center', gap: 22 }, step: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#28505B', alignItems: 'center', justifyContent: 'center' }, stepText: { fontSize: 28, color: '#70E1DC' }, count: { fontSize: 22, color: '#FFFFFF' }, input: { backgroundColor: '#193641', borderColor: '#54747F', borderWidth: 1, borderRadius: 12, minHeight: 52, paddingHorizontal: 14, fontSize: 17, color: '#FFFFFF', marginBottom: 8 }, tables: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, table: { width: '31%', minWidth: 92, padding: 12, borderWidth: 1, borderColor: '#54747F', borderRadius: 12, backgroundColor: '#193641', alignItems: 'center' }, selected: { backgroundColor: '#126B83', borderColor: '#70E1DC' }, tableText: { color: '#F4FAFC', textAlign: 'center', fontSize: 15, lineHeight: 21 }, selectedText: { color: '#FFFFFF', fontWeight: '700' }, message: { color: '#FFB69F', fontSize: 16, marginTop: 12 }, button: { minHeight: 56, backgroundColor: '#126B83', borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 18 }, buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 18 } });
