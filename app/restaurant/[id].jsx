// import {
//   View,
//   Text,
//   Image,
//   FlatList,
//   TouchableOpacity,
//   SafeAreaView,
// } from "react-native";
// import { useLocalSearchParams } from "expo-router";
// import { useCartStore } from "../../store/cartStore";
// import FloatingCartBar from "../../components/FloatingCartBar";
// import { formatNaira } from "../../utils/currency";
// // you'd import from data/menuItems.js and data/restaurants.js
// import { restaurants } from "../../data/restaurants";
// import { menuItemsByRestaurant } from "../../data/menuItems";

// export default function RestaurantScreen() {
//   const { id } = useLocalSearchParams();
//   const restaurant = restaurants.find((r) => r.id === id);
//   const menuList = menuItemsByRestaurant[id] || [];

//   const addToCart = useCartStore((state) => state.addToCart);

//   return (
//     <SafeAreaView className="flex-1 bg-neutral-950">
//       <FlatList
//         ListHeaderComponent={
//           <>
//             {/* Banner */}
//             <Image
//               source={{ uri: restaurant.image }}
//               className="w-full h-48"
//               style={{ resizeMode: "cover" }}
//             />

//             {/* Info */}
//             <View className="px-4 py-4 border-b border-neutral-800 bg-neutral-950">
//               <Text className="text-neutral-100 text-2xl font-semibold">
//                 {restaurant.name}
//               </Text>

//               <View className="flex-row items-center flex-wrap gap-x-2 mt-1">
//                 <Text className="text-neutral-300 text-xs">
//                   ★ {restaurant.rating.toFixed(1)}
//                 </Text>
//                 <Text className="text-neutral-500 text-xs">•</Text>
//                 <Text className="text-neutral-300 text-xs">
//                   {restaurant.distance} km away
//                 </Text>
//                 <Text className="text-neutral-500 text-xs">•</Text>
//                 <Text className="text-neutral-300 text-xs">
//                   Delivery {formatNaira(500)}
//                 </Text>
//               </View>
//             </View>

//             <Text className="text-neutral-100 text-lg font-semibold px-4 pt-4 pb-2">
//               Popular
//             </Text>
//           </>
//         }
//         data={menuList}
//         keyExtractor={(item) => item.id}
//         ItemSeparatorComponent={() => (
//           <View className="h-px bg-neutral-900" />
//         )}
//         renderItem={({ item }) => (
//           <View className="flex-row px-4 py-4 bg-neutral-950">
//             {/* Dish info */}
//             <View className="flex-1 pr-4">
//               <Text className="text-neutral-100 font-medium text-base">
//                 {item.name}
//               </Text>
//               <Text className="text-neutral-500 text-xs mt-1">
//                 {item.description}
//               </Text>
//               <Text className="text-neutral-100 font-semibold text-base mt-2">
//                 {formatNaira(item.price)}
//               </Text>
//             </View>

//             {/* Dish image + + button */}
//             <View className="w-24">
//               <Image
//                 source={{ uri: item.image }}
//                 className="w-full h-20 rounded-lg border border-neutral-800"
//                 style={{ resizeMode: "cover" }}
//               />
//               <TouchableOpacity
//                 onPress={() =>
//                   addToCart({
//                     id: item.id,
//                     name: item.name,
//                     price: item.price,
//                     restaurantId: id,
//                   })
//                 }
//                 activeOpacity={0.8}
//                 className="mt-2 bg-neutral-100 rounded-lg py-2 items-center"
//               >
//                 <Text className="text-neutral-900 font-semibold text-sm">
//                   +
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//         contentContainerStyle={{ paddingBottom: 140 }}
//       />

//       {/* Floating Cart Bar */}
//       <FloatingCartBar />
//     </SafeAreaView>
//   );
// }




















import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useCartStore } from "../../store/cartStore";
import FloatingCartBar from "../../components/FloatingCartBar";
import { formatNaira } from "../../utils/currency";
import { restaurants } from "../../data/restaurants";
import { menuItemsByRestaurant } from "../../data/menuItems";
import {useRouter } from "expo-router";

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams();
  const restaurant = restaurants.find((r) => r.id === id);
  const menuList = menuItemsByRestaurant[id] || [];
  const router = useRouter();

  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        ListHeaderComponent={
          <>
            {/* Banner */}
            <Image
              source={{ uri: restaurant.image }}
              style={styles.bannerImage}
              resizeMode="cover"
            />

            {/* Info block */}
            <View style={styles.infoBlock}>
              <Text style={styles.restaurantName}>{restaurant.name}</Text>

              <View style={styles.metaRow}>
                <Text style={styles.metaText}>
                  ★ {restaurant.rating.toFixed(1)}
                </Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>
                  {restaurant.distance} km away
                </Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>
                  Delivery {formatNaira(500)}
                </Text>
              </View>
            </View>

            <Text style={styles.sectionHeader}>Popular</Text>
          </>
        }
        data={menuList}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.menuItemRow}>
            {/* Dish info (tap goes to details screen) */}
            <TouchableOpacity
              style={styles.menuInfoBlock}
              activeOpacity={0.8}
              onPress={() => router.push(`/menu/${item.id}`)}
            >
              <Text style={styles.menuTitle}>{item.name}</Text>
              <Text style={styles.menuDesc}>{item.description}</Text>
              <Text style={styles.menuPrice}>{formatNaira(item.price)}</Text>
            </TouchableOpacity>

            {/* Dish image + + button */}
            <View style={styles.menuRightBlock}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push(`/menu/${item.id}`)}
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.menuImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  addToCart({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    restaurantId: id,
                  })
                }
                activeOpacity={0.8}
                style={styles.addBtn}
              >
                <Text style={styles.addBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Cart Bar */}
      <FloatingCartBar />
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
  neutral300: "#d4d4d4",
  neutral100: "#fafafa",
  white: "#fff",
    red500: "#ef4444",
  black: "#000",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
  },

  bannerImage: {
    width: "100%",
    height: 192, // h-48
  },

  infoBlock: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral800,
    backgroundColor: COLORS.neutral950,
  },
  restaurantName: {
    color: COLORS.neutral100,
    fontSize: 22,
    fontWeight: "600",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 4,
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

  sectionHeader: {
    color: COLORS.neutral100,
    fontSize: 18,
    fontWeight: "600",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.neutral900,
  },

  menuItemRow: {
    flexDirection: "row",
    backgroundColor: COLORS.neutral950,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  menuInfoBlock: {
    flex: 1,
    paddingRight: 16,
  },
  menuTitle: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "500",
  },
  menuDesc: {
    color: COLORS.neutral500,
    fontSize: 12,
    marginTop: 4,
  },
  menuPrice: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 8,
  },

  menuRightBlock: {
    width: 96, // w-24
  },
  menuImage: {
    width: "100%",
    height: 80, // h-20
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.neutral800,
  },
  addBtn: {
    marginTop: 8,
    backgroundColor: COLORS.red500,
    borderRadius: 8,
    paddingVertical: 4,
    alignItems: "center",
  },
  addBtnText: {
    color: "white",
    fontWeight: "600",
    fontSize: 20,
  },

  listContent: {
    paddingBottom: 140,
  },
});
