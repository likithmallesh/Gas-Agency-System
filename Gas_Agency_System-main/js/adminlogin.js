
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

 import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCHXKkwQ5Fkkzke8N1xQkBSOZ9SMP_-B1k",
    authDomain: "internship-6d176.firebaseapp.com",
    projectId: "internship-6d176",
    storageBucket: "internship-6d176.firebasestorage.app",
    messagingSenderId: "356809973626",
    appId: "1:356809973626:web:5b50060cd609b8e3df40c3",
  };


// // Initialize Firebase
 const app = initializeApp(firebaseConfig);
 const auth = getAuth(app);

// // login User

 function loginUser () {
    const email = document.querySelector('#ad-email').value;
     const password = document.querySelector('#ad-password').value;
     if(!email || !password){
        alert("Plz enter email and password")
       return;
    }

    signInWithEmailAndPassword(auth,email,password).then((userCredintial)=>{
        console.log("Login User");
     })

     .catch((error)=>{
         console.log(error);
     })


 }

 const login_btn = document.querySelector('#ad-loginbtn');

  login_btn.addEventListener('click', loginUser);

