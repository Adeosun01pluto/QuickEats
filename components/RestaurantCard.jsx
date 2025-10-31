// import { View, Text, Image, TouchableOpacity } from "react-native";
// import { useRouter } from "expo-router";
// import { MotiView } from "moti";

// export default function RestaurantCard({ restaurant, index = 0 }) {
//   const router = useRouter();

//   return (
//     <TouchableOpacity
//       activeOpacity={0.8}
//       onPress={() => {
//         router.push(`/restaurant/${restaurant.id}`);
//       }}
//     >
//       <MotiView
//         from={{ opacity: 0, translateY: 20 }}
//         animate={{ opacity: 1, translateY: 0 }}
//         transition={{ delay: index * 80, damping: 12 }}
//         className="bg-neutral-900 rounded-2xl mb-4 overflow-hidden border border-neutral-800 shadow-lg"
//       >
//         {/* Top Image */}
//         <Image
//           source={{ uri: restaurant.image }}
//           className="w-full h-40"
//           style={{ resizeMode: "cover" }}
//         />

//         {/* Info block */}
//         <View className="p-4 gap-y-2">
//           <Text className="text-neutral-100 text-lg font-semibold">
//             {restaurant.name}
//           </Text>

//           <View className="flex-row items-center flex-wrap gap-x-2">
//             <Text className="text-neutral-300 text-xs">
//               ★ {restaurant.rating.toFixed(1)}
//             </Text>
//             <Text className="text-neutral-500 text-xs">•</Text>
//             <Text className="text-neutral-300 text-xs">
//               {restaurant.time} min
//             </Text>
//             <Text className="text-neutral-500 text-xs">•</Text>
//             <Text className="text-neutral-300 text-xs">
//               {restaurant.priceRange}
//             </Text>
//           </View>

//           <Text className="text-neutral-400 text-xs">
//             {restaurant.cuisine} • {restaurant.distance} km away
//           </Text>
//         </View>
//       </MotiView>
//     </TouchableOpacity>
//   );
// }

















import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { MotiView } from "moti";

export default function RestaurantCard({ restaurant, index = 0 }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        router.push(`/restaurant/${restaurant.id}`);
      }}
      style={styles.touchWrapper}
    >
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: index * 80, damping: 12 }}
        style={styles.card}
      >
        {/* Top Image */}
        <Image
          source={{ uri: restaurant.image }}
          style={styles.cardImage}
          resizeMode="cover"
        />

        {/* Info block */}
        <View style={styles.infoBlock}>
          <Text style={styles.nameText}>{restaurant.name}</Text>

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>
              ★ {restaurant.rating.toFixed(1)}
            </Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>{restaurant.time} min</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>{restaurant.priceRange}</Text>
          </View>

          <Text style={styles.subText}>
            {restaurant.cuisine} • {restaurant.distance} km away
          </Text>
        </View>
      </MotiView>
    </TouchableOpacity>
  );
}

const COLORS = {
  neutral950: "#0a0a0a",
  neutral900: "#171717",
  neutral800: "#262626",
  neutral300: "#d4d4d4",
  neutral100: "#fafafa",
  neutral500: "#737373",
  black: "#000",
};

const styles = StyleSheet.create({
  touchWrapper: {
    marginBottom: 16, // mb-4
  },
  card: {
    backgroundColor: COLORS.neutral900,
    borderRadius: 16, // rounded-2xl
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
    height: 160, // h-40
  },
  infoBlock: {
    padding: 16,
  },
  nameText: {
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
  subText: {
    color: COLORS.neutral300,
    fontSize: 12,
  },
});
