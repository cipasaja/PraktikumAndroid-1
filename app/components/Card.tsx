import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

export default function Card() {
  return (
    <View style={styles.panel}>
            <Image style={styles.Image} source={"https://mirzayogy.github.io/assets/image/02.jpeg"}></Image>
            <View>
                <Text style={styles.textWhite}>Luar Masjid Nabawi</Text>
                <Text style={styles.textWhiteKecil}>Pemandangan hotel di luar Masjid Nabawi</Text>
            </View>
        </View>
 )
}

const styles = StyleSheet.create({
    panel: {
        backgroundColor: '#25292e',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    textWhite: {
        fontSize: 20,
        color: '#fff'
    },
    textWhiteKecil: {
        fontSize: 12,
        color: '#fff'
    },
    Image: {
        width: 80,
        height: 60,
        marginEnd: 24,
    }
})