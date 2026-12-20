import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const navy = '#123047';
const blue = '#126B83';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>WELCOME TO</Text>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <Text style={styles.subtitle}>Warm hospitality, rich traditions.</Text>
      <Image source={require('@/assets/images/tutorial-web.png')} style={styles.image} contentFit="cover" accessibilityLabel="Illustration for Silk Road Kitchen" />
      <View style={styles.hours}>
        <Text style={styles.hoursLabel}>OPEN DAILY</Text>
        <Text style={styles.hoursValue}>9:00 – 15:00</Text>
      </View>
      <View style={styles.bookingBlock}>
        <Pressable accessibilityRole="button" onPress={() => router.push('/booking')} style={styles.primary}>
          <Text style={styles.primaryText}>Book a table</Text>
        </Pressable>
      </View>
      <Pressable accessibilityRole="button" onPress={() => router.navigate('/explore')} style={styles.secondary}>
        <Text style={styles.secondaryText}>View menu</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#10232D' },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingTop: 40, paddingBottom: 36 },
  eyebrow: { color: '#70E1DC', fontSize: 15, fontWeight: '700', letterSpacing: 2 },
  title: { color: '#F4FAFC', fontSize: 34, fontWeight: '800', marginTop: 8 },
  subtitle: { color: '#C6D8DF', fontSize: 18, marginTop: 8 },
  image: { width: '100%', height: 230, borderRadius: 20, marginTop: 24, backgroundColor: '#D9EFF4' },
  hours: { backgroundColor: '#193641', borderRadius: 16, padding: 18, marginTop: 20 },
  hoursLabel: { color: '#70E1DC', fontWeight: '700', fontSize: 14, letterSpacing: 1 },
  hoursValue: { color: '#F4FAFC', fontWeight: '700', fontSize: 22, marginTop: 5 },
  primary: { minHeight: 56, borderRadius: 14, backgroundColor: blue, justifyContent: 'center', alignItems: 'center', marginTop: 22 },
  primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  bookingBlock: { marginTop: 22 },
  secondary: { minHeight: 56, borderRadius: 14, borderWidth: 2, borderColor: blue, justifyContent: 'center', alignItems: 'center', marginTop: 12 },
  secondaryText: { color: blue, fontSize: 18, fontWeight: '700' },
});

