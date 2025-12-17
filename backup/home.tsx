import { MaterialIcons } from "@expo/vector-icons";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { transactions } from "./transaction-data";
import { Link } from "expo-router";

export default function Home() {
  return (
    <SafeAreaView>
      <FlatList
        className="bg-white rounded-md h-screen overflow-clip shadow-slate-400"
        data={transactions}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <View className="h-auto bg-primary">
              {/* Menu */}
              <View className="flex justify-between items-center flex-row">
                <Pressable>
                  <MaterialIcons name="menu" size={30} color="white" />
                </Pressable>

                <Pressable>
                  <MaterialIcons name="settings" size={24} color="white" />
                </Pressable>
              </View>

              {/*  */}
              <View className="center my-2">
                <MaterialIcons
                  name="supervised-user-circle"
                  size={150}
                  color={"white"}
                />
                <Text className="uppercase text-white text-2xl">
                  Tahina Bemax
                </Text>
                <Text className="text-gray-300 text-base">
                  your.email@gmail.com
                </Text>

                <View className="bg-white rounded-xl p-4 my-3 w-9/12">
                  <Text className="text-secondary uppercase text-center text-2xl font-semibold">
                    Balance
                  </Text>
                  <Text className="text-primary my-3 uppercase text-center text-5xl font-bold">
                    $4,180.20
                  </Text>

                  <TouchableOpacity className="bg-primary rounded-md p-2">
                    <Text className="text-white text-center uppercase">
                      Transfert
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <Text className="sub-title">Latest Transactions</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View className="p-4 flex-row justify-between items-start border-b border-gray-200">
            <View>
              <Text className="text-primary font-semibold">{item.title}</Text>
              <Text className="text-gray-500">{item.description}</Text>
            </View>
            <View>
              <Text
                className={
                  item.amount > 0
                    ? "text-primary font-bold"
                    : "text-red-500 font-bold"
                }
              >
                {item.amount}$
              </Text>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View className="flex-row justify-end items-center w-full text-secondary p-4">
            <Link href="/login" className="text-secondary underline">
              More
            </Link>
            <MaterialIcons name="chevron-right" size={25} color={"cyan"} />
          </View>
        }
      />
    </SafeAreaView>
  );
}
