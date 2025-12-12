import { router } from "expo-router";
import { Image, Text, View } from "react-native-web";
import logo from '../assets/images/logo.png';
import FooterMenu from "../components/FooterMenu";
import PrimaryButton from '../components/primaryButton';
import { style } from '../src/style/styles';



export default function InserirRelatorio() {
    return (
        <View style={style.container}>
            <View style=
                {{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                }}>
                <Image source={logo} />
                <View
                    style=
                    {{
                        alignItems: 'center',
                        padding: 14, backgroundColor: '#F1F5F4',
                        justifyContent: 'cennter', width: '100%',
                        marginBottom: 82
                    }}>
                    <Text style={{ color: '#717F7F', fontWeight: 'thin', fontSize: 18 }}>Relatorios</Text>
                </View>
            </View>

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
                    <Text style={{ width: "30%", fontWeight: "bold", fontSize: 18 }}>Título</Text>
                    <Text style={{ width: "20%", fontWeight: "bold", fontSize: 18 }}>Tipo</Text>
                    <Text style={{ width: "20%", fontWeight: "bold", fontSize: 18 }}>Data</Text>
                    <Text style={{ width: "20%", fontWeight: "bold", fontSize: 18 }}>Visualizar</Text>
                </View>

                {[
                    { titulo: "Relatório 1", tipo: "PDF", data: "10/05/2025" },
                    { titulo: "Relatório 2", tipo: "Excel", data: "11/05/2025" },
                    { titulo: "Relatório 3", tipo: "PDF", data: "12/05/2025" },
                    { titulo: "Relatório 4", tipo: "Word", data: "14/05/2025" },
                    { titulo: "Relatório 5", tipo: "PDF", data: "15/05/2025" },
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
                        <Text style={{ width: "20%", fontSize: 16, color: '#838F8F'  }}>{item.data}</Text>

                        <Text
                            style={{
                                width: "20%",
                                color: "blue",
                                textDecorationLine: "underline",
                            }}
                        >
                            Abrir
                        </Text>
                    </View>
                ))}
            </View>


            <PrimaryButton
                title="Novo Relatorio"
                onPress={() => router.push("/InserirRelatorio")}
            />

        <FooterMenu></FooterMenu>
        </View>
    )
}