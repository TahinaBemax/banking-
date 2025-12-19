import { ReactNode } from "react";
import { TouchableOpacity, Text } from "react-native";

type ExchangeKeyboardProps = {
  onPress: any;
  children: ReactNode;
};

export default function ExchangeKeyboard(exchangeProps: ExchangeKeyboardProps) {
  return (
    <TouchableOpacity 
      onPress={exchangeProps.onPress}
      className="bg-primary shadow-slate-300 w-[30%] p-4 rounded-md"
    >
      <Text className="text-white font-bold text-center text-2xl">{exchangeProps.children}</Text>
    </TouchableOpacity>
  );
}
