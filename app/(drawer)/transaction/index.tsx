import Header from "@/src/components/common/Header";
import { FontAwesome } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function QRCodeScreen(){
    return (
        <View className="flex-1">
            <Header />

            {/* QR CODE */}
            <View className="bg-primary h-[30rem] center gap-4">
                <Text className="h2">Scan this QR Code</Text>

                <View className="bg-white center rounded-md w-[16rem] h-[16rem] ">
                    <FontAwesome name="qrcode" size={235} />
                </View>

                <View className="center mt-4">
                    <Text className="h2">Tahina Bemax</Text>
                    <Text className="text-gray-300 w-full" style={{letterSpacing: 1.2}}>your-email@gmail.com</Text>
                </View>
            </View>   

            {/* BARCODE */}
            <View className="center flex-1 gap-4">
                <Text className="text-muted">Try BARCODE</Text>

                <View>
                    <FontAwesome name="barcode" size={85} />
                </View>

                <View className="center">
                    <Text className="text-muted">Can't scan the QR Code ?</Text>
                    <Text className="text-muted">Try <Link href="/" className="text-link">Bank Account</Link></Text>
                </View>
            </View>
        </View>
    )
}