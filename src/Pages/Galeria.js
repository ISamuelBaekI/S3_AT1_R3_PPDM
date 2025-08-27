import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";

export default function Galeria() {
  const navigation = useNavigation();
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          "http://www.omdbapi.com/?apikey=13da01b8&s=Harry"
        );
        if (response.data.Search) {
          setFilmes(response.data.Search);
        }
      } catch (error) {
        console.log("Erro ao buscar filmes:", error);
      }
    };

    fetchMovies();
  }, []);

  const renderItem = ({ item }) => (
    <View style={Style.card}>
      <Image
        source={{ uri: item.Poster }}
        style={Style.poster}
        resizeMode="cover"
      />
      <Text style={Style.titulo}>{item.Title}</Text>
      <Text style={Style.ano}>Ano: {item.Year}</Text>
    </View>
  );

  return (
    <View style={Style.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate("Home")}
        style={Style.voltar}
      >
        <Text style={Style.txtVoltar}>⬅ Voltar</Text>
      </TouchableOpacity>

      <FlatList
        data={filmes}
        keyExtractor={(item) => item.imdbID}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
}

const Style = StyleSheet.create({
  container: {
    backgroundColor: "#282A36",
    height: "100%",
    paddingTop: 20,
  },
  voltar: {
    backgroundColor: "white",
    height: 40,
    width: 100,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
  },
  txtVoltar: {
    color: "black",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#282A36",
    borderRadius: 10,
    marginBottom: 15,
    padding: 10,
    alignItems: "center",
    borderColor: "black",
    lineHeight: "30",
  },
  poster: {
    width: 200,
    height: 300,
    borderRadius: 10,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
  ano: {
    fontSize: 14,
    color: "white",
  },
});
