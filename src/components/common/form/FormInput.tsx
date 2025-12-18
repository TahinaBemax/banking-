import { TextInput } from "react-native";

export function FormInput({ error, ...props }) {
  return (
    <TextInput
      className={`input-base + ${error ? "border-red-500" : "border-gray-400"}`}
      {...props}
    />
  );
}
