import { View, Text } from "react-native";

export default function Transaction({ transaction }) {
  const isDeposit = (amount: number) => {
    return amount > 0 ? "text-primary font-bold" : "text-red-500 font-bold";
  };

  return (
    <View className="p-4 flex-row justify-between items-start border-b border-gray-200">
      <View>
        <Text className="text-primary font-semibold">{transaction.title}</Text>
        <Text className="text-gray-500">{transaction.description}</Text>
      </View>
      <View>
        <Text className={isDeposit(transaction.amount)}>
          {transaction.amount}$
        </Text>
      </View>
    </View>
  );
}
