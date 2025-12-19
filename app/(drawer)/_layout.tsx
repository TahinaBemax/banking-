import CustomDrawerContent from "@/src/components/common/CustomDrawer";
import { drawerScreenList } from "@/src/constants/constant";
import { FontAwesome } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DrawerLayout() {
  return (
    <SafeAreaView className="flex-1">
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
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
              drawerIcon: () => (
                <View className="w-[30px] h-[30px] center">
                  <FontAwesome
                    name={screen.iconName}
                    size={25}
                    color={"white"}
                  />
                </View>
              ),
              drawerLabelStyle: {...style.label},
            }}
          />
        ))}
      </Drawer>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: "#004873",
    flex: 1,
  },
  label: {
    color: "#fff",
    flex: 1,
    marginLeft: 10
  }
});
