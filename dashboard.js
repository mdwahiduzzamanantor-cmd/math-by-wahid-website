
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const studentName = document.getElementById("studentName");
const logoutBtn = document.getElementById("logoutBtn");

// Check logged-in student
onAuthStateChanged(auth, async (user) => {

    if (user) {

        if (!user.emailVerified) {
            await signOut(auth);
            window.location.href = "login.html";
            return;
        }

        const studentRef = doc(db, "students", user.uid);
        const studentSnap = await getDoc(studentRef);

        if (studentSnap.exists()) {
            const studentData = studentSnap.data();
            studentName.textContent = "Hello, " + studentData.name;
        } else {
            studentName.textContent = "Welcome, " + user.email;
        }

    } else {

        window.location.href = "login.html";

    }

});

// Logout
logoutBtn.addEventListener("click", async () => {

    await signOut(auth);

    window.location.href = "login.html";

});
