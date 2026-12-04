import { ThemedButton } from "@/components/atoms/ThemedButton";
import { ThemedText } from "@/components/atoms/ThemedText";
import ProfileScreen from "@/components/organisms/ProfileScreen";
import { useAuth } from "@/contexts/AuthContext";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfilePage() {
    const { user, showLogin } = useAuth();
    if (user) return <ProfileScreen />;

    return (
        <SafeAreaView className="flex-1 bg-[#F9F9F2]">
            <View className="flex-1 items-center justify-center px-8 gap-4">
                <ThemedText weight="bold" className="text-2xl text-center tracking-widest text-[#512432]">ESTÁS COMO INVITADO</ThemedText>
                <ThemedText weight="regular" className="text-base text-center text-[#512432]">
                    Inicia sesión para guardar favoritos y administrar tu cuenta.
                </ThemedText>
                <ThemedButton variant="default" className="bg-[#99884C] px-8 mt-2" onPress={showLogin}>
                    INICIAR SESIÓN / CREAR CUENTA
                </ThemedButton>
            </View>
        </SafeAreaView>
    );
}
