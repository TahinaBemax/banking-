import { View } from "react-native";

export function FormItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <View className={`mb-2 ${className || "flex-1"}`}>{children}</View>;
}
