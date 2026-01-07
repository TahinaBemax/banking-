import { FormField } from "@/src/components/common/form/FormField";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Checkbox } from 'expo-checkbox';
import { Link } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Register () {
    const [isChecked, setChecked] = useState(false);
    const {control, handleSubmit, reset} = useForm();

    function isDisbled() {
        return isChecked ? 'btn-primary' : 'btn-disabled';
    }
    function onSubmit(data: any) {
        reset();
        alert("Created...")
    }
    
    function cancel() {
        reset();
        setChecked(false);
    }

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
                    <FormField 
                        name="name" 
                        label="Name"
                        control={control} 
                        placeholder="Ex: Tahina Bemax" 
                        keyboardType="default"
                        rules={{ required: "Name is required" }}
                        />
                    <FormField 
                        name="bank_account" 
                        label="Bank Account"
                        control={control} 
                        placeholder="00 123" 
                        keyboardType="default"
                        rules={{ required: "Bank Account is required" }}
                    />
                    <FormField 
                        label="Email"
                        name="email" 
                        control={control} 
                        placeholder="your.email@exemple.com" 
                        keyboardType="email-address"
                        rules={{ required: "Email is required" }}
                    />
                    <FormField 
                        name="password" 
                        label="Password" 
                        control={control} 
                        placeholder="******" 
                        keyboardType="email-address"
                        rules={{ required: "Password is required" }}
                    />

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
                    <TouchableOpacity className={`${isDisbled()} w-[150px]`}
                        onPress={handleSubmit(onSubmit)}
                        disabled={!isChecked}>
                        <Text className="text-white">Sign Up</Text>
                    </TouchableOpacity>

                    <Text>Or</Text>

                    <TouchableOpacity className="btn-primary-outline w-[150px]" onPress={cancel}>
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