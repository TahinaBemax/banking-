import Header from "@/src/components/common/Header";
import { FontAwesome } from "@expo/vector-icons";
import { useForm } from "react-hook-form";
import { View, Text } from "react-native";
import { AccountFormData } from "@/src/types/account-formData";
import { FormField } from "@/src/components/common/form/FormField";
import Button from "@/src/components/common/Button";
import { ScrollView } from "react-native-gesture-handler";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

export default function AccountScreen() {
  const { control, handleSubmit, reset } = useForm<AccountFormData>();
  useFocusEffect(
    useCallback(() => {
      reset();
    }, [reset])
  );

  const onSubmit = (data: AccountFormData) => {
    console.log("Form submitted:", data);
  };

  return (
    <ScrollView>
      <Header />

      {/* Icon */}
      <View className="center h-screen py-6">
        <View className="center rounded-full bg-secondary w-[120] h-[120]">
          <FontAwesome name="user" size={80} color={"white"} />
        </View>

        {/* Form Content */}
        <View className="w-full p-6">
          <FormField
            control={control}
            name={"name"}
            label={"Your Name"}
            rules={{ required: "Name is required" }}
            placeholder="Tahina Bemax"
          />

          <FormField
            control={control}
            name={"bank_account"}
            label={"Bank Account"}
            rules={{ required: "Bank Account is required" }}
            placeholder="00 123 456"
          />

          <FormField
            control={control}
            name={"email"}
            label={"Email"}
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            }}
            placeholder="your.mail@gmail.com"
            keyboardType="email-address"
          />

          <FormField
            control={control}
            name={"password"}
            label={"password"}
            rules={{ required: "Password is required" }}
            placeholder="********"
          />

          <FormField
            control={control}
            name={"phone_number"}
            label={"phone number"}
            rules={{ required: "Phone number is required" }}
            keyboardType="phone-pad"
            placeholder="+261 00 12 345 67"
          />

          <Text className="text-gray-400 text-center">
            <Text className="text-red-500">* </Text>
            Lorem ipsum dolor sit a met consectetur adipisicing elit. Mollitia
            nesciunt
          </Text>

          <Button className="bg-primary" onPress={handleSubmit(onSubmit)}>
            Save Changes
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
