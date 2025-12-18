import { ReactNode } from "react";
import { View } from "react-native";

export default function FormContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View className={`rounded-md p-6 bg-white ${className || ""}`}>{children}</View>
  );
}
