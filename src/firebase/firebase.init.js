// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyBmyoNhDEiFb13dafDzPfQGedTZOUzRDKI',
  authDomain: 'simple-user-management-crud.firebaseapp.com',
  projectId: 'simple-user-management-crud',
  storageBucket: 'simple-user-management-crud.firebasestorage.app',
  messagingSenderId: '243676288775',
  appId: '1:243676288775:web:094b761ab64f63f89e57a2',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
