import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'
import { firebase } from '../config'

type PlaygroundProps = NativeStackScreenProps<
  RootStackParamList,
  'Playground'
>

type QuestionType = {
  id: string
  question: string
  options: string[]
  correctOption: number
}

const Playground = ({ route }: PlaygroundProps) => {
  const { category } = route.params

  const [questions, setQuestions] = useState<QuestionType[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getQuestions()
  }, [])
const getQuestions = async () => {
  try {
    const snapshot = await firebase
      .firestore()
      .collection('questions')
      .where('category', '==', category)
      .limit(10) // ✅ limit to 10 questions
      .get()

    if (snapshot.empty) {
      Alert.alert('No questions found', `Category: ${category}`)
      setLoading(false)
      return
    }

    const fetched: QuestionType[] = []

    snapshot.forEach(doc => {
      const d = doc.data()
      fetched.push({
        id: doc.id,
        question: d.question,
        options: [d.option1, d.option2, d.option3, d.option4],
        correctOption: d.correctOption,
      })
    })

    setQuestions(fetched)
  } catch (error) {
    Alert.alert('Error loading questions')
    console.log(error)
  } finally {
    setLoading(false)
  }
}


  const handleOptionPress = (index: number) => {
    setSelectedOption(index)

    if (index + 1 === questions[currentIndex].correctOption) {
      setScore(prev => prev + 1)
    }
  }

  const handleNext = () => {
  setSelectedOption(null)

  if (currentIndex + 1 < questions.length) {
    setCurrentIndex(prev => prev + 1)
  } else {
    // Show results
    Alert.alert(
      'Quiz Finished 🎉',
      `Your score: ${score} / ${questions.length}`,
      [
        {
          text: 'OK',
          onPress: () => {
              setCurrentIndex(0)
              setScore(0)
              setSelectedOption(null)
          },
        },
      ]
    )
  }
}

  // ✅ Proper loading state
  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Loading questions...</Text>
      </View>
    )
  }

  // ✅ Empty state
  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>No questions available</Text>
      </View>
    )
  }

  const currentQuestion = questions[currentIndex]

  return (
    <View style={styles.container}>
      <Text style={styles.category}>
        {category.toUpperCase()}
      </Text>

      <Text style={styles.question}>
        {currentQuestion.question}
      </Text>

      <FlatList
        data={currentQuestion.options}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => {
          const isSelected = selectedOption === index
          const isCorrect =
            index + 1 === currentQuestion.correctOption

          return (
            <TouchableOpacity
              style={[
                styles.option,
                isSelected &&
                  (isCorrect
                    ? styles.correct
                    : styles.wrong),
              ]}
              disabled={selectedOption !== null}
              onPress={() => handleOptionPress(index)}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          )
        }}
      />

      {selectedOption !== null && (
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
        >
          <Text style={styles.nextText}>
            {currentIndex + 1 === questions.length
              ? 'Finish'
              : 'Next'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

export default Playground

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
    justifyContent: 'center',
  },

  loading: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },

  category: {
    textAlign: 'center',
    color: '#94A3B8',
    marginBottom: 10,
    fontSize: 16,
  },

  question: {
    fontSize: 20,
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
  },

  option: {
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },

  optionText: {
    color: '#F8FAFC',
    textAlign: 'center',
    fontSize: 16,
  },

  correct: {
    backgroundColor: '#16A34A',
  },

  wrong: {
    backgroundColor: '#DC2626',
  },

  nextButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },

  nextText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
})







// import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native'
// import React, {useState, useEffect, } from 'react'
// import { RootStackParamList } from '../App'
// import { NativeStackScreenProps } from '@react-navigation/native-stack'
// import {firebase} from '../config';


// type PlaygroundProps = NativeStackScreenProps<RootStackParamList, 'Playground'>


// const Playground = ({route}:PlaygroundProps) => {
//   const [questions, setquestions] = useState([]);
//   const [selectedOption, setselectedOption] = useState({});
//   const [score, setscore] = useState(0);
//   const [result, setresult] = useState(false);
//   const {category}=route.params

//   useEffect(()=>{
//     getQustions();
//   }, []);

//   const getQustions = async ()=>{
//     setselectedOption({});
//     setresult(false)
//     const db= firebase.firestore();
//     const questionRef= db.collection('questions')
//     const snapshot= await questionRef.where('category', '==', category);
//     if (snapshot.empty) {
//         console.log('No Matching document');
        
      
//     }
//     }

//   return (
//     <View>
//       <Text>Playground</Text>
//     </View>
//   )
// }

// export default Playground

// const styles = StyleSheet.create({})