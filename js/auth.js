import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    if (role === "admin") window.location.href = "../admin.html";
    else if (role === "member") window.location.href = "../member.html";
    else window.location.href = "../user.html";
  } catch (error) {
    alert("Login failed: " + error.message);
  }
};