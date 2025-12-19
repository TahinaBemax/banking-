import Button from "@/src/components/common/Button";
import { FormField } from "@/src/components/common/form/FormField";
import { FormLabel } from "@/src/components/common/form/FormLabel";
import FormSelect from "@/src/components/common/form/FormSelect";
import Header from "@/src/components/common/Header";
import { getDays, getExpireYears, getMonths } from "@/src/helpers/helper";
import { Card } from "@/src/types/account-formData";
import { FontAwesome } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { ScrollView, Text } from "react-native-gesture-handler";

export default function AddCardScreen() {
  const { control, handleSubmit, reset } = useForm<Card>();
  useFocusEffect(
    useCallback(() => {
      reset();
    }, [reset])
  );
  const onSubmit = (data: Card) => {
    console.log("Form submitted:", data);
  };

  return (
    <ScrollView>
      <Header />

      {/* Icon */}
      <View className="center h-screen py-6">
        <View className="center rounded-full bg-secondary w-[120] h-[120]">
          <FontAwesome name="credit-card-alt" size={80} color={"white"} />
        </View>

        {/* Form Content */}
        <View className="w-full p-6">
          <FormField
            control={control}
            name={"name"}
            label={"Your Name"}
            rules={{ required: "Name is required" }}
            isLabelUppercase={true}
            placeholder="Tahina Bemax"
            containerClassName={""}
          />

          <FormField
            control={control}
            name={"card_number"}
            label={"Card Number"}
            rules={{ required: "Card Number is required" }}
            isLabelUppercase={true}
            placeholder="00 123 456"
            containerClassName={""}
          />

          {/* DROPDOWN */}
          <FormLabel isUppercase={true}>Expired Date</FormLabel>
          <View className="flex-row w-full gap-3">
            <FormSelect
              control={control}
              name={"day"}
              rules={{ required: "Day is required" }}
              isLabelUppercase={false}
              options={getDays()}
            />

            <FormSelect
              control={control}
              name={"Month"}
              rules={{ required: "Month is required" }}
              isLabelUppercase={false}
              options={getMonths()}
            />

            <FormSelect
              control={control}
              name={"Year"}
              rules={{ required: "Year is required" }}
              options={getExpireYears()}
            />
          </View>

          <FormField
            control={control}
            name={"password"}
            label={"password"}
            rules={{ required: "Password is required" }}
            isLabelUppercase={true}
            placeholder="********"
            containerClassName={""}
          />

          <FormField
            control={control}
            name={"phone_number"}
            label={"Phone Number"}
            rules={{ required: "Phone number is required" }}
            isLabelUppercase={true}
            keyboardType="phone-pad"
            placeholder="+261 00 12 345 67"
            containerClassName={""}
          />

          <Text className="text-gray-400 text-center">
            <Text className="text-red-500">* </Text>
            Lorem ipsum dolor sit a met consectetur adipisicing elit. Mollitia
            nesciunt
          </Text>

          <Text className="text-gray-400 my-2 text-center">
            <Text className="text-red-500">* </Text>
            Accusamus nobis fugiat? Alias praesentium debitis modi ipsa sed
            expedita.
          </Text>

          <Button className="bg-primary" onPress={handleSubmit(onSubmit)}>
            Link Card{" "}
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
