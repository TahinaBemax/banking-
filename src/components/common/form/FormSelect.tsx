import { Controller, FieldValues } from "react-hook-form";
import { FormItem } from "./FormItem";
import { FormError } from "./FormError";
import { Picker } from "@react-native-picker/picker";
import { FormLabel } from "./FormLabel";
import { View } from "react-native";
import { FormSelectTypeProps } from "@/src/types/global-type";

export default function FormSelect({
  control,
  name,
  label,
  rules,
  isLabelUppercase = true,
  containerClassName,
  options,
}: FormSelectTypeProps) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState }) => (
        <FormItem
          className={` ${containerClassName ? containerClassName : "flex-1"}`}
        >
          {label && (
            <FormLabel isUppercase={isLabelUppercase}>{label}</FormLabel>
          )}

          <View
            className={`border my-2 border-gray-400 rounded-md overflow-hidden 
                    ${fieldState.error ? "border-red-500" : "border-gray-300"} 
                `}
          >
            <Picker selectedValue={value} onValueChange={onChange}>
              {options.map((opt) => (
                <Picker.Item color="gray" 
                  key={opt.value}
                  label={opt.label}
                  value={opt.value}
                />
              ))}
            </Picker>
          </View>
          <FormError message={fieldState.error?.message} />
        </FormItem>
      )}
    />
  );
}
