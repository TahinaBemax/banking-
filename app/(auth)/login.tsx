import AuthInput from "@/src/components/features/auth/authInput";
import { authentication } from "@/src/services/Authentication";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [username, setUsername] = useState("tahina");
  const [password, setPassword] = useState("admin");

  const handleLogin = () => {
      setMessage('');
      
      if(!message || !password){
          setMessage('Please fill in all fields');
          return;
        }
        
        setLoading(true);
        const isAuth = authentication(username, password);
        
        if (!isAuth) {
        setMessage("Bad Credentials");
        setLoading(false);
        return;
        }

        router.replace("../(drawer)");
  };

  return (
    <SafeAreaView className="flex-1">
      {/* Header */}
      <View className="bg-primary center h-1/2 gap-10">
        <Text className="uppercase text-4xl text-white"> Welcome!</Text>
        <FontAwesome name="bank" size={150} color="white" />
      </View>

      {/* Form */}

      <View className="flex-1 center p-5">
        <View className="w-full">
            {
                message ? (
                    <Text className="text-red-500 text-center font-bold">{message}</Text>
                ) : null
            }
          <AuthInput
            label="Username or Email"
            message={message}
            placeholder="Username or Email"
            keyboardType="email-address"
            value={username}
            className={"input-base"}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <AuthInput
            label="Password"
            message={message}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="input-base"
          />

          <TouchableOpacity className="btn-primary" onPress={handleLogin}>
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white">Log In</Text>
            )}
          </TouchableOpacity>
        </View>

        <View className="w-full center">
          <Link href={"/"} className="text-secondary underline">
            Forgot Password?
          </Link>
          <Text className="my-3">
            New to Bank Apps?
            <Link href={"/register"} className="text-secondary underline">
              {" "}
              Sign Up
            </Link>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
