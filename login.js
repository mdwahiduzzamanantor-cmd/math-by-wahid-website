
import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    sendEmailVerification,
    reload
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

if (new URLSearchParams(window.location.search).has("registered")) {
    message.textContent =
        "Registration successful! Please verify your email before logging in.";
}

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        message.textContent = "Checking account...";

        const userCredential =
            await signInWithEmailAndPassword(auth, email, password);

        const user = userCredential.user;

        await reload(user);

        if (!user.emailVerified) {

            await auth.signOut();

            message.textContent =
                "Please verify your Gmail before login.";

            return;
        }

        message.textContent = "Login successful!";

        window.location.href = "dashboard.html";

    } catch (error) {

        if (error.code === "auth/invalid-credential") {
            message.textContent = "Invalid Gmail or Password.";
        } else {
            message.textContent = error.message;
        }

    }

});
