import { StyleSheet, View } from "react-native";

export default function HamburgerButton({onPress}:{onPress:(toggle:boolean)=>void}){
    return (
        <View style={styles.container}>
            <View/>
            <View/>
            <View/>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#000'
    },
    line:{
        width:5
    }
})