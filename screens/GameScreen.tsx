import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Text, View, TextInput, StyleSheet, Button } from "react-native"
import { GamePhase,type Question, RootStackParamList } from "../types/types";
import { FEEDBACK, generateQuestion, checkAnswer } from '../utils/operations';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEffect, useRef, useState } from 'react';

type Route = RouteProp<RootStackParamList, 'GamePlay'>
type Nav = NativeStackNavigationProp<RootStackParamList, 'GamePlay'>


export function GameScreen() {

  const route = useRoute<Route>()
  const operation = route.params?.operation ?? 'addition'
  const navigation = useNavigation<Nav>()

  const [lives, setLives] = useState(3)
  const [score, setScore] = useState(0)
  const [timer, setTimer] = useState(60)
  const [question, setQuestion] = useState<Question>(
    () => generateQuestion(operation)
  )
  const [answer, setAnswer] = useState('')
  const [gamePhase, setGamePhase] =  useState<GamePhase>('playing')

  // Guarda o ID do setInterval sem causar re-render quando muda
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    //verifica se esta no modo jogavel
    if (gamePhase !== 'playing') return;
 
    setTimer(60);//define o timer para  60s

    // inicia o intervalo e guarda o ID no timerRef
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!); // para o intervalo
          setLives(l => l - 1); //atualiza o numero  de vidas caso  esgotar o tempo
          setGamePhase('timeout'); // muda de fase
          return 0;
        }
        return prev - 1; //decrementa  1s
      });
    }, 1000);
 
    // cleanup: limpa o intervalo quando a pergunta ou fase mudam
    return () => clearInterval(timerRef.current!);
  }, [question,  gamePhase]);

  //observa  o numero de vidas do jogador
  //quando as vidas chegarem a  zero vai para a tela de game over
  //no game over  exibe  o score obtido do jogador
  useEffect(() => {
    if (lives <= 0) navigation.replace('GameOver', { score });
  }, [lives, navigation, score]);
 

  function handleOK() {
    //verifica se esta no modo jogavel
    if (gamePhase !== 'playing') return;
    clearInterval(timerRef.current!);// para o intervalo
 
    //verifica a resposta do jogador
    const result = checkAnswer(answer, question);
 
    if (result === 'correct') {
      setScore(s => s + 10);//se correta  -> incrementa a pontuação
    } else {
      setLives(l => l - 1);//se incorreta -> decrementa uma vida
    }
    setGamePhase(result); //atualiza o  modo  de jogo
  }
 
  //gera a proxima questão
  function handleNext() {
    setAnswer(''); //limpa a resposta
    setQuestion(generateQuestion(operation)); //
    setGamePhase('playing'); //volta a 'playing'
  }


  return (
    <View style={styles.container}>
      <View style={styles.stats}>
        <Text style={styles.statsTxt}>Pontos: {score}</Text>
        <Text style={styles.statsTxt}>Vidas: {lives}</Text>
        <Text style={styles.statsTxt}>Tempo: {timer}</Text>
      </View>
      
      
      <Text style={styles.question}>{question.expression}</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        placeholder="Resposta"
        placeholderTextColor={'#fff'}
        value={answer}
        onChangeText={setAnswer}
      />

      <View>
        <Text style={styles.feedback}>
           {FEEDBACK[gamePhase as Exclude<GamePhase, 'playing'>]}
        </Text>
        <Text style={styles.questionAnswer}>
          Resposta Correta:  {gamePhase === 'incorrect' ? question.answer : answer || '—'}
        </Text>
      </View>
 
      <View style={styles.btns}>
        <Button title="OK" onPress={handleOK}/>
        <Button title="PRÓXIMO" onPress={handleNext} />
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 20,
    backgroundColor: '#f6f6f6',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  statsTxt: {
    fontSize: 16,
    fontWeight: 600,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8
  },
  question: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 24

  },
  feedback: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: '#6d6d6d'
  },
  input: {
    borderRadius: 8,
    padding: 12,
    fontSize: 20,
    textAlign: 'center',
    backgroundColor: '#ccc',
    color: '#000'
  },
  btns: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24
  },
  questionAnswer: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    textAlign: 'center',
    marginTop:  16
  }

});