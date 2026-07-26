import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {

  apiKey: "AIzaSyDUwG7UDLg3g_c4aAS2yW3dKJryXXQfD4k",

  authDomain: "codepilot-ai-d8d29.firebaseapp.com",

  projectId: "codepilot-ai-d8d29",

  storageBucket: "codepilot-ai-d8d29.firebasestorage.app",

  messagingSenderId: "291493030187",

  appId: "1:291493030187:web:d25cbd563650d0eb963d6e"

};



const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);