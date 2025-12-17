import { useRouter } from "expo-router";

export function useLogin() {
    const router = useRouter();

    router.replace('../(app)/home');
}