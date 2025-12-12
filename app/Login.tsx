import { router } from "expo-router";
import React from 'react';

import logo from "../assets/images/logo.png";
import ComponentInput from '../components/input';
import PrimaryButton from '../components/primaryButton';
import { style } from "../src/style/styles";

import {
  Image,
  Text,
  View
} from 'react-native';

export default function Login() {

  return (
    <View style={style.container}>

      <View style={style.boxTop}>
        <Image source={logo}/>
        <Text style={style.text}>Bem vindo de volta!</Text>
      </View>

      <View style={style.boxMid}>
        <ComponentInput  placeholder='Matrícula SIAP' />
        <ComponentInput  placeholder='Senha' />

        <PrimaryButton
          title="Acessar"
          onPress={() => router.push("/Home")}
        />
      </View>

      <View style={style.boxBottom}>
        <View style={style.footerLine} />
        <Text style={style.footerText}></Text>
        <Text>Sistema de Segurança e Monitoramento de Apiários | UFRN</Text>
      </View>

    </View>
  );
}
