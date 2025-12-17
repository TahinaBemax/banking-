import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer screenOptions={{ headerShown: false }}>
      <Drawer.Screen
        name="index"
        options={{ title: "Home",  }}
      />
      <Drawer.Screen name="account" options={{ title: "Account" }} />
      {/* <Drawer.Screen name="add-card" options={{ title: "Add Card" }} />
      <Drawer.Screen name="transaction" options={{ title: "Transaction" }} />
      <Drawer.Screen name="exchange" options={{ title: "Exchange" }} />
      <Drawer.Screen name="payment" options={{ title: "Payment" }} /> */}
    </Drawer>
  );
}
