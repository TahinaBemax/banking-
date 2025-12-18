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
        </Drawer>
    </SafeAreaView>
  );
}
