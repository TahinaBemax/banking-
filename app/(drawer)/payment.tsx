import Header from "@/src/components/common/Header";
import RoundCard from "@/src/components/features/RoundCard";
import { choices } from "@/src/data/transaction-data";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function PaymentScreen() {

  return (
    <ScrollView
      className="flex-1"
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <Header>
        <View className="flex-row gap-4 p-8">
          <View>
            {/* icon */}
            <FontAwesome name="user-circle" size={70} color={"white"} />
          </View>

          <View className="gap-2">
            <Text className={`text-secondary uppercase`}>Balance</Text>
            <Text className="h1">$4,180.20</Text>
          </View>
        </View>
      </Header>

      <View className="flex-1 p-6 gap-6 flex-wrap flex-row items-center justify-between">
        {choices.map((choice, i) => (
          <RoundCard
            key={i}
            iconName={choice.iconName}
            textName={choice.textName}
            bgColor={choice.bgColor}
            className={choice.className}
          />
        ))}

        <View className="w-full p-4">
          <Pressable className="flex-row justify-end items-center"  onPress={() => alert("More Info...")}>
            <Text className="text-secondary underline">More</Text>
            <MaterialIcons name="chevron-right" size={25} color={"cyan"} />
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
