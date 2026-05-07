// signout.js
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

// Make sure Firebase is initialized somewhere before this (usually in firebase.js)
const auth = getAuth();

const logoutBtn = document.getElementById('logout');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    signOut(auth)
      .then(() => {
        // ✅ Redirect after logout
        window.location.href = 'homepage.html';
      })
      .catch((error) => {
        console.error('Logout failed:', error);
        alert('Logout failed. Please try again.');
      });
  });
}
