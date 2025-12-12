

import { Entypo, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
    Image,
    Text,
    TextInput,
    TouchableOpacity
} from 'react-native';
import PrimaryButton from '../components/primaryButton';

import { View } from 'react-native-web';
import logo from '../assets/images/logo.png';
import { style } from '../src/style/styles';

export default function InserirUsuario() {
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
                    <Text style={{ color: '#717F7F', fontWeight: 'thin', fontSize: 18 }}>Relatorios</Text>
                </View>
            </View>

            <View
                style={{
                    width: '84%',
                    flexDirection: 'comlumn',
                    justifyContent: 'center',
                    alignItems: 'center'

                }}
            >
                <View style={{ width: '48%' }}>
                    <Text>Nome:</Text>
                    <TextInput
                        style={{
                            borderRadius: 15,
                            padding: 9,
                            backgroundColor: '#F1F5F4',
                            color: '#A0A0A0',
                            marginTop: 5,
                        }}
                    />
                </View>

                <View style={{ width: '48%' }}>
                    <Text>Matricula:</Text>
                    <TextInput
                        style={{
                            borderRadius: 15,
                            padding: 9,
                            backgroundColor: '#F1F5F4',
                            color: '#A0A0A0',
                            marginTop: 5,
                        }}
                    />
                </View>
                 <View style={{ width: '48%' }}>
                    <Text>Classe:</Text>
                    <TextInput
                        style={{
                            borderRadius: 15,
                            padding: 9,
                            backgroundColor: '#F1F5F4',
                            color: '#A0A0A0',
                            marginTop: 5,
                        }}
                    />
                </View>
                <View style={{ width: '48%' }}>
                    <Text>Senha:</Text>
                    <TextInput
                        style={{
                            borderRadius: 15,
                            padding: 9,
                            backgroundColor: '#F1F5F4',
                            color: '#A0A0A0',
                            marginTop: 5,
                        }}
                    />
                </View>

            </View>
            <View
             style={{
                    width: '84%',
                    flexDirection: 'row',
                    justifyContent: 'space-between',

                }}
            
            >
               
            </View>

            <PrimaryButton
                title="Inserir Usuário"
                onPress={() => router.push("/Home")}
            />

            <View
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: '#A3CDC8',
                    height: 70,
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                }}
            >
                <TouchableOpacity onPress={() => router.push("/Home")}>
                    <Ionicons name="home" size={30} color="#07100F" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push("/Relatorio")}>
                    <Ionicons name="document-text-outline" size={30} color="#07100F" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push("/Apiario")}>
                    <Ionicons name="camera-outline" size={30} color="#07100F" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push("/Usuarios")}>
                    <Ionicons name="person-outline" size={30} color="#07100F" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push("/Mais")}>
                    <Entypo name="dots-three-horizontal" size={26} color="#07100F" />
                </TouchableOpacity>
            </View>
        </View>

    )
}