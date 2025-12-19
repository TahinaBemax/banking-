import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingScreen(){
    return (
        <SafeAreaView className="flex-1">
            <View className="flex-1 center">
                <Text className="font-bold text-primary text-4xl">Loading...</Text>
            </View>
        </SafeAreaView>
    )
}