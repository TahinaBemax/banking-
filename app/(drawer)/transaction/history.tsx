import PressableButton from "@/src/components/common/button/PressableButton";
import Header from "@/src/components/common/Header";
import Transaction from "@/src/components/features/Transaction";
import { transactions } from "@/src/data/transaction-data";
import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function HistoryScreen(){
    const [currentPage, setCurrentPage] = useState(1);

    function precedent() {
        let current = currentPage;

        if(current > 1){
            current--;
            setCurrentPage(current);
        }
    }

    const next = () => {
        let current = currentPage;

        if(current < transactions.length){
            current++;
            setCurrentPage(current);
        }
    }

    function getPagination(max: number){
        const paginations = [];
        for (let i = 1; i <= max; i++) {
            let bg = (i === currentPage) ? "bg-secondary" : "bg-gray-200";
            let textColor = (i === currentPage) ? "text-white" : "text-primary";

            paginations.push(
                <Pressable 
                    onPress={() => setCurrentPage(i)}
                    key={i} 
                    className={`${bg} rounded-full d-flex w-8 h-8 center`}>
                    <Text className={textColor}>{i}</Text>
                </Pressable>
            );
            
        }

        return paginations;
    }

    return (
    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Header>
            <View className="flex-row justify-center items-center gap-4 mt-10">
                <PressableButton 
                    pressableClassName="bg-secondary"
                    textClassName="text-white"
                >Complete</PressableButton>
                <PressableButton
                    pressableClassName="bg-gray-400"
                    textClassName="text-white"
                >In Progress</PressableButton>
            </View>
        </Header>

        <View className="flex-1 bg-white gap-4 p-4 justify-evenly">
            <View>
                {transactions.map((t, i) => (
                    <Transaction transaction={t} key={i}/>
                ))}
            </View>

            <ScrollView 
                horizontal
                showsHorizontalScrollIndicator={false} 
                contentContainerClassName="w-full center flex-row align-bottom gap-4"
            >
                <TouchableOpacity onPress={precedent}>
                    <FontAwesome name="chevron-left" size={18} color={"black"} />
                </TouchableOpacity>
                
                <View className="flex-row center gap-3">
                    {getPagination(transactions.length)}
                </View>
                <TouchableOpacity onPress={next}>
                    <FontAwesome name="chevron-right" size={18} color={"black"} />
                </TouchableOpacity>
            </ScrollView>
        </View>
    </ScrollView>
    )
}