import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { View } from "react-native";

function Header(){
    return (
        <View style={styles.container}>
            <Text style={styles.containerText}>Ez itt a fejléc</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container:{},
    containerText:{}
})

export {Header}