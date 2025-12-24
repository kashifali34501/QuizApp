import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import QuizApp from './src/QuizApp';
import Playground from './src/Playground';

export type RootStackParamList = {
  QuizApp: undefined;
  Playground: { category: string }; 
};

const Stack = createStackNavigator<RootStackParamList>();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='QuizApp'>
        <Stack.Screen
          name='QuizApp'
          component={QuizApp}
          options={{
            title: "Home"
          }}
        />
        <Stack.Screen
          name='Playground'
          component={Playground}
          options={{
            title: "Playground"
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>

  );
}

