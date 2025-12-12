import { Entypo, Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { TouchableOpacity, View } from "react-native";

export default function FooterMenu() {
    const router = useRouter();
    const pathname = usePathname(); 

    const isActive = (route) => pathname.startsWith(route);

    return (
        <View
            style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 70,
                backgroundColor: "#A3CDC8",
                flexDirection: "row",
                justifyContent: "space-evenly",
                alignItems: "center",
            }}
        >
            <TouchableOpacity onPress={() => router.push("/Home")}>
                <Ionicons
                    name="home"
                    size={30}
                    color={isActive("/Home") ? "#000" : "#5C6B6A"}
                />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/Relatorio")}>
                <Ionicons
                    name="document-text-outline"
                    size={30}
                    color={isActive("/Relatorio") ? "#000" : "#5C6B6A"}
                />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/Apiario")}>
                <Ionicons
                    name="camera-outline"
                    size={30}
                    color={isActive("/Apiario") ? "#000" : "#5C6B6A"}
                />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/Usuarios")}>
                <Ionicons
                    name="person-outline"
                    size={30}
                    color={isActive("/Usuarios") ? "#000" : "#5C6B6A"}
                />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/Mais")}>
                <Entypo
                    name="dots-three-horizontal"
                    size={26}
                    color={isActive("/Mais") ? "#000" : "#5C6B6A"}
                />
            </TouchableOpacity>
        </View>
    );
}
