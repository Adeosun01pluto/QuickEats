// import React from "react";
// import {
//   SafeAreaView,
//   View,
//   Text,
//   FlatList,
// } from "react-native";
// import { MotiView } from "moti";

// export default function OrdersScreen() {
//   // mock past orders
//   const orders = [
//     {
//       id: "ord-1",
//       restaurantName: "African Bites",
//       totalPaid: 6400,
//       status: "delivered",
//       timestamp: "Oct 27, 10:32 PM",
//     },
//     {
//       id: "ord-2",
//       restaurantName: "Lagos Grill & Suya",
//       totalPaid: 9100,
//       status: "on the way",
//       timestamp: "Oct 28, 8:05 PM",
//     },
//   ];

//   const StatusBadge = ({ status }) => {
//     const delivered = status === "delivered";
//     return (
//       <View
//         className={`px-2 py-1 rounded-full ${
//           delivered
//             ? "bg-emerald-500/20 border border-emerald-500/40"
//             : "bg-yellow-500/20 border border-yellow-500/40"
//         }`}
//       >
//         <Text
//           className={`text-[10px] font-semibold ${
//             delivered ? "text-emerald-400" : "text-yellow-400"
//           }`}
//         >
//           {status}
//         </Text>
//       </View>
//     );
//   };

//   const renderOrder = ({ item, index }) => (
//     <MotiView
//       from={{ opacity: 0, translateY: 20 }}
//       animate={{ opacity: 1, translateY: 0 }}
//       transition={{ delay: index * 80, damping: 14 }}
//       className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 mb-4 mx-4 shadow-lg"
//     >
//       <View className="flex-row items-center justify-between mb-2">
//         <Text className="text-neutral-100 font-semibold text-base">
//           {item.restaurantName}
//         </Text>
//         <StatusBadge status={item.status} />
//       </View>

//       <View className="flex-row items-center justify-between">
//         <View>
//           <Text className="text-neutral-400 text-xs">
//             {item.timestamp}
//           </Text>
//           <Text className="text-neutral-100 text-base font-semibold mt-1">
//             ₦{item.totalPaid.toLocaleString("en-NG")}
//           </Text>
//         </View>

//         <View className="items-end">
//           <Text className="text-neutral-500 text-[11px]">
//             Order ID
//           </Text>
//           <Text className="text-neutral-400 text-[11px] font-mono">
//             {item.id}
//           </Text>
//         </View>
//       </View>
//     </MotiView>
//   );

//   return (
//     <SafeAreaView className="flex-1 bg-neutral-950">
//       <View className="px-4 pt-4 pb-2">
//         <Text className="text-neutral-100 text-xl font-semibold">
//           Your Orders
//         </Text>
//         <Text className="text-neutral-500 text-xs mt-1">
//           Track recent orders and re-order your favorites.
//         </Text>
//       </View>

//       <FlatList
//         data={orders}
//         keyExtractor={(item) => item.id}
//         renderItem={renderOrder}
//         contentContainerStyle={{ paddingBottom: 120 }}
//         showsVerticalScrollIndicator={false}
//       />
//     </SafeAreaView>
//   );
// }























import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";
import { MotiView } from "moti";
import { orders } from "../../data/orders";

export default function OrdersScreen() {

  const StatusBadge = ({ status }) => {
    const delivered = status === "delivered";

    return (
      <View
        style={[
          styles.badgeWrapper,
          delivered ? styles.badgeDelivered : styles.badgeOnTheWay,
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            delivered ? styles.badgeTextDelivered : styles.badgeTextOnTheWay,
          ]}
        >
          {status}
        </Text>
      </View>
    );
  };

  const renderOrder = ({ item, index }) => (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ delay: index * 80, damping: 14 }}
      style={styles.orderCard}
    >
      {/* Top row: restaurant name + status */}
      <View style={styles.orderHeaderRow}>
        <Text style={styles.restaurantNameText}>
          {item.restaurantName}
        </Text>
        <StatusBadge status={item.status} />
      </View>

      {/* Bottom row: timestamp + total / order id */}
      <View style={styles.orderBottomRow}>
        <View>
          <Text style={styles.timestampText}>{item.timestamp}</Text>
          <Text style={styles.totalPaidText}>
            ₦{item.totalPaid.toLocaleString("en-NG")}
          </Text>
        </View>

        <View style={styles.orderIdBlock}>
          <Text style={styles.orderIdLabel}>Order ID</Text>
          <Text style={styles.orderIdValue}>{item.id}</Text>
        </View>
      </View>
    </MotiView>
  );

  return (
    <SafeAreaView style={styles.screen}>
      {/* Header */}
      <View style={styles.headerBlock}>
        <Text style={styles.headerTitle}>Your Orders</Text>
        <Text style={styles.headerSubtitle}>
          Track recent orders and re-order your favorites.
        </Text>
      </View>

      {/* Orders list */}
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  black: "#000000",

  emeraldBg: "rgba(16,185,129,0.2)", // emerald-500/20
  emeraldBorder: "rgba(16,185,129,0.4)",
  emeraldText: "#34d399", // emerald-400

  yellowBg: "rgba(234,179,8,0.2)", // yellow-500/20
  yellowBorder: "rgba(234,179,8,0.4)",
  yellowText: "#facc15", // yellow-400
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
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

  listContent: {
    paddingBottom: 120,
  },

  orderCard: {
    backgroundColor: COLORS.neutral900,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.neutral800,
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 16,

    shadowColor: COLORS.black,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },

  orderHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  restaurantNameText: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "600",
  },

  orderBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  timestampText: {
    color: COLORS.neutral400,
    fontSize: 12,
  },

  totalPaidText: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },

  orderIdBlock: {
    alignItems: "flex-end",
  },
  orderIdLabel: {
    color: COLORS.neutral500,
    fontSize: 11,
  },
  orderIdValue: {
    color: COLORS.neutral400,
    fontSize: 11,
    fontFamily: "monospace", // fallback for font-mono
    marginTop: 2,
  },

  // Badge styles
  badgeWrapper: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeDelivered: {
    backgroundColor: COLORS.emeraldBg,
    borderColor: COLORS.emeraldBorder,
  },
  badgeOnTheWay: {
    backgroundColor: COLORS.yellowBg,
    borderColor: COLORS.yellowBorder,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  badgeTextDelivered: {
    color: COLORS.emeraldText,
  },
  badgeTextOnTheWay: {
    color: COLORS.yellowText,
  },
});
