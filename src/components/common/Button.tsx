import { ReactNode } from "react";
import { TouchableOpacity, Text } from "react-native";

export default function Button(
  { children, className, textClassName = "text-white" ,...props }
){
  return (
    <TouchableOpacity
      className={`rounded-full p-4 center my-3 ${className}`}
      {...props}
    >
      <Text className={`uppercase w-full text-center ${textClassName}`}>{children}</Text>
    </TouchableOpacity>
  );
}
