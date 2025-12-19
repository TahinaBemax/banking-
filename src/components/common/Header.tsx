import { TITLE_MAP } from "@/src/constants/constant";
import { MaterialIcons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation, useRouter, useSegments } from "expo-router";
import React, { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";


export default function Header({children}: {children?: ReactNode}) {
  const navigation = useNavigation();
  const router = useRouter();
  const segments = useSegments();

  const route = segments[segments.length - 1] ?? "index";
  const title = TITLE_MAP[route] ?? "";

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const openSetting = () => {
    router.navigate("/settings");
  }

  return (
    <View className="bg-primary py-3 px-4 min-h-[50px]">
      <View className="justify-between items-center flex-row">
        <Pressable onPress={openDrawer}>
          <MaterialIcons name="menu" size={30} color="white" />
        </Pressable>

        <Text className="h1" style={{letterSpacing: 1.5}}>{title}</Text>
        
        <Pressable onPress={navigation.goBack} className={`absolute left-16 ${!title ? 'hidden' : ''}`}>
          <MaterialIcons name="chevron-left" size={30} color="white" />
        </Pressable>

        <Pressable onPress={openSetting}>
          <MaterialIcons name="settings" size={24} color="white" />
        </Pressable>
      </View>

      {/* CHILDREN */}
      {children}
    </View>
  );
};
