import { useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import comeialogo from "../assets/images/comeialogo.png";
import logo from "../assets/images/logo.png";
import FooterMenu from "../components/FooterMenu";

export default function Colmeia() {
    const router = useRouter();

    return (
        <View style={styles.container}>

            <View style={styles.headerWrapper}>
                <Image source={logo} resizeMode="contain" style={{ height: 60 }} />
                <View style={styles.subHeader}>
                    <Text style={styles.subHeaderText}>Status das colmeias</Text>
                </View>
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.card}>

                    <View style={styles.colmeiaHeader}>
                        <Image source={comeialogo} style={styles.colmeiaIcon} />
                        <View>
                            <Text style={styles.nomeColmeia}>Colmeia 1</Text>
                            <Text style={styles.subText}>Rainha ativa • Nível saudável</Text>
                        </View>
                    </View>

                    <View style={styles.statusBox}>
                        <Text style={styles.statusTitle}>Status Geral</Text>
                        <View style={styles.statusRow}>
                            <View style={[styles.statusDot, { backgroundColor: "#4CAF50" }]} />
                            <Text style={styles.statusValue}>Ativa e saudável</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Informações da Colmeia</Text>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Peso atual</Text>
                            <Text style={styles.value}>12,5 kg</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Temperatura interna</Text>
                            <Text style={styles.value}>35 ºC</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Umidade</Text>
                            <Text style={styles.value}>57%</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Última inspeção</Text>
                            <Text style={styles.value}>12/04/2023</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Quadros cheios</Text>
                            <Text style={styles.value}>7 / 10</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Informações da Rainha</Text>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Idade estimada</Text>
                            <Text style={styles.value}>1 ano e 3 meses</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Produtividade</Text>
                            <Text style={styles.value}>Alta</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Troca necessária</Text>
                            <Text style={styles.value}>Não</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Observações</Text>
                        <Text style={styles.observacaoText}>
                            Colmeia está ativa e com bom comportamento. Movimentação intensa de abelhas.
                            Precisa verificar o espaço adicional para expansão nos próximos 15 dias.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => router.push("/Colmeia")}
                    >
                        <Text style={styles.buttonText}>Editar Colmeia</Text>
                    </TouchableOpacity>

                </View>
            </ScrollView>

            <FooterMenu />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,                 
        position: "relative",    
        backgroundColor: "#FFFFFF",
    },

    headerWrapper: {
        alignItems: "center",
        width: "100%",
    },
    subHeader: {
        width: "100%",
        backgroundColor: "#F1F5F4",
        paddingVertical: 10,
        marginBottom: 10,
        alignItems: "center",
    },
    subHeaderText: {
        fontSize: 17,
        color: "#717F7F",
    },

    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 110, 
        paddingHorizontal: 20,
        paddingTop: 20,
        alignItems: "center",
    },

   card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
},

colmeiaHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
},
colmeiaIcon: {
    width: 50,
    height: 50,
    marginRight: 14,
},
nomeColmeia: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
},
subText: {
    fontSize: 14,
    color: "#777",
    marginTop: 2,
},

statusBox: {
    backgroundColor: "#F4FAF4",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: "#4CAF50",
},
statusTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
},
statusRow: {
    flexDirection: "row",
    alignItems: "center",
},
statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
},
statusValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
},

section: {
    marginBottom: 24,
},
sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
},

infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
},
label: {
    fontSize: 15,
    color: "#666",
},
value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
},

observacaoText: {
    fontSize: 15,
    color: "#444",
    lineHeight: 20,
    backgroundColor: "#F5F5F5",
    padding: 12,
    borderRadius: 10,
},

button: {
    backgroundColor: "#A3CDC8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
},
buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#07100F",
},
});
