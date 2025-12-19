import Header from "@/src/components/common/Header";
import Transaction from "@/src/components/features/Transaction";
import { transactions } from "@/src/data/transaction-data";
import { MaterialIcons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View>
      <Header>
        <View className="center">
          <MaterialIcons
            name="supervised-user-circle"
            size={150}
            color={"white"}
          />
          <Text className="uppercase text-white text-2xl">Tahina Bemax</Text>
          <Text className="text-gray-300 text-base">your.email@gmail.com</Text>

          <View className="bg-white rounded-xl p-4 my-3 w-9/12">
            <Text className="text-secondary uppercase text-center text-2xl font-semibold">
              Balance
            </Text>
            <Text className="text-primary my-3 uppercase text-center text-5xl font-bold">
              $4,180.20
            </Text>

            <TouchableOpacity className="bg-primary rounded-md p-2" onPress={() => {router.navigate('/transaction/transfert')}}>
              <Text className="text-white text-center uppercase">Transfert</Text>
            </TouchableOpacity>
          </View>
        </View>
       </Header> 
      {/* ACCOUNT INFO */}

      {/* TRANSACTIONS HISTORY */}
      <View className="bg-white rounded-md m-4 shadow-slate-400">
        <Text className="sub-title my-4">Latest Transactions</Text>

        <View className="max-h-72 overflow-hidden">
          {transactions.map((t, index) => (
            <Transaction transaction={t} key={index} />
          ))}
        </View>

        <View className="flex-row justify-end items-center w-full  p-4">
          <Link href="/login" className="text-secondary underline">
            More
          </Link>
          <MaterialIcons name="chevron-right" size={25} color={"cyan"} />
        </View>
      </View>
    </View>
  );
}
