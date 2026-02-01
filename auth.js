import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.register = async () => {
  await createUserWithEmailAndPassword(
    auth,
    email.value,
    password.value
  );
  location.href = "app.html";
};

window.login = async () => {
  await signInWithEmailAndPassword(
    auth,
    email.value,
    password.value
  );
  location.href = "app.html";
};
