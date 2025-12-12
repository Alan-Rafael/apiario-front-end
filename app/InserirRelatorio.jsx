import { router } from "expo-router";
import { useState } from "react";
import {
    Image,
    Picker,
    Text,
    TextInput
} from 'react-native';
import { View } from 'react-native-web';
import logo from '../assets/images/logo.png';
import FooterMenu from "../components/FooterMenu";
import PrimaryButton from '../components/primaryButton';
import { style } from '../src/style/styles';

export default function InserirRelatorio() {
    const [exportType, setExportType] = useState("");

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
                        marginBottom: 10
                    }}>
                    <Text style={{ color: '#717F7F', fontWeight: 'thin', fontSize: 18 }}>Relatorios</Text>
                </View>
            </View>

            <View style={{ width: '84%', marginTop: 0 }}>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginBottom: 20,
                    }}
                >
                    <View style={{ width: '48%' }}>
                        <Text style={{ color: '#4A4A4A', fontWeight: '600' }}>Título:</Text>
                        <TextInput
                            style={{
                                borderRadius: 12,
                                padding: 12,
                                backgroundColor: '#F6F7F7',
                                color: '#4A4A4A',
                                marginTop: 6,
                                borderWidth: 1,
                                borderColor: '#E1E4E3',
                            }}
                        />
                    </View>

                    <View style={{ width: '48%' }}>
                        <Text style={{ color: '#4A4A4A', fontWeight: '600' }}>Setor:</Text>
                        <TextInput
                            style={{
                                borderRadius: 12,
                                padding: 12,
                                backgroundColor: '#F6F7F7',
                                color: '#4A4A4A',
                                marginTop: 6,
                                borderWidth: 1,
                                borderColor: '#E1E4E3',
                            }}
                        />
                    </View>
                </View>

                <View style={{ marginBottom: 20 }}>
                    <Text style={{ color: '#4A4A4A', fontWeight: '600' }}>Descrição:</Text>
                    <TextInput
                        multiline
                        style={{
                            borderRadius: 12,
                            padding: 12,
                            backgroundColor: '#F6F7F7',
                            color: '#4A4A4A',
                            marginTop: 6,
                            height: 130,
                            borderWidth: 1,
                            borderColor: '#E1E4E3',
                            textAlignVertical: 'top',
                        }}
                    />
                </View>

                <View style={{ marginBottom: 25 }}>
                    <Text style={{ color: '#4A4A4A', fontWeight: '600' }}>Exportar arquivo:</Text>

                    <View
                        style={{
                            borderRadius: 12,
                            paddingHorizontal: 10,
                            backgroundColor: '#F6F7F7',
                            marginTop: 6,
                            borderWidth: 1,
                            borderColor: '#E1E4E3',
                        }}
                    >
                        <Picker
                            selectedValue={exportType}
                            onValueChange={(itemValue) => setExportType(itemValue)}
                            dropdownIconColor="#4A4A4A"
                            style={{ color: '#4A4A4A' }}
                        >
                            <Picker.Item label="Selecione..." value="" />
                            <Picker.Item label="PDF" value="pdf" />
                            <Picker.Item label="Excel" value="excel" />
                            <Picker.Item label="Word" value="word" />
                        </Picker>
                    </View>
                </View>

            </View>
            <PrimaryButton
                title="Inserir Relatorio"
                onPress={() => router.push("/Home")}
            />
            <FooterMenu />

        </View>

    )
}