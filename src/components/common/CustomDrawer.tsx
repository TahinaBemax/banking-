import { MaterialIcons } from "@expo/vector-icons";
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { router } from "expo-router";
import React from "react";
import { Alert, View, StyleSheet } from "react-native";

export default function CustomDrawerContent(props: any) {
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          router.replace("/(auth)/login");
        },
      },
    ]);
  };

  return (
    <DrawerContentScrollView style={style.container} {...props}>
      <DrawerItemList {...props} />

      <View>
        <DrawerItem 
            label="Logout" 
            icon={ () => (
                <View className="w-[30px] h-[30px] center">
                  <MaterialIcons
                    name={"logout"}
                    size={25}
                    color={"white"}
                  />
                </View>
            )} 
            labelStyle={style.label} onPress={handleLogout} />
      </View>
    </DrawerContentScrollView>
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
    marginLeft: 10,
    backgroundColor: "fff",
    borderRadius: 9999
  },
  button: {
  }
});
