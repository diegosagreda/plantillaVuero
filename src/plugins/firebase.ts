import { initializeApp } from 'firebase/app'
import { definePlugin } from '/@src/app'

const firebaseConfig = {
  apiKey: 'AIzaSyAvCWYJ8Wb6tlhrJzXlI6DBkoKbtL5DuPE',
  authDomain: 'plantillavuero.firebaseapp.com',
  projectId: 'plantillavuero',
  storageBucket: 'plantillavuero.firebasestorage.app',
  messagingSenderId: '158806107332',
  appId: '1:158806107332:web:29e46c3433f83f2d835591',
}

export const firebaseApp = initializeApp(firebaseConfig)

export default definePlugin(({ app }) => {
  app.provide('firebaseApp', firebaseApp)
})
