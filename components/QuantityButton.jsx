// import { TouchableOpacity, Text } from "react-native";

// export default function QuantityButton({ label, onPress }) {
//   return (
//     <TouchableOpacity
//       onPress={onPress}
//       className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 items-center justify-center"
//       activeOpacity={0.8}
//     >
//       <Text className="text-neutral-100 text-base font-semibold">
//         {label}
//       </Text>
//     </TouchableOpacity>
//   );
// }










import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function QuantityButton({ label, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.btn}
    >
      <Text style={styles.btnText}>{label}</Text>
    </TouchableOpacity>
  );
}

const COLORS = {
  neutral800: "#262626",
  neutral700: "#404040",
  neutral100: "#fafafa",
};

const styles = StyleSheet.create({
  btn: {
    width: 32, // w-8
    height: 32, // h-8
    borderRadius: 16, // rounded-full
    backgroundColor: COLORS.neutral800,
    borderWidth: 1,
    borderColor: COLORS.neutral700,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: COLORS.neutral100,
    fontSize: 16,
    fontWeight: "600",
  },
});
