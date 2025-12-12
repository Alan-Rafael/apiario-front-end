

import { Text, TouchableOpacity } from 'react-native';
import { style } from "../src/style/styles";

export default function PrimaryButton({ title, onPress }){
    return (
        <TouchableOpacity style={style.button} onPress={onPress}>
            <Text style={style.buttonText}>{title}</Text>
        </TouchableOpacity> 
    )
}