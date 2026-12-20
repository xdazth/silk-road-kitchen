import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function BookingConfirmationScreen() {
  const current = globalThis as typeof globalThis & { restaurantBookings?: Array<{ date: string; time: string; guests: number; table: number }> };
  const booking = current.restaurantBookings?.at(-1);
  return <View style={styles.page}><Text style={styles.mark}>✓</Text><Text style={styles.title}>Booking successful!</Text><Text style={styles.detail}>{booking ? `Table ${booking.table} for ${booking.guests} people\n${booking.date} at ${booking.time}` : 'Your table is booked.'}</Text><Pressable style={styles.button} onPress={() => router.replace('/bookings')}><Text style={styles.buttonText}>My Bookings</Text></Pressable></View>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: '#F5FAFC', alignItems: 'center', justifyContent: 'center', padding: 24 }, mark: { color: '#16845B', fontSize: 76 }, title: { color: '#123047', fontSize: 28, fontWeight: '800', textAlign: 'center' }, detail: { color: '#4B6472', fontSize: 18, textAlign: 'center', lineHeight: 28, marginTop: 16 }, button: { minHeight: 56, width: '100%', maxWidth: 400, backgroundColor: '#126B83', borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 28 }, buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
