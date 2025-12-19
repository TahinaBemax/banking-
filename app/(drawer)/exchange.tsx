import ExchangeIcon from "@/src/components/common/exchange-icon";
import FormContainer from "@/src/components/common/form/FormContainer";
import Header from "@/src/components/common/Header";
import ExchangeField from "@/src/components/features/exchange/exchangeField";
import ExchangeKeyboard from "@/src/components/features/exchange/exchangeKeyboard";
import { ExchangeType } from "@/src/types/global-type";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";

export default function ExchangeScreen() {
  const keyboards = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    ".",
    "0",
    "Del",
  ];
  const devises = [
    { label: "Dollars", value: 0 },
    { label: "Euro", value: 1 },
  ];

  const [amount, setAmount] = useState("0");
  const [convertedAmount, setConvertedAmount] = useState("0");
  const { control, watch } = useForm<ExchangeType>();

  const originDevise = watch("origin_devise");
  const targetDevise = watch("target_devise");

  function showResult(input: string) {
    let newAmount = amount;
    const cours = [1.12, 0.9];

    if (amount === "0" && input !== "." && input !== "Del") {
      newAmount = input;
    } else if (input === "Del") {
      newAmount = newAmount.length === 1 ? "0" : newAmount.slice(0, newAmount.length - 1);
    } else {
      newAmount += input;
    }
    setAmount(newAmount);

    if (originDevise !== targetDevise)  {
      const result = parseFloat(newAmount) * cours[targetDevise];
      setConvertedAmount(result.toFixed(2));
    } else {
      setConvertedAmount(newAmount);
    }

  }

  function handleKeyboardPress(input: string) {
    showResult(input); // Call the submit function after updating the amount
  }

  return (
    <View className="flex-1">
      <Header />
      {/*  */}
      <View className="bg-white p-4 flex-1 ">
        <ExchangeIcon containerClassName="h-1/4" />

        {/* Resultat */}
        <FormContainer className="flex-1 center">
          <ExchangeField
            name="origin_devise"
            control={control}
            options={devises}
          >
            {amount}
          </ExchangeField>

          <Text className="text-muted uppercase">Convert TO</Text>

          <ExchangeField
            name="target_devise"
            control={control}
            options={devises}
          >
            {convertedAmount}
          </ExchangeField>
        </FormContainer>

        <View className="flex-1 flex-row flex-wrap justify-between gap-3">
          {keyboards.map((n, i) => (
            <ExchangeKeyboard key={i} onPress={() => handleKeyboardPress(n)}>
              {n}
            </ExchangeKeyboard>
          ))}
        </View>
      </View>
    </View>
  );
}
