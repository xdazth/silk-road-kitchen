import { StyleSheet, Text, View } from 'react-native';

export default function BookingsScreen() {
  const current = globalThis as typeof globalThis & { restaurantBookings?: Array<{ id: string; date: string; time: string; guests: number; table: number }> };
  const bookings = current.restaurantBookings ?? [];
  return <View style={styles.screen}><Text style={styles.title}>My Bookings</Text>{bookings.length === 0 ? <Text style={styles.body}>Your bookings will appear here.</Text> : bookings.map((booking) => <View key={booking.id} style={styles.card}><Text style={styles.cardTitle}>Table {booking.table} · Confirmed</Text><Text style={styles.body}>{booking.date} at {booking.time} · {booking.guests} people</Text></View>)}</View>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F5FAFC', padding: 28, paddingTop: 48 }, title: { color: '#123047', fontSize: 32, fontWeight: '800' }, body: { color: '#4B6472', fontSize: 18, marginTop: 12 }, card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginTop: 16 }, cardTitle: { color: '#123047', fontSize: 18, fontWeight: '700' } });
