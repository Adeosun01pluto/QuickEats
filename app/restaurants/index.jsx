import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { MotiView } from "moti";
import { useRouter } from "expo-router";
import { restaurants } from "../../data/restaurants";

export default function AllRestaurantsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBlock}>
          <Text style={styles.headerTitle}>All Restaurants</Text>
          <Text style={styles.headerSubtitle}>
            Browse everything available near you.
          </Text>
        </View>

        <View style={styles.listWrapper}>
          {restaurants.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => router.push(`/restaurant/${item.id}`)}
              style={styles.cardWrapper}
            >
              <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: index * 70, damping: 14 }}
                style={styles.cardContainer}
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />

                <View style={styles.cardInfoBlock}>
                  <Text style={styles.cardNameText}>{item.name}</Text>

                  <View style={styles.metaRow}>
                    <Text style={styles.metaText}>
                      ★ {item.rating.toFixed(1)}
                    </Text>
                    <Text style={styles.metaDot}>•</Text>
                    <Text style={styles.metaText}>{item.time} min</Text>
                    <Text style={styles.metaDot}>•</Text>
                    <Text style={styles.metaText}>{item.priceRange}</Text>
                  </View>

                  <Text style={styles.cardDescText} numberOfLines={2}>
                    {item.about}
                  </Text>
                </View>
              </MotiView>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const COLORS = {
  neutral950: "#0a0a0a",
  neutral900: "#171717",
  neutral800: "#262626",
  neutral500: "#737373",
  neutral300: "#d4d4d4",
  neutral100: "#fafafa",
  black: "#000",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingBottom: 120,
  },
  headerBlock: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    color: COLORS.neutral100,
    fontSize: 20,
    fontWeight: "600",
  },
  headerSubtitle: {
    color: COLORS.neutral500,
    fontSize: 12,
    marginTop: 4,
  },
  listWrapper: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  cardWrapper: {
    marginBottom: 16,
  },
  cardContainer: {
    backgroundColor: COLORS.neutral900,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.neutral800,
    shadowColor: COLORS.black,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  cardImage: {
    width: "100%",
    height: 140,
  },
  cardInfoBlock: {
    padding: 16,
  },
  cardNameText: {
    color: COLORS.neutral100,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: 8,
  },
  metaText: {
    color: COLORS.neutral300,
    fontSize: 12,
  },
  metaDot: {
    color: COLORS.neutral500,
    fontSize: 12,
    marginHorizontal: 4,
  },
  cardDescText: {
    color: COLORS.neutral500,
    fontSize: 12,
    lineHeight: 16,
  },
});
