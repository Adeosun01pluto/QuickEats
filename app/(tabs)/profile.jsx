// import React from "react";
// import { SafeAreaView, View, Text } from "react-native";
// import { Ionicons } from "@expo/vector-icons";

// export default function ProfileScreen() {
//   // mock favorites
//   const favorites = [
//     { id: "african-bites", name: "African Bites" },
//     { id: "lagos-grill", name: "Lagos Grill & Suya" },
//   ];

//   return (
//     <SafeAreaView className="flex-1 bg-neutral-950">
//       <View className="px-4 pt-4 pb-2 flex-row items-center">
//         {/* Avatar */}
//         <View className="w-14 h-14 rounded-full bg-neutral-800 border border-neutral-700 items-center justify-center mr-3">
//           <Text className="text-neutral-100 text-lg font-semibold">
//             RP
//           </Text>
//         </View>

//         <View className="flex-1">
//           <Text className="text-neutral-100 text-lg font-semibold">
//             Rodrigue Payen
//           </Text>
//           <Text className="text-neutral-500 text-xs">
//             Logged in • Premium User
//           </Text>
//         </View>
//       </View>

//       {/* Address */}
//       <View className="px-4 mt-6">
//         <Text className="text-neutral-400 text-xs mb-2">
//           DELIVERY ADDRESS
//         </Text>

//         <View className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4">
//           <Text className="text-neutral-100 font-medium text-base">
//             Lekki Phase 1
//           </Text>
//           <Text className="text-neutral-400 text-xs mt-1">
//             Lagos, Nigeria
//           </Text>
//         </View>
//       </View>

//       {/* Payment methods */}
//       <View className="px-4 mt-6">
//         <Text className="text-neutral-400 text-xs mb-2">
//           PAYMENT METHODS
//         </Text>

//         <View className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 flex-row items-center justify-between">
//           <View className="flex-row items-center">
//             <View className="w-9 h-6 rounded-md bg-neutral-100 items-center justify-center mr-3">
//               <Text className="text-neutral-900 text-[10px] font-bold">
//                 VISA
//               </Text>
//             </View>
//             <View>
//               <Text className="text-neutral-100 font-medium text-base">
//                 **** 4242
//               </Text>
//               <Text className="text-neutral-500 text-[11px]">
//                 Default
//               </Text>
//             </View>
//           </View>

//           <Ionicons name="chevron-forward" size={16} color="#525252" />
//         </View>
//       </View>

//       {/* Favorites */}
//       <View className="px-4 mt-6">
//         <Text className="text-neutral-400 text-xs mb-2">
//           FAVORITES
//         </Text>

//         <View className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4">
//           {favorites.map((fav, idx) => (
//             <View
//               key={fav.id}
//               className={`flex-row items-center justify-between py-3 ${
//                 idx !== favorites.length - 1
//                   ? "border-b border-neutral-800"
//                   : ""
//               }`}
//             >
//               <View>
//                 <Text className="text-neutral-100 font-medium text-base">
//                   {fav.name}
//                 </Text>
//                 <Text className="text-neutral-500 text-[11px] mt-0.5">
//                   Tap to open restaurant
//                 </Text>
//               </View>

//               <Ionicons
//                 name="heart"
//                 size={16}
//                 color="#ef4444" // red-500
//               />
//             </View>
//           ))}
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// }


























import React from "react";
import { SafeAreaView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  // mock favorites
  const favorites = [
    { id: "african-bites", name: "African Bites" },
    { id: "lagos-grill", name: "Lagos Grill & Suya" },
  ];

  return (
    <SafeAreaView style={styles.screen}>
      {/* Header / Avatar */}
      <View style={styles.headerRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>RP</Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>Rodrigue Payen</Text>
          <Text style={styles.userSubtitle}>Logged in • Premium User</Text>
        </View>
      </View>

      {/* Address */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>DELIVERY ADDRESS</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Lekki Phase 1</Text>
          <Text style={styles.cardSubtitle}>Lagos, Nigeria</Text>
        </View>
      </View>

      {/* Payment Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>PAYMENT METHODS</Text>

        <View style={[styles.card, styles.paymentRow]}>
          <View style={styles.paymentLeft}>
            <View style={styles.visaBox}>
              <Text style={styles.visaText}>VISA</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>**** 4242</Text>
              <Text style={styles.paymentDefault}>Default</Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={16} color="#525252" />
        </View>
      </View>

      {/* Favorites */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>FAVORITES</Text>

        <View style={styles.card}>
          {favorites.map((fav, idx) => (
            <View
              key={fav.id}
              style={[
                styles.favoriteRow,
                idx !== favorites.length - 1 && styles.favoriteDivider,
              ]}
            >
              <View>
                <Text style={styles.favoriteName}>{fav.name}</Text>
                <Text style={styles.favoriteHint}>Tap to open restaurant</Text>
              </View>

              <Ionicons name="heart" size={16} color="#ef4444" />
            </View>
          ))}
        </View>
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
  white: "#fff",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
  },

  // Header
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.neutral800,
    borderWidth: 1,
    borderColor: COLORS.neutral700,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    color: COLORS.neutral100,
    fontSize: 18,
    fontWeight: "600",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: COLORS.neutral100,
    fontSize: 18,
    fontWeight: "600",
  },
  userSubtitle: {
    color: COLORS.neutral500,
    fontSize: 12,
    marginTop: 2,
  },

  // Section container
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionLabel: {
    color: COLORS.neutral400,
    fontSize: 12,
    marginBottom: 8,
  },

  // Card
  card: {
    backgroundColor: COLORS.neutral900,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.neutral800,
    padding: 16,
  },
  cardTitle: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "500",
  },
  cardSubtitle: {
    color: COLORS.neutral400,
    fontSize: 12,
    marginTop: 4,
  },

  // Payment
  paymentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  visaBox: {
    width: 36,
    height: 24,
    borderRadius: 6,
    backgroundColor: COLORS.neutral100,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  visaText: {
    color: COLORS.neutral950,
    fontSize: 10,
    fontWeight: "700",
  },
  paymentDefault: {
    color: COLORS.neutral500,
    fontSize: 11,
  },

  // Favorites
  favoriteRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  favoriteDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral800,
  },
  favoriteName: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "500",
  },
  favoriteHint: {
    color: COLORS.neutral500,
    fontSize: 11,
    marginTop: 2,
  },
});
