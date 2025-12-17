import { MaterialIcons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation, useRouter } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const navigation = useNavigation();
  const router = useRouter();

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const openSetting = () => {
    router.navigate("/settings");
  }

  return (
    <View className="bg-primary py-2 px-4 h-[50px] justify-between items-center flex-row relative">
      <Pressable onPress={openDrawer}>
        <MaterialIcons name="menu" size={30} color="white" />
      </Pressable>

      <Text className="h1">{title}</Text>

      <Pressable onPress={navigation.goBack} className="absolute left-16">
        <MaterialIcons name="chevron-left" size={30} color="white" />
      </Pressable>

      <Pressable onPress={openSetting}>
        <MaterialIcons name="settings" size={24} color="white" />
      </Pressable>
    </View>
  );
};
