import { FontAwesome } from "@expo/vector-icons";
import { View } from "react-native";

export default function ExchangeIcon({containerClassName} : {containerClassName?: string}) {
  return (
    <View className={`flex-row center gap-4 ${containerClassName || ''}`}>
      <FontAwesome name="credit-card" size={50} color={"cyan"} />
      <FontAwesome name="exchange" size={50} color={"cyan"} />
      <FontAwesome name="credit-card" size={50} color={"cyan"} />
    </View>
  );
}
