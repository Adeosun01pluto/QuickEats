// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   Alert,
//   SafeAreaView,
// } from "react-native";
// import { useCartStore } from "../store/cartStore";
// import QuantityButton from "../components/QuantityButton";
// import { formatNaira } from "../utils/currency";

// export default function CartSheet() {
//   const items = useCartStore((state) => state.items);
//   const incrementQty = useCartStore((state) => state.incrementQty);
//   const decrementQty = useCartStore((state) => state.decrementQty);
//   const clearCart = useCartStore((state) => state.clearCart);
//   const totals = useCartStore((state) => state.totals);

//   const { subtotal, deliveryFee, total } = totals();

//   const handleCheckout = () => {
//     Alert.alert("Order placed", "Your food is on the way 😋");
//   };

//   return (
//     <SafeAreaView className="flex-1 bg-neutral-950 px-4 pt-4">
//       <View className="w-12 h-1.5 bg-neutral-700 rounded-full self-center mb-4" />

//       <View className="flex-row items-center justify-between mb-4">
//         <Text className="text-neutral-100 text-xl font-semibold">
//           Your Cart
//         </Text>
//         <TouchableOpacity onPress={clearCart}>
//           <Text className="text-red-400 text-sm font-medium">
//             Clear Cart
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Cart Items */}
//       <FlatList
//         data={items}
//         keyExtractor={(item) => item.id}
//         ItemSeparatorComponent={() => (
//           <View className="h-px bg-neutral-800" />
//         )}
//         renderItem={({ item }) => {
//           const lineTotal = item.price * item.qty;
//           return (
//             <View className="py-4 flex-row items-center justify-between">
//               <View className="flex-1">
//                 <Text className="text-neutral-100 font-medium text-base">
//                   {item.name}
//                 </Text>
//                 <Text className="text-neutral-500 text-sm">
//                   {formatNaira(item.price)} each
//                 </Text>
//               </View>

//               {/* Qty Controls */}
//               <View className="flex-row items-center gap-x-2">
//                 <QuantityButton
//                   label="-"
//                   onPress={() => decrementQty(item.id)}
//                 />
//                 <Text className="text-neutral-100 w-6 text-center font-semibold">
//                   {item.qty}
//                 </Text>
//                 <QuantityButton
//                   label="+"
//                   onPress={() => incrementQty(item.id)}
//                 />
//               </View>

//               {/* Line total */}
//               <Text className="text-neutral-100 font-semibold text-base w-20 text-right">
//                 {formatNaira(lineTotal)}
//               </Text>
//             </View>
//           );
//         }}
//         ListEmptyComponent={
//           <View className="py-20 items-center">
//             <Text className="text-neutral-500">
//               Cart is empty.
//             </Text>
//           </View>
//         }
//       />

//       {/* Summary */}
//       <View className="mt-6 bg-neutral-900 rounded-2xl border border-neutral-800 p-4">
//         <View className="flex-row items-center justify-between mb-2">
//           <Text className="text-neutral-400 text-sm">Subtotal</Text>
//           <Text className="text-neutral-100 text-sm font-medium">
//             {formatNaira(subtotal)}
//           </Text>
//         </View>

//         <View className="flex-row items-center justify-between mb-2">
//           <Text className="text-neutral-400 text-sm">
//             Delivery Fee
//           </Text>
//           <Text className="text-neutral-100 text-sm font-medium">
//             {formatNaira(deliveryFee)}
//           </Text>
//         </View>

//         <View className="h-px bg-neutral-800 my-2" />

//         <View className="flex-row items-center justify-between">
//           <Text className="text-neutral-100 text-base font-semibold">
//             Total
//           </Text>
//           <Text className="text-neutral-100 text-base font-semibold">
//             {formatNaira(total)}
//           </Text>
//         </View>

//         <TouchableOpacity
//           onPress={handleCheckout}
//           className="mt-4 bg-neutral-100 rounded-xl py-4 items-center"
//           activeOpacity={0.9}
//         >
//           <Text className="text-neutral-900 font-semibold text-base">
//             Checkout
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }























import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import { useCartStore } from "../store/cartStore";
import QuantityButton from "../components/QuantityButton";
import { formatNaira } from "../utils/currency";

export default function CartSheet() {
  const items = useCartStore((state) => state.items);
  const incrementQty = useCartStore((state) => state.incrementQty);
  const decrementQty = useCartStore((state) => state.decrementQty);
  const clearCart = useCartStore((state) => state.clearCart);
  const totals = useCartStore((state) => state.totals);

  const { subtotal, deliveryFee, total } = totals();

  const handleCheckout = () => {
    Alert.alert("Order placed", "Your food is on the way 😋");
  };

  return (
    <SafeAreaView style={styles.screen}>
      {/* drag indicator */}
      <View style={styles.dragIndicator} />

      {/* header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Your Cart</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Clear Cart</Text>
        </TouchableOpacity>
      </View>

      {/* Cart Items */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => {
          const lineTotal = item.price * item.qty;
          return (
            <View style={styles.cartItemRow}>
              <View style={styles.itemInfoBlock}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPriceEach}>
                  {formatNaira(item.price)} each
                </Text>
              </View>

              {/* Qty controls */}
              <View style={styles.qtyControls}>
                <QuantityButton
                  label="-"
                  onPress={() => decrementQty(item.id)}
                />
                <Text style={styles.qtyText}>{item.qty}</Text>
                <QuantityButton
                  label="+"
                  onPress={() => incrementQty(item.id)}
                />
              </View>

              {/* line total */}
              <Text style={styles.lineTotal}>{formatNaira(lineTotal)}</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBlock}>
            <Text style={styles.emptyText}>Cart is empty.</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Summary */}
      <View style={styles.summaryBox}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>
            {formatNaira(subtotal)}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>
            {formatNaira(deliveryFee)}
          </Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.summaryRow}>
          <Text style={styles.summaryTotalLabel}>Total</Text>
          <Text style={styles.summaryTotalLabel}>
            {formatNaira(total)}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleCheckout}
          activeOpacity={0.9}
          style={styles.checkoutBtn}
        >
          <Text style={styles.checkoutText}>Checkout</Text>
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
  red400: "#f87171",
  white: "#fff",
  black: "#000",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.neutral950,
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  dragIndicator: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.neutral700,
    alignSelf: "center",
    marginBottom: 16,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitle: {
    color: COLORS.neutral100,
    fontSize: 20,
    fontWeight: "600",
  },
  clearText: {
    color: COLORS.red400,
    fontSize: 14,
    fontWeight: "500",
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.neutral800,
  },

  cartItemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  itemInfoBlock: {
    flex: 1,
  },
  itemName: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "500",
  },
  itemPriceEach: {
    color: COLORS.neutral500,
    fontSize: 14,
  },
  qtyControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  qtyText: {
    color: COLORS.neutral100,
    width: 24,
    textAlign: "center",
    fontWeight: "600",
  },
  lineTotal: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "600",
    width: 80,
    textAlign: "right",
  },

  emptyBlock: {
    paddingVertical: 80,
    alignItems: "center",
  },
  emptyText: {
    color: COLORS.neutral500,
  },

  summaryBox: {
    marginTop: 24,
    backgroundColor: COLORS.neutral900,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.neutral800,
    padding: 16,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: {
    color: COLORS.neutral400,
    fontSize: 14,
  },
  summaryValue: {
    color: COLORS.neutral100,
    fontSize: 14,
    fontWeight: "500",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.neutral800,
    marginVertical: 8,
  },
  summaryTotalLabel: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "600",
  },
  checkoutBtn: {
    marginTop: 16,
    backgroundColor: COLORS.neutral100,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  checkoutText: {
    color: COLORS.neutral950,
    fontSize: 16,
    fontWeight: "600",
  },
});
