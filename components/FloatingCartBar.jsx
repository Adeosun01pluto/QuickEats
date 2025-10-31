// import { View, Text, TouchableOpacity } from "react-native";
// import { useCartStore } from "../store/cartStore";
// import { useRouter } from "expo-router";
// import { MotiView, AnimatePresence } from "moti";
// import { formatNaira } from "../utils/currency";

// export default function FloatingCartBar() {
//   const router = useRouter();
//   const items = useCartStore((state) => state.items);
//   const totals = useCartStore((state) => state.totals);

//   if (items.length === 0) return null;

//   const { subtotal } = totals();

//   // total item count
//   const count = items.reduce((sum, i) => sum + i.qty, 0);

//   return (
//     <AnimatePresence>
//       <MotiView
//         from={{ opacity: 0, translateY: 50 }}
//         animate={{ opacity: 1, translateY: 0 }}
//         exit={{ opacity: 0, translateY: 50 }}
//         transition={{ damping: 14 }}
//         className="absolute left-4 right-4 bottom-6 rounded-2xl bg-neutral-100"
//         style={{
//           shadowColor: "#000",
//           shadowOpacity: 0.4,
//           shadowRadius: 12,
//           shadowOffset: { width: 0, height: 8 },
//           elevation: 10,
//         }}
//       >
//         <TouchableOpacity
//           onPress={() => router.push("/cart")}
//           className="flex-row items-center justify-between px-4 py-4"
//           activeOpacity={0.9}
//         >
//           <Text className="text-neutral-900 font-semibold">
//             {count} item{count > 1 ? "s" : ""} • {formatNaira(subtotal)}
//           </Text>
//           <Text className="text-neutral-900 font-semibold">
//             View Cart →
//           </Text>
//         </TouchableOpacity>
//       </MotiView>
//     </AnimatePresence>
//   );
// }















import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useCartStore } from "../store/cartStore";
import { useRouter } from "expo-router";
import { MotiView, AnimatePresence } from "moti";
import { formatNaira } from "../utils/currency";

export default function FloatingCartBar() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const totals = useCartStore((state) => state.totals);

  if (items.length === 0) return null;

  const { subtotal } = totals();

  // total item count
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AnimatePresence>
      <MotiView
        from={{ opacity: 0, translateY: 50 }}
        animate={{ opacity: 1, translateY: 0 }}
        exit={{ opacity: 0, translateY: 50 }}
        transition={{ damping: 14 }}
        style={styles.wrapper}
      >
        <TouchableOpacity
          onPress={() => router.push("/cart")}
          activeOpacity={0.9}
          style={styles.innerRow}
        >
          <Text style={styles.cartTextLeft}>
            {count} item{count > 1 ? "s" : ""} • {formatNaira(subtotal)}
          </Text>
          <Text style={styles.cartTextRight}>View Cart →</Text>
        </TouchableOpacity>
      </MotiView>
    </AnimatePresence>
  );
}

const COLORS = {
  neutral100: "#fafafa",
  neutral900: "#171717",
  black: "#000000",
};

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 16, // left-4
    right: 16, // right-4
    bottom: 24, // bottom-6
    borderRadius: 16, // rounded-2xl
    backgroundColor: COLORS.neutral100,

    shadowColor: COLORS.black,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },

  innerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16, // px-4
    paddingVertical: 16, // py-4
  },

  cartTextLeft: {
    color: COLORS.neutral900,
    fontWeight: "600",
    fontSize: 14,
  },

  cartTextRight: {
    color: COLORS.neutral900,
    fontWeight: "600",
    fontSize: 14,
  },
});
