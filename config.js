import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCSju1YfkqdOkQi-ivLloZiJIMpSvcKMDQ",
  authDomain: "quizapp-b8489.firebaseapp.com",
  projectId: "quizapp-b8489",
  storageBucket: "quizapp-b8489.firebasestorage.app",
  messagingSenderId: "126029653324",
  appId: "1:126029653324:web:b113addc15f103a3c11be9",
  measurementId: "G-MJLNZ0GFWM"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig)
}

export {firebase};