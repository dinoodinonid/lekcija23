// app/(tabs)/index.tsx
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="logo-react" size={60} color="#007AFF" />
        <Text style={styles.title}>Lekcija 23</Text>
        <Text style={styles.subtitle}>React Native Mini Projekat</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Challenge zadaci</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✅ EASY</Text>
          <Text style={styles.sectionText}>
            Dodano 8 telefona u listu (iPhone, Samsung, Google, OnePlus).
            FlatList automatski prikazuje sve proizvode.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 HARD</Text>
          <Text style={styles.sectionText}>
            • Novi Gaming Screen ekran (gaming.tsx){'\n'}
            • Novi niz gaming proizvoda (8 proizvoda){'\n'}
            • Novi tab u navigaciji za Gaming{'\n'}
            • Prikaz proizvoda pomoću FlatList
          </Text>
        </View>
      </View>

      <View style={styles.navButtons}>
        <Link href="/ios" asChild>
          <TouchableOpacity style={[styles.button, styles.iosButton]}>
            <Ionicons name="phone-portrait-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>iOS Produkti</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/gaming" asChild>
          <TouchableOpacity style={[styles.button, styles.gamingButton]}>
            <Ionicons name="game-controller-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>Gaming</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#8e8e93',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#3a3a3c',
    lineHeight: 20, 
  },
  navButtons: {
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  iosButton: {
    backgroundColor: '#007AFF',
  },
  gamingButton: {
    backgroundColor: '#5E5CE6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});