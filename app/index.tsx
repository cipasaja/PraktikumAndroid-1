import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const LocalImage = require('@/assets/images/08.jpeg');

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.panel}>
        <Text style={styles.textWhite}>Hello World!!</Text>
      </View>
      <View style={styles.panel}>
        <Image style={styles.Image} source={LocalImage}></Image>
        <Text style={styles.textWhite}>Luar Masjid Nabawi</Text>
        <Text style={styles.textWhiteKecil}>Pemandangan hotel di luar Masjid Nabawi</Text>
        </View>
        <View style={styles.panel}>
        <Image style={styles.Image} source={"https://mirzayogy.github.io/assets/image/02.jpeg"}></Image>
        <Text style={styles.textWhite}>Luar Masjid Nabawi</Text>
        <Text style={styles.textWhiteKecil}>Pemandangan hotel di luar Masjid Nabawi</Text>
        </View>
        <View style={styles.panel}>
        <Image style={styles.Image} source={"https://mirzayogy.github.io/assets/image/09.jpeg"}></Image>
        <Text style={styles.textWhite}>Luar Masjid Nabawi</Text>
        <Text style={styles.textWhiteKecil}>Pemandangan hotel di luar Masjid Nabawi</Text>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  panel: {
    backgroundColor: '#25292e',
    padding: 24,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center', 
  },
  text: {
    fontSize: 20,
    color: '#000',
  },
  textWhite: {
    fontSize: 20,
    color: '#fff',
  },
  lingkaran: {
    backgroundColor: 'teal',
    width: 70,
    height: 70,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  Image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 24,
  },
  textWhiteKecil: {
    fontSize: 12,
    color: '#fff'
  },

});