// Import Firebase modules (using your existing v11.9.1)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { 
  getFirestore,
  collection,
  addDoc,
  setDoc,
  doc,
  serverTimestamp,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

// Your existing Firebase config (unchanged)
const firebaseConfig = {
  apiKey: "AIzaSyD7fp0BvVvXR-vzdgcI3cC1Iu2f7l6om58",
  authDomain: "mokhongelologin.firebaseapp.com",
  projectId: "mokhongelologin",
  storageBucket: "mokhongelologin.appspot.com",
  messagingSenderId: "1050750406409",
  appId: "1:1050750406409:web:2886e7a9eda02a85c20dd8"
};

// Initialize Firebase (unchanged)
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Function to show a temporary message (unchanged)
function showMessage(message, divId) {
  const messageDiv = document.getElementById(divId);
  if (!messageDiv) return;
  messageDiv.style.display = "block";
  messageDiv.innerHTML = message;
  messageDiv.style.opacity = 1;
  setTimeout(() => {
    messageDiv.style.opacity = 0;
  }, 4000);
}

// Your existing signup logic (completely unchanged)
const signupBtn = document.getElementById('signup-button');
if (signupBtn) {
  signupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById('rEmail').value;
    const password = document.getElementById('rPassword').value;
    const firstName = document.getElementById('fName').value;
    const lastName = document.getElementById('lName').value;

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const userData = {
          email,
          firstName,
          lastName
        };
        const docRef = doc(db, "users", user.uid);
        return setDoc(docRef, userData);
      })
      .then(() => {
        showMessage('Account created successfully.', 'signupMessage');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1000);
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          showMessage('Email address already exists.', 'signupMessage');
        } else {
          showMessage('Unable to create user. ' + error.message, 'signupMessage');
        }
      });
  });
}

// Your existing login logic (completely unchanged)
const loginBtn = document.getElementById('submitLogin');
if (loginBtn) {
  loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        showMessage('Login successful!', 'loginMessage');
        setTimeout(() => {
          window.location.href = 'home.html';
        }, 1000);
      })
      .catch((error) => {
        const errorCode = error.code;
        const message =
          errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password'
            ? 'Incorrect email or password.'
            : 'Login failed. Please try again.';
        showMessage(message, 'loginMessage');
      });
  });
}

// Export only the additional items needed for upcoming sessions
export { app, auth, db, Timestamp };