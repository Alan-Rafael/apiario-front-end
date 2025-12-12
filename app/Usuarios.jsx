import { router } from "expo-router";
import { Image, Text, View } from "react-native-web";
import logo from '../assets/images/logo.png';
import FooterMenu from "../components/FooterMenu";
import PrimaryButton from '../components/primaryButton';
import { style } from '../src/style/styles';

import { Feather } from "@expo/vector-icons";



export default function Usuarios() {

    return (
        <View style={style.container}>

            <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',

            }}>
                <Image source={logo} />
                <View
                    style={{
                        alignItems: 'center',
                        padding: 14, backgroundColor: '#F1F5F4',
                        justifyContent: 'cennter', width: '100%',
                        marginBottom: 82
                    }}>
                    <Text style={{ color: '#717F7F', fontWeight: 'thin', fontSize: 18 }}>Usuários</Text>
                </View>
            </View>

            <View style={{ width: '100%', alignItems: 'center', justifyContent: 'center', }}>

                <View style={{ width: '100%' }}>
                    <View style={{ marginTop: 20, width: "100%", paddingHorizontal: 20 }}>

                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingVertical: 10,
                                borderBottomWidth: 1,
                                borderColor: "#ccc",
                            }}
                        >
                            <Text style={{ width: "30%", fontWeight: "bold", fontSize: 18 }}>Nome</Text>
                            <Text style={{ width: "20%", fontWeight: "bold", fontSize: 18 }}>Classe</Text>
                            <Text style={{ width: "20%", fontWeight: "bold", fontSize: 18 }}>Alterar</Text>
                        </View>

                        {[
                            { titulo: "Usuário 1", tipo: "Administrador",  },
                            { titulo: "Usuário 2", tipo: "Apicultor",  },
                            { titulo: "Usuário 3", tipo: "Bolsista",  },
                            { titulo: "Usuário 4", tipo: "Bolsista",  },
                        ].map((item, index) => (
                            <View
                                key={index}
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    paddingVertical: 12,
                                    borderBottomWidth: 1,
                                    borderColor: "#eee",
                                }}
                            >
                                <Text style={{ width: "30%", fontSize: 16, color: '#838F8F' }}>{item.titulo}</Text>
                                <Text style={{ width: "20%", fontSize: 16, color: '#838F8F' }}>{item.tipo}</Text>
                                <Text style={{ width: "20%", fontSize: 16, color: '#838F8F' }}>{item.data}</Text>

                                <Feather
                                    name="edit"
                                    size={22}
                                    color="blue"
                                    style={{ width: "20%" }}
                                />

                            </View>
                        ))}
                    </View>
                </View>
                <PrimaryButton
                    title="Inserir novo usuário"
                    onPress={() => router.push("/InserirUsuario")}
                />
            </View>

        <FooterMenu></FooterMenu>
        </View>


    )
}