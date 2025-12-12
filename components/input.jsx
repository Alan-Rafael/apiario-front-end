
import React from "react";

import {
    TextInput
} from 'react-native';
import { style } from "../src/style/styles";

export default function ComponentInput({ placeholder }){
    return (
        <TextInput  style={style.input} placeholder={placeholder}/>
    )
}