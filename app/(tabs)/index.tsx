import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: 'transparent', dark: '#e6eff1' }}
      headerImage={
        <Image
          source={require('@/assets/images/background ni.png')}
          style={styles.headerImage}
        />
      }
    >
      {/* SHOP HEADER */}
      <ThemedView style={styles.header}>
        <ThemedText type="title">Marian’s Shop</ThemedText>
        <ThemedText>Your daily essentials & favorites</ThemedText>
      </ThemedView>

      {/* FEATURED PRODUCT / PROMO */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">🔥 Featured Promo</ThemedText>

        <View style={styles.promoCard}>
          <Image
            source={{ uri: 'https://via.placeholder.com/300x150' }}
            style={styles.promoImage}
          />

          <View style={styles.promoOverlay}>
            <Text style={styles.promoTitle}>Buy 1 Take 1</Text>
            <Text style={styles.promoDesc}>Selected items only</Text>

            <TouchableOpacity
              style={styles.promoButton}
              onPress={() => alert('Shop Now')}
            >
              <Text style={styles.promoButtonText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>

      {/* MENU */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">🛍 Menu</ThemedText>
        <ThemedText>• Snacks</ThemedText>
        <ThemedText>• Drinks</ThemedText>
        <ThemedText>• Household Items</ThemedText>
      </ThemedView>

      {/* CONTACT INFO */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">📞 Contact Us</ThemedText>
        <ThemedText>Phone: 0912-345-6789</ThemedText>
        <ThemedText>Email: marian@email.com</ThemedText>
      </ThemedView>

      {/* ACTION BUTTON */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => alert('Order Now')}>
          <Text style={styles.buttonText}>Order Now</Text>
        </TouchableOpacity>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  section: {
    marginBottom: 20,
    gap: 8,
  },

  // PROMO STYLES
  promoCard: {
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
  },
  promoImage: {
    width: '100%',
    height: 160,
  },
  promoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  promoTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  promoDesc: {
    color: '#fff',
    fontSize: 12,
    marginBottom: 8,
  },
  promoButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    color: '#000',
    fontWeight: 'bold',
  },

  // BUTTON
  buttonContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#1D3D47',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  // HEADER IMAGE
  headerImage: {
    height: 180,
    width: '100%',
    position: 'absolute',
  },
});