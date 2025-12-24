import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../App'

type QuizProps= NativeStackScreenProps<RootStackParamList, 'QuizApp'>

const QuizApp = ({navigation}: QuizProps) => {

  return (
    <View style={styles.container}> 
        <View style={styles.categorycontainer}>
            <TouchableOpacity 
              style={styles.category}
              onPress={()=> navigation.navigate('Playground', {category: 'science'} ) }
            >
              <Text style={styles.categoryTitle}> Science</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.category}
              onPress={()=> navigation.navigate('Playground', {category: 'technology'} ) }
            >
              <Text style={styles.categoryTitle}>Technology</Text>
            </TouchableOpacity>
              <TouchableOpacity 
              style={styles.category}
              onPress={()=> navigation.navigate('Playground', {category: 'geography'} ) }
            >
              <Text style={styles.categoryTitle}>Geography</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.category}
              onPress={()=> navigation.navigate('Playground', {category: 'history'} ) }
            >
              <Text style={styles.categoryTitle}>History</Text>
            </TouchableOpacity>
             <TouchableOpacity 
              style={styles.category}
              onPress={()=> navigation.navigate('Playground', {category: 'sports'} ) }
            >
              <Text style={styles.categoryTitle}>Sports</Text>
            </TouchableOpacity>
             <TouchableOpacity 
              style={styles.category}
              onPress={()=> navigation.navigate('Playground', {category: 'general'} ) }
            >
              <Text style={styles.categoryTitle}>General</Text>
            </TouchableOpacity>
        </View>

    </View>
  )
}

export default QuizApp

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: 'white', 
  },

  categorycontainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,

  },

  category: {
    backgroundColor: '#1E293B',
    width: 150,
    height: 150,
    margin:10,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',

    // shadow for Android
    elevation: 4,

    // shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },

  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F8FAFC',
    letterSpacing: 0.5,
  },
})

