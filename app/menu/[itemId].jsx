import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getMenuItemById } from "../../data/menuItems";
import { useCartStore } from "../../store/cartStore";
import { formatNaira } from "../../utils/currency";

export default function MenuItemScreen() {
  const { itemId } = useLocalSearchParams();
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addToCart);

  const item = getMenuItemById(itemId);

  if (!item) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>Item not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleAdd = () => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurantId: item.restaurantId,
    });
    router.push("/cart");
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.itemImage}
          resizeMode="cover"
        />

        <View style={styles.contentBox}>
          <Text style={styles.itemName}>{item.name}</Text>

          <Text style={styles.priceText}>{formatNaira(item.price)}</Text>

          <View style={styles.rowMeta}>
            {item.isSpicy && (
              <View style={styles.spicyBadge}>
                <Text style={styles.spicyText}>🌶 Spicy</Text>
              </View>
            )}

            {item.calories ? (
              <Text style={styles.caloriesText}>
                {item.calories} kcal
              </Text>
            ) : null}
          </View>

          <Text style={styles.longDesc}>{item.longDescription}</Text>
        </View>
      </ScrollView>

      <View style={styles.addBar}>
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addBtnText}>
            Add to Cart • {formatNaira(item.price)}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const COLORS = {
  neutral950: "#0a0a0a",
  neutral900: "#171717",
  neutral800: "#262626",
  neutral700: "#404040",
  neutral500: "#737373",
  neutral400: "#a3a3a3",
  neutral100: "#fafafa",
  red500: "#ef4444",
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
  itemImage: {
    width: "100%",
    height: 220,
  },
  contentBox: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  itemName: {
    color: COLORS.neutral100,
    fontSize: 22,
    fontWeight: "600",
  },
  priceText: {
    color: COLORS.neutral100,
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },
  rowMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
    marginBottom: 12,
  },
  spicyBadge: {
    backgroundColor: "rgba(239,68,68,0.15)", // red-500/15
    borderColor: COLORS.red500,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  spicyText: {
    color: COLORS.red500,
    fontSize: 12,
    fontWeight: "600",
  },
  caloriesText: {
    color: COLORS.neutral500,
    fontSize: 12,
  },
  longDesc: {
    color: COLORS.neutral400,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  addBar: {
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral800,
    backgroundColor: COLORS.neutral900,
    padding: 16,
  },
  addBtn: {
    backgroundColor: COLORS.neutral100,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  addBtnText: {
    color: COLORS.neutral950,
    fontSize: 16,
    fontWeight: "600",
  },
  emptyWrap: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: COLORS.neutral500,
    fontSize: 14,
  },
});
