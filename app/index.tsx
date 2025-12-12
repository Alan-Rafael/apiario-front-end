import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Page() {
  return (
    <View style={{ padding: 20 }}>
      <Text>Bem-vindo!</Text>

      <Link href="/Login">
        Ir para Login
      </Link>
    </View>
  );
}