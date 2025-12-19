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
  const keyboards = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ".", '0', 'Del'];
  const devises = [
    { label: "$", value: 1 },
    { label: "£", value: 2 },
  ];

  const [amount, setAmount] = useState('0');
  const [convertedAmount, setConvertedAmount] = useState('0');
  const { control } = useForm<ExchangeType>();

   function showResult(input: string){
    let temp = amount;

    if(amount === '0' && input !== '.' && input !== 'Del') {
        temp = input;
    } 
    else if(input === 'Del') {
        temp = temp.length === 1 ? '0' : temp.slice(0, temp.length - 1);
    } 
    else {
        temp += input;
    }
    setAmount(temp);
    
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
          {
            keyboards.map((n, i) => (
                <ExchangeKeyboard key={i} onPress={() => showResult(n)}>
                    {n}
                </ExchangeKeyboard>
            ))
          }
        </View>
      </View>
    </View>
  );
}
