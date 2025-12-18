import { TouchableOpacity, Text } from "react-native";

export default function Button({ children, className, ...props }) {
  return (
    <TouchableOpacity
      className={`rounded-full p-4 center my-3 ${className}`}
      {...props}
    >
      <Text className="text-white uppercase w-full text-center">{children}</Text>
    </TouchableOpacity>
  );
}
