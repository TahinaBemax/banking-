import { Drawer } from "expo-router/drawer";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DrawerLayout() {
  return (
    <SafeAreaView className="flex-1">
        <Drawer 
          screenOptions={{ 
            headerShown: false,
            drawerType: "front",
          }}
        >
          <Drawer.Screen
            name="index"
            options={{
              drawerLabel: "Home",
              title: "Home",
            }}
            />

          <Drawer.Screen
            name="account"
            options={{
              drawerLabel: "Account",
              title: "Account",
            }}
            />

          <Drawer.Screen
            name="addCard"
            options={{
              drawerLabel: "Add Card",
              title: "Add Card",
            }}
            />

          <Drawer.Screen
            name="transaction/index"
            options={{
              drawerLabel: "QR Code",
              title: "QR Code",
            }}
          />

          <Drawer.Screen
            name="transaction/transfert"
            options={{
              drawerLabel: "Transfert",
              title: "Transfert",
            }}
          />
        </Drawer>
    </SafeAreaView>
  );
}
