import { PressableButtonTypeProps } from "@/src/types/global-type";
import { Pressable, PressableProps, Text } from "react-native";

export default function PressableButton<T extends PressableProps>({
  children,
  pressableClassName,
  textClassName,
  ...pressableProps
}: PressableButtonTypeProps<T>) {
  return (
    <Pressable className={`w-1/2 rounded-t-md p-4 ${pressableClassName || ""}`}>
      <Text className={`text-center uppercase ${textClassName || ""}`}>
        {children}
      </Text>
    </Pressable>
  );
}
