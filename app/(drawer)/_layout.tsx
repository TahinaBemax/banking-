import { drawerScreenList } from "@/src/constants/constant";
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
          {drawerScreenList.map((screen, i) => (
              <Drawer.Screen
                key={i}
                name={screen.name}
                options={{
                  drawerLabel: screen.drawerlabel,
                  title: screen.title,
                }}
                />
          ))}
        </Drawer>
    </SafeAreaView>
  );
}
