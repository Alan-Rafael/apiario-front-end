import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import camera from "../assets/images/camera.png";
import giroflex from "../assets/images/giroflex.png";
import imagens from "../assets/images/imagens.jpg";
import logo from "../assets/images/logo.png";
import FooterMenu from "../components/FooterMenu";
import PrimaryButton from "../components/primaryButton";

export default function Segurança() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
      
                  }}>
                      <Image source={logo} resizeMode="contain" />
                      <View
                          style={{
                              alignItems: 'center',
                              padding: 14, backgroundColor: '#F1F5F4',
                              justifyContent: 'cennter', width: '100%',
                              marginBottom: 20
                          }}>
                          <Text style={{ color: '#717F7F', fontWeight: 'thin', fontSize: 18 }}>Status das colmeias</Text>
                      </View>
                  </View>

      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Câmera</Text>
          <Image source={camera} style={styles.icon} />
          <View style={styles.buttonRow}>
            <PrimaryButton title="Ativar" onPress={() => router.push("/Apiario")} />
            <PrimaryButton title="Desativar" onPress={() => router.push("/Apiario")} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Giroflex</Text>
          <Image source={giroflex} style={styles.icon} />
          <View style={styles.buttonRow}>
            <PrimaryButton title="Ativar" onPress={() => router.push("/Apiario")} />
            <PrimaryButton title="Desativar" onPress={() => router.push("/Apiario")} />
          </View>
        </View>
      </View>

      <View style={styles.imageSection}>
  <Text style={styles.imageTitle}>Imagens do Apiário</Text>

  <View style={styles.imageRow}>
    <Image source={imagens} style={styles.smallImage} />
    <Image source={imagens} style={styles.smallImage} />
    <Image source={imagens} style={styles.smallImage} />
  </View>
</View>

      <FooterMenu />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  headerWrapper: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 60,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '600',
    color: "#333",
    marginTop: 12,
  },

  cardContainer: {
  flexDirection: "row",
  justifyContent: "center",
  gap: 200,
  marginBottom: 30,
},

card: {
  width: 220,              
  backgroundColor: "#F8F8F8",
  padding: 12,
  borderRadius: 12,
  elevation: 3,
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 3,
  alignItems: "center",
},

cardTitle: {
  fontSize: 15,
  fontWeight: "600",
  color: "#333",
  marginBottom: 8,
},

icon: {
  width: 38,
  height: 38,
  marginBottom: 10,
},

buttonRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  width: "100%",
  gap: 5,                 
},

  imageSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  imageTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: "#333",
    marginBottom: 12,
  },
  apiaryImage: {
    width: 300,
    height: 180,
    borderRadius: 12,
    backgroundColor: '#eee',
  },
  imageSection: {
  alignItems: 'center',
  marginBottom: 20,
},

imageRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  paddingHorizontal: 10,
},

smallImage: {
  width: 300,
  height: 150,
  borderRadius: 10,
  backgroundColor: '#eee',
},

});
