import {
    Image,
    Text,
    View
} from 'react-native';

import { Feather } from "@expo/vector-icons";
import logo from '../assets/images/logo.png';
import perfil from '../assets/images/perfil.png';
import FooterMenu from "../components/FooterMenu";

import { style } from '../src/style/styles';

export default function Mais() {
    return (
        <View style={style.container}>

            <View style={{ alignItems: "center", width: "100%" }}>
                <Image source={logo} style={{ width: 180, height: 70, resizeMode: "contain" }} />

                <View
                    style={{
                        alignItems: "center",
                        padding: 14,
                        backgroundColor: "#F1F5F4",
                        width: "100%",
                        marginBottom: 25,
                    }}
                >
                    <Text style={{ color: "#717F7F", fontSize: 18 }}>Perfil</Text>
                </View>
            </View>

            <View style={{ alignItems: "center", width: "100%" }}>
                <Image source={perfil} style={{ width: 120, height: 120, marginBottom: 20 }}   resizeMode="contain"
/>

                <View
                    style={{
                        flexDirection: "row",
                        width: "90%",
                        justifyContent: "space-between",
                        marginBottom: 10,
                    }}
                >
                    <View>
                        <Text style={{ fontWeight: "600",  fontSize: 18 }}>Nome:</Text>
                        <Text style={{ fontWeight: "600", fontSize: 18  }}>Usuario001</Text>
                    </View>

                    <View>
                        <Text style={{ fontWeight: "600" }}>Classe:</Text>
                        <Text style={{ fontWeight: "600", fontSize: 18  }}>Bolsista</Text>
                    </View>
                </View>

                <View
                    style={{
                        flexDirection: "row",
                        width: "90%",
                        justifyContent: "space-between",
                        marginBottom: 10,
                    }}
                >
                    <View>
                        <Text style={{ fontWeight: "600", fontSize: 18  }}>Matrícula:</Text>
                        <Text style={{ fontWeight: "600", fontSize: 18  }}>1400200</Text>
                    </View>

                    <View>
                        <Text style={{ fontWeight: "600", fontSize: 18 }}>Data:</Text>
                        <Text style={{ fontWeight: "600", fontSize: 18 }}> 99/99/9999</Text>
                    </View>
                </View>

                <View style={{ width: "90%", marginTop: 15 }}>
                    <Text style={{ fontWeight: "600",fontSize: 18 }}>Descrição:</Text>
                    <Text style={{ marginTop: 4, fontSize: 18 }}>
                        Breve descrição do usuário sobre sua função e etc...
                        Breve descrição do usuário sobre sua função e etc...

                    </Text>
                     <Feather
                                    name="edit"
                                    size={22}
                                    color="blue"
                                    style={{ width: "20%" }}
                                />
                </View>
            </View>

            <FooterMenu></FooterMenu>
        </View>
    );
}
