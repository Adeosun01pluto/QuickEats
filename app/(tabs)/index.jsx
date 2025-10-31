// import React, { useState } from "react";
// import {
//   SafeAreaView,
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   FlatList,
//   TouchableOpacity,
//   Image,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { MotiView } from "moti";
// import { useRouter } from "expo-router";

// export default function HomeScreen() {
//   const router = useRouter();

//   // mock categories
//   const categories = [
//     "All",
//     "Burgers",
//     "Pizza",
//     "African",
//     "Healthy",
//     "Drinks",
//     "Breakfast",
//   ];

//   const [activeCategory, setActiveCategory] = useState("All");

//   // mock restaurants (this would normally live in /data/restaurants.js)
//   const restaurants = [
//     {
//       id: "african-bites",
//       name: "African Bites",
//       rating: 4.8,
//       time: "20-30",
//       priceRange: "₦₦",
//       cuisine: "African",
//       distance: 1.2,
//       image:
//         "https://images.unsplash.com/photo-1604908177522-4020d20593d1?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "lagos-grill",
//       name: "Lagos Grill & Suya",
//       rating: 4.6,
//       time: "25-35",
//       priceRange: "₦₦₦",
//       cuisine: "Grill / Suya",
//       distance: 2.4,
//       image:
//         "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "pizza-express",
//       name: "Pizza Express",
//       rating: 4.2,
//       time: "15-20",
//       priceRange: "₦",
//       cuisine: "Pizza",
//       distance: 0.9,
//       image:
//         "https://images.unsplash.com/photo-1601924582971-c9e246cd1382?auto=format&fit=crop&w=800&q=80",
//     },
//   ];

//   // restaurant card component (inline so screen works standalone)
//   const RestaurantCard = ({ item, index }) => (
//     <TouchableOpacity
//       activeOpacity={0.8}
//       onPress={() => router.push(`/restaurant/${item.id}`)}
//       className="mb-4"
//     >
//       <MotiView
//         from={{ opacity: 0, translateY: 20 }}
//         animate={{ opacity: 1, translateY: 0 }}
//         transition={{ delay: index * 80, damping: 12 }}
//         className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 shadow-lg"
//       >
//         {/* Image */}
//         <Image
//           source={{ uri: item.image }}
//           className="w-full h-40"
//           style={{ resizeMode: "cover" }}
//         />

//         {/* Info */}
//         <View className="p-4 gap-y-2">
//           <Text className="text-neutral-100 text-lg font-semibold">
//             {item.name}
//           </Text>

//           <View className="flex-row items-center flex-wrap">
//             <Text className="text-neutral-300 text-xs">
//               ★ {item.rating.toFixed(1)}
//             </Text>
//             <Text className="text-neutral-500 text-xs mx-1">•</Text>
//             <Text className="text-neutral-300 text-xs">
//               {item.time} min
//             </Text>
//             <Text className="text-neutral-500 text-xs mx-1">•</Text>
//             <Text className="text-neutral-300 text-xs">
//               {item.priceRange}
//             </Text>
//           </View>

//           <Text className="text-neutral-400 text-xs">
//             {item.cuisine} • {item.distance} km away
//           </Text>
//         </View>
//       </MotiView>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView className="flex-1 bg-neutral-950">
//       <ScrollView
//         className="flex-1"
//         contentContainerStyle={{ paddingBottom: 120 }}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header / Greeting */}
//         <View className="px-4 pt-4 pb-2">
//           <Text className="text-neutral-400 text-xs">Delivery to</Text>
//           <Text className="text-neutral-100 text-xl font-semibold">
//             Lekki Phase 1 ▾
//           </Text>
//         </View>

//         {/* Search bar */}
//         <View className="px-4 mt-3">
//           <View className="flex-row items-center bg-neutral-900 rounded-2xl border border-neutral-800 px-4 py-3">
//             <Ionicons
//               name="search-outline"
//               size={18}
//               color="#a3a3a3"
//               style={{ marginRight: 8 }}
//             />
//             <TextInput
//               placeholder="Search restaurants, cuisines…"
//               placeholderTextColor="#737373"
//               className="flex-1 text-neutral-100 text-base"
//             />
//             <TouchableOpacity activeOpacity={0.6}>
//               <Ionicons name="options-outline" size={18} color="#a3a3a3" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Categories horizontal chips */}
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           className="mt-4 pl-4"
//           contentContainerStyle={{ paddingRight: 16 }}
//         >
//           {categories.map((cat) => {
//             const isActive = cat === activeCategory;
//             return (
//               <TouchableOpacity
//                 key={cat}
//                 onPress={() => setActiveCategory(cat)}
//                 activeOpacity={0.8}
//                 className={`mr-2 rounded-2xl border px-4 py-2 ${
//                   isActive
//                     ? "bg-neutral-100 border-neutral-100"
//                     : "bg-neutral-900 border-neutral-700"
//                 }`}
//               >
//                 <Text
//                   className={
//                     isActive
//                       ? "text-neutral-900 font-semibold text-sm"
//                       : "text-neutral-100 font-medium text-sm"
//                   }
//                 >
//                   {cat}
//                 </Text>
//               </TouchableOpacity>
//             );
//           })}
//         </ScrollView>

//         {/* Section title */}
//         <View className="px-4 mt-6 mb-2 flex-row items-center justify-between">
//           <Text className="text-neutral-100 text-lg font-semibold">
//             Featured
//           </Text>
//           <TouchableOpacity>
//             <Text className="text-neutral-500 text-xs">See all</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Restaurant list */}
//         <View className="px-4">
//           {restaurants.map((item, index) => (
//             <RestaurantCard key={item.id} item={item} index={index} />
//           ))}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }









import React, { useState, useMemo } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { MotiView } from "moti";
import { useRouter } from "expo-router";
import { restaurants } from "../../data/restaurants";
import { useCartStore } from "../../store/cartStore";

export default function HomeScreen() {
  const router = useRouter();

  // cart for FAB
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

  // categories we show as chips
  const categories = [
    "All",
    "Burgers",
    "Pizza",
    "African",
    "Healthy",
    "Drinks",
    "Breakfast",
    "Grill",
    "Suya",
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // filter restaurants by category and search
  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesCategory =
        activeCategory === "All" ||
        (r.categories &&
          r.categories
            .map((c) => c.toLowerCase())
            .includes(activeCategory.toLowerCase()));

      const matchesSearch =
        searchQuery.trim().length === 0 ||
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const RestaurantCard = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => router.push(`/restaurant/${item.id}`)}
      style={styles.cardWrapper}
    >
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: index * 80, damping: 12 }}
        style={styles.cardContainer}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.cardImage}
          resizeMode="cover"
        />

        <View style={styles.cardInfoBlock}>
          <Text style={styles.cardNameText}>{item.name}</Text>

          <View style={styles.cardMetaRow}>
            <Text style={styles.cardMetaText}>
              ★ {item.rating.toFixed(1)}
            </Text>
            <Text style={styles.cardMetaDot}>•</Text>
            <Text style={styles.cardMetaText}>{item.time} min</Text>
            <Text style={styles.cardMetaDot}>•</Text>
            <Text style={styles.cardMetaText}>{item.priceRange}</Text>
          </View>

          <Text style={styles.cardSubText}>
            {item.cuisine} • {item.distance} km away
          </Text>
        </View>
      </MotiView>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header / Greeting */}
        <View style={styles.headerBlock}>
          <Text style={styles.deliveryLabel}>Delivery to</Text>
          <Text style={styles.addressText}>Lekki Phase 1 ▾</Text>
        </View>

        {/* Search bar */}
        <View style={styles.searchOuter}>
          <View style={styles.searchBar}>
            <Ionicons
              name="search-outline"
              size={18}
              color="#a3a3a3"
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Search restaurants, cuisines…"
              placeholderTextColor="#737373"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity activeOpacity={0.6}>
              <Ionicons name="options-outline" size={18} color="#a3a3a3" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories horizontal chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catScroll}
          contentContainerStyle={styles.catScrollContent}
        >
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setActiveCategory(cat)}
                activeOpacity={0.8}
                style={[
                  styles.catChip,
                  isActive ? styles.catChipActive : styles.catChipInactive,
                ]}
              >
                <Text
                  style={[
                    styles.catChipText,
                    isActive
                      ? styles.catChipTextActive
                      : styles.catChipTextInactive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Section header + See all */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderText}>Featured</Text>
          <TouchableOpacity onPress={() => router.push("/restaurants")}>
            <Text style={styles.sectionSeeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* Restaurant list */}
        <View style={styles.listWrapper}>
          {filteredRestaurants.map((item, index) => (
            <RestaurantCard key={item.id} item={item} index={index} />
          ))}

          {filteredRestaurants.length === 0 && (
            <View style={styles.emptyStateWrap}>
              <Text style={styles.emptyStateText}>
                No restaurants match your search.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.cartFab}
          onPress={() => router.push("/cart")}
        >
          <Ionicons name="cart" size={22} color="#0a0a0a" />

          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        </TouchableOpacity>
      )}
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
  black: "#000",
  red500: "#ef4444",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
  },

  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 160,
  },

  headerBlock: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  deliveryLabel: {
    color: COLORS.neutral400,
    fontSize: 12,
  },
  addressText: {
    color: COLORS.neutral100,
    fontSize: 20,
    fontWeight: "600",
    marginTop: 2,
  },

  searchOuter: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.neutral900,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.neutral800,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.neutral100,
    fontSize: 16,
  },

  catScroll: {
    marginTop: 16,
    paddingLeft: 16,
  },
  catScrollContent: {
    paddingRight: 16,
  },
  catChip: {
    marginRight: 8,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  catChipActive: {
    backgroundColor: COLORS.red500,
    borderColor: COLORS.red500,
  },
  catChipInactive: {
    backgroundColor: COLORS.neutral900,
    borderColor: COLORS.neutral700,
  },
  catChipText: {
    fontSize: 14,
  },
  catChipTextActive: {
    color: "white",
    fontWeight: "600",
  },
  catChipTextInactive: {
    color: COLORS.neutral100,
    fontWeight: "500",
  },

  sectionHeaderRow: {
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionHeaderText: {
    color: COLORS.neutral100,
    fontSize: 18,
    fontWeight: "600",
  },
  sectionSeeAllText: {
    color: COLORS.neutral500,
    fontSize: 12,
  },

  listWrapper: {
    paddingHorizontal: 16,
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
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  cardImage: {
    width: "100%",
    height: 160,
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
  cardMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  cardMetaText: {
    color: COLORS.neutral300,
    fontSize: 12,
  },
  cardMetaDot: {
    color: COLORS.neutral500,
    fontSize: 12,
    marginHorizontal: 4,
  },
  cardSubText: {
    color: COLORS.neutral300,
    fontSize: 12,
  },

  emptyStateWrap: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyStateText: {
    color: COLORS.neutral500,
    fontSize: 14,
  },

  cartFab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    backgroundColor: COLORS.neutral100,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.black,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.red500,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: COLORS.neutral100,
    fontSize: 12,
    fontWeight: "600",
  },
});
