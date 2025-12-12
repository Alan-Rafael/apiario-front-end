import { Dimensions, StyleSheet } from "react-native";

export const style = StyleSheet.create({
    container:{
        margin: 0,
        flex: 1,
        alignItems: 'center',
        paddingBottom: 70,

    },

    boxTop:{
        alignItems: 'center',
        justifyContent: 'center',
        height: Dimensions.get('window').height/3,
        width: '100%',

    },

    boxMid:{
        height: Dimensions.get('window').height/3,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },

    boxBottom:{
        position: 'absolute',
        bottom: 20,
        width: '100%',
        alignItems: 'center',
    },
    text:{
        fontWeight: 'thin',
        fontSize: 18,
        color: '#A0A0A0'

        
    },
    input:{
        borderRadius: '15px',
        padding: 9,
        width: '40%',
        marginTop: 30,
        backgroundColor: '#F1F5F4',
        color: '#A0A0A0'
    },
    button:{
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        padding: 9,
        width: '40%',
        backgroundColor: '#A3CDC8',
        color: '#FFFFFF',
        borderRadius: '15px',

    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "thin",
    },
    footerLine: {
        width: '100%',
        height: 1,
        backgroundColor: '#A0A0A0',
        marginBottom: 8, 
    },
    footerText: {
        fontSize: 12,
        color: '##A0A0A0',
    },
})