import {StatusBar} from 'expo-status-bar'
import {useState} from 'react'
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
  Image,
} from 'react-native'

export default function App() {
  return (
    <View style={styles.body}>
      
       <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>SMALLVILLE</Text>

        <Text style={styles.subtitle}>
          Smallville: a série que acompanha a juventude de Clark Kent antes
          de se tornar o Superman.
        </Text>

      <Image
        source={require('./assets/img/logo.png')}
        style={styles.logo}
      />
      
      <Text style={styles.resumo}>
        Acompanha a juventude de Clark Kent (Tom Welling) na pequena cidade de Kansas, 
        explorando sua transição da adolescência para a idade adulta enquanto domina superpoderes recém-descobertos. 
        A série foca no segredo de sua origem alienígena, a amizade com Lex Luthor e o 
        aprendizado sobre o destino antes de se tornar o Superman.
      </Text>

      <View style={styles.container}>
        <View style={styles.cards}>

          <View style={styles.card}>
            <Text style={styles.cardNum}>10</Text>
            <Text style={styles.cardText}>Temporadas</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardNum}>2001</Text>
            <Text style={styles.cardText}>Estreia</Text>
          </View>

        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Ver detalhes</Text>
        </TouchableOpacity>

       <Text style ={styles.textoTitulo}>
         Romance entre Lois Lane e Clark Kent
       </Text>

       <Image
        source={require('./assets/img/casal.webp')}
        style={styles.casal}
      />
       
      <Text style ={styles.texto}>
        O romance entre Lois Lane e Clark Kent em Smallville é considerado um dos pontos altos da série, 
        evoluindo de uma amizade relutante (iniciada na 4ª temporada) para um amor maduro e verdadeiro, 
        consolidando-se na 9ª e 10ª temporadas. 
        A relação se destaca por um desenvolvimento lento,
        baseado em camaradagem, respeito mútuo e uma química intensa que supera as desconfianças iniciais.
      </Text>

      <Text style ={styles.rodape}>
        ©2026. Desenvolvido por: Manuella Piva
      </Text>
      </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#111",
  },

   logo:{
    width:400,
    height:200,
    marginTop:30,
   },

  resumo: {
    color: "#e9e5e5",
    fontSize: 15,
    marginTop:25,
    textAlign:'justify',
  },

  container: {
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#e71d1d",
    textAlign:'center',
    marginTop:50,
  },

  subtitle: {
    color: "#e9e5e5",
    fontSize: 16,
    marginTop: 15,
    textAlign:'center',
  },

  cards: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 50,
  },

  card: {
    backgroundColor: "#302f2f",
    width: 95,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  cardNum: {
    color: "#e71d1d",
    fontSize: 20,
    fontWeight: "bold",
  },

  cardText: {
    color: "#e9e5e5",
    marginTop: 5,
    fontSize: 12,
    fontWeight:'bold',
  },

  button: {
    backgroundColor: "#e71d1d",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
  
 textoTitulo:{
  color: "#e71d1d",
  fontWeight:'bold',
  fontSize: 18,
  textAlign:'center',
  marginTop: 50,
},

  casal:{
    width:350,
    height:200,
    marginTop:20,
    alignItems:'center',
  },

  texto:{
    fontSize:16,
    color:'#e9e5e5',
    textAlign:'justify',
    marginTop: 25,
  },

  rodape:{
    color: "#e9e5e5",
    fontWeight:'bold',
    textAlign:'center',
    marginTop: 50,
  }
});