import { Text } from "react-native";

export function FormLabel({ children, isUppercase=true }) {
  function uppercase() {
    return isUppercase ? "uppercase" : "";
  };

  return <Text className={`text-primary ${uppercase()} ` }>
    {children}
  </Text>;
}
