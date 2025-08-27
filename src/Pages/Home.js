import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function Home({ setIsLoggedIn }) {
  const navigation = useNavigation();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    setIsLoggedIn(false);
  };

  return (
    <View style={Style.container}>
      <Text style={Style.txt}>Tela Home</Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Galeria")}
        style={Style.filmes}
      >
        <Text>Ver Galeria de filmes</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleLogout} style={Style.sair}>
        <Text>⬅ Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const Style = StyleSheet.create({
  container: {
    backgroundColor: "#262A36",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    gap: 20,
  },
  filmes: {
    backgroundColor: "#ffffffff",
    height: 50,
    width: 200,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  sair: {
    backgroundColor: "#ffffffff",
    height: 50,
    width: 200,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  txt: {
    color: "#ffffffff",
    fontSize: 30,
  },
});
