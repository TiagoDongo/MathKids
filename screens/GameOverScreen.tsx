import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, View, Button, StyleSheet } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../types/types";

type Route =  RouteProp<RootStackParamList, 'GameOver'>
type Nav = NativeStackNavigationProp<RootStackParamList, 'GameOver'>

export function GameOverScreen() {
  const route =  useRoute<Route>()
  const navigation = useNavigation<Nav>()
  const score = route.params?.score ?? '0'

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.txt}>Parabéns</Text>
        <Text style={styles.txt}>A sua pontuação final: {score}</Text>
      </View>

      <View style={styles.btns}>
        <Button title="Novo Jogo" onPress={() => navigation.navigate('GameHome')}/>
        <Button title="Sair" />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding: 16,
    gap: 60
  },
  header: {
    alignItems: 'center',
    gap: 30
  },
  btns: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    justifyContent: 'center'
  },
  txt: {
    fontSize: 22,
    fontWeight: '700'
  }
})