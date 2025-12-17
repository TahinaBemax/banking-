import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, useRouter } from "expo-router";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
    const router = useRouter();

    const handleLogin = () => {
        router.replace('../(drawer)');
    };

  return (
    <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="bg-primary center h-1/2 gap-10">
            <Text className="uppercase text-4xl text-white"> Welcome!</Text>
            <FontAwesome name="bank" size={150} color="white"/>
        </View>

        {/* Form */}

        <View className="flex-1 center p-5">
            <View className="w-full">
                <TextInput placeholder="Username or Email" keyboardType="email-address" className="input-base"/>
                <TextInput placeholder="Password" keyboardType="visible-password" className="input-base"/>
                <TouchableOpacity className="btn-primary" onPress={handleLogin}>
                    <Text className="text-white">Log In</Text>
                </TouchableOpacity>
            </View>

            <View className="w-full center">
                <Link href={'/'} className="text-secondary underline">Forgot Password?</Link>
                <Text className="my-3">
                    New to Bank Apps? 
                    <Link href={'/register'} className="text-secondary underline"> Sign Up</Link>
                </Text>
            </View>
        </View>
    </SafeAreaView>
  );
}
