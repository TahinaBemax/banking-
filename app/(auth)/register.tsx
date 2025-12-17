import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Checkbox } from 'expo-checkbox';
import { Link } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Register () {
    const [isChecked, setChecked] = useState(false);

    return (
        <SafeAreaView className="flex-1 h-screen">
            {/* Header */}
            <View className="bg-primary p-6 h-auto center">
                <View className="center flex-row gap-4 mb-4">
                    <FontAwesome name="bank" size={50} color={"white"}/>
                    <FontAwesome name="link" size={40} color={"white"} className="-rotate-45"/>
                    <FontAwesome name="mobile-phone" size={70} color={"white"}/>
                </View>

                <Text className="text-white">Connect to Your Bank Account</Text>
            </View>

            {/* forms */}
            <View className="flex-1 center flex-col p-5">
                <Text className="title text-primary">Registration</Text>
                <View>
                    <TextInput placeholder="Your Name" keyboardType="default" className="input-base"/>
                    <TextInput placeholder="Bank Account" className="input-base"/>
                    <TextInput placeholder="Email" keyboardType="email-address" className="input-base"/>
                    <TextInput placeholder="Password" className="input-base"/>
                    <Text className="text-gray-400">
                        <Text className="text-red-500 mr-1">* </Text>
                        Use 5 characters with a mix of letters, numbers & symbols
                    </Text>
                </View>

                <View className="flex-row items-center w-full my-5">
                    <Checkbox value={isChecked} onValueChange={setChecked} />
                    <Text className="mx-3 text-gray-600">By Signin Up, You Agree Bank's Term of Use & Privacy Policy</Text>
                </View>

                <View className="my-5 center flex-row justify-evenly gap-3 w-full">
                    <TouchableOpacity className="btn-primary w-[150px]">
                        <Text className="text-white">Sign Up</Text>
                    </TouchableOpacity>

                    <Text>Or</Text>

                    <TouchableOpacity className="btn-primary-outline w-[150px]">
                        <Text className="text-center">Cancel</Text>
                    </TouchableOpacity>
                </View>

                <View className="w-full center">
                    <Text className="text-gray-600">
                        Already Signed Up? 
                        <Link href="/login" className="text-secondary underline"> Log in</Link>
                    </Text>
                </View>
            </View>

        </SafeAreaView>
    )
}