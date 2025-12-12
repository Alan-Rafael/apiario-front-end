
import {
    Image,
    Text,
    View
} from 'react-native';


import { router } from "expo-router";
import { TouchableOpacity } from "react-native";
import comeia from '../assets/images/comeialogo.png';
import logo from '../assets/images/logo.png';
import FooterMenu from "../components/FooterMenu";
import PrimaryButton from '../components/primaryButton';

import { style } from '../src/style/styles';

export default function Home() {
    return (
        <View style={style.container}>
            <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',

            }}>
                <Image source={logo} resizeMode="contain" />
                <View
                    style={{
                        alignItems: 'center',
                        padding: 14, backgroundColor: '#F1F5F4',
                        justifyContent: 'cennter', width: '100%',
                        marginBottom: 82
                    }}>
                    <Text style={{ color: '#717F7F', fontWeight: 'thin', fontSize: 18 }}>Status das colmeias</Text>
                </View>
            </View>
            <View style={style.boxMid}>

                <View
                    style={{
                        width: "100%",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        paddingHorizontal: 8,
                    }}
                >
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <TouchableOpacity
                            key={i}
                            onPress={() => router.push("/Colmeia")}
                            style={{
                                width: "48%",
                                backgroundColor: "#FFFFFF",
                                borderRadius: 16,
                                padding: 14,
                                marginBottom: 18,
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: 0.12,
                                shadowRadius: 3,
                                elevation: 3,
                            }}
                        >
                            <View style={{ flexDirection: "row", alignItems: "center" }}>

                                <Image
                                    source={comeia}
                                    style={{ width: 50, height: 50, marginRight: 12 }}
                                    resizeMode="contain"
                                />

                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontWeight: "600", color: "#555" }}>
                                        Colmeia {i}
                                    </Text>

                                    <Text style={{ fontSize: 14, color: "#9BA5A5", marginTop: 2 }}>
                                        Saudável
                                    </Text>
                                </View>

                                <View
                                    style={{
                                        backgroundColor: "#4CAF50",
                                        width: 16,
                                        height: 16,
                                        borderRadius: 8,
                                    }}
                                />
                            </View>
                        </TouchableOpacity>
                    ))}

                    <View style={{ width: "100%", marginTop: 10, alignItems: "center" }}>
                        <PrimaryButton
                            title="Inserir Colmeia"
                            onPress={() => router.push("/Home")}
                        />
                    </View>
                </View>


            </View>
            <FooterMenu />

        </View>

    )
}