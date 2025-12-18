import { Text } from "react-native";

export function FormError({ message }) {
  if (!message) return null;

  return (
    <Text style={{ color: "red", fontSize: 12 }}>
      {message}
    </Text>
  );
}
