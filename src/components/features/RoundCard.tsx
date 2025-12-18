import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export default function RoundCard({
  iconName,
  textName,
  bgColor,
  className,
}: {
  iconName: any;
  textName: string;
  bgColor?: string;
  className?: string;
}) {
  return (
    <TouchableOpacity 
        className="center gap-1 w-[100px] h-[100px]">
      <View
        className={`rounded-full w-[70px] h-[70px] center ${className || ``}`}
        style={ bgColor ? { backgroundColor: bgColor || "" } : {}}
      >
        <MaterialIcons name={iconName} size={40} color={"white"} />
      </View>
      <Text className="text-muted">{textName}</Text>
    </TouchableOpacity>
  );
}
