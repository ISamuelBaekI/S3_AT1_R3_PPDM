import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async () => {
    if (email === "" || senha === "") {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    if (email === "Samuel@gmail.com" && senha === "12345") {
      await AsyncStorage.setItem("userToken", "logado");
      setIsLoggedIn(true);
    } else {
      Alert.alert("Erro", "Credenciais inválidas");
    }
  };

  return (
    <View style={Style.container}>
      <Text style={Style.txt}>Login</Text>
      <TextInput
        placeholder="Email"
        style={Style.button}
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={Style.button}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity onPress={handleLogin} style={Style.button}>
        <Text>Entrar ➡</Text>
      </TouchableOpacity>
    </View>
  );
}

const Style = StyleSheet.create({
  container: {
    backgroundColor: "#282A36",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
  },
  button: {
    backgroundColor: "#ffffffff",
    height: 50,
    width: 200,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 20,
    textAlign: "center",
  },
  txt: {
    color: "white",
    fontSize: 30,
    bottom: 20,
  },
});
