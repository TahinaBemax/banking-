import { FieldValues } from "react-hook-form";
import { TextInput, TextInputProps, View, Text } from "react-native";

export type AuthInputTypeProps<T extends FieldValues> = {
  message?: string;
  label?: string;
} & TextInputProps;

export default function AuthInput<T extends FieldValues>(
  props: AuthInputTypeProps<T>
) {
  return (
    <View className="my-1">
        { props.label ? <Text className="text-primary">{props.label}</Text> : null}
        <TextInput {...props}
          className={`input-base ${props.message ? 'border-red-500' : 'border-gray-400'} `}
        />
    </View>
  );
}
