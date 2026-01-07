import { ReactNode } from "react";
import { Text, View } from "react-native";
import FormSelect from "../../common/form/FormSelect";

type ExchangeFieldProps = {
  control: any;
  name: string;
  options: any;
  children: ReactNode;
};

export default function ExchangeField(exchangeProps: ExchangeFieldProps) {
  return (
    <View className="w-full flex-row justify-between gap-2 items-center">
      <FormSelect
        containerClassName="w-[120px]"
        name={exchangeProps.name}
        control={exchangeProps.control}
        options={exchangeProps.options}
      />
      <Text className="border p-[10px] flex-1 mt-[-6px] border-gray-400 text-end text-primary rounded-md text-4xl">
        {exchangeProps.children}
      </Text>
    </View>
  );
}
