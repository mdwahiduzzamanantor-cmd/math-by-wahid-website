
import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    onSnapshot,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";


// =====================================
// MATH BY WAHID - SSC PORTAL
// Automatic PDF + Public Exam Links
// =====================================


// ---------- PDF REPOSITORY ----------

const PDF_API =
"https://api.github.com/repos/mdwahiduzzamanantor-cmd/math-by-wahid-pdfs/contents/";


// ---------- SHOW PDF LIST ----------

async function showPDFs() {

    const pdfList = document.getElementById("pdfList");

    if (!pdfList) return;

    pdfList.textContent = "Loading PDF notes...";

    try {

        const response = await fetch(PDF_API);

        if (!response.ok) throw new Error("PDF loading failed");

        const files = await response.json();

        pdfList.textContent = "";

        const pdfFiles = files.filter(file =>
            file.type === "file" &&
            file.name.toLowerCase().endsWith(".pdf")
        );

        if (pdfFiles.length === 0) {
            pdfList.textContent = "No PDF notes available.";
            return;
        }

        pdfFiles.forEach(pdf => {

            const item = document.createElement("div");
            item.className = "resource-item";

            const title = document.createElement("h3");
            title.textContent = pdf.name.replace(/\.pdf$/i, "");

            const viewButton = document.createElement("button");
            viewButton.className = "ssc-btn";
            viewButton.textContent = "View";

            viewButton.onclick = () => {
                window.open(pdf.download_url, "_blank", "noopener,noreferrer");
            };

            const downloadButton = document.createElement("button");
            downloadButton.className = "ssc-btn";
            downloadButton.textContent = "Download";

            downloadButton.onclick = () => {
                window.open(pdf.download_url, "_blank", "noopener,noreferrer");
            };

            item.append(title, viewButton, downloadButton);
            pdfList.appendChild(item);

        });

    } catch (error) {

        console.error(error);
        pdfList.textContent = "Could not load PDF notes.";

    }
}


// ---------- EXAM ELEMENTS ----------

const examTitle = document.getElementById("examTitle");
const examLink = document.getElementById("examLink");
const examList = document.getElementById("examList");
const addExamButton = document.getElementById("addExam");


// ---------- ADD EXAM TO FIRESTORE ----------

if (addExamButton) {

    addExamButton.addEventListener("click", async function() {

        const title = examTitle.value.trim();
        const link = examLink.value.trim();

        if (!title || !link) {
            alert("Please enter exam title and link.");
            return;
        }

        let parsedURL;

        try {
            parsedURL = new URL(link);
        } catch {
            alert("Please enter a valid URL.");
            return;
        }

        if (parsedURL.protocol !== "https:") {
            alert("Only HTTPS links are allowed.");
            return;
        }

        if (title.length > 100 || link.length > 2048) {
            alert("Title or link is too long.");
            return;
        }

        addExamButton.disabled = true;

        try {

            await addDoc(collection(db, "exams"), {
                title: title,
                link: parsedURL.href,
                createdAt: serverTimestamp()
            });

            examTitle.value = "";
            examLink.value = "";

            alert("Exam link added successfully!");

        } catch (error) {

            console.error(error);
            alert("Could not add exam link. Please try again.");

        } finally {

            addExamButton.disabled = false;

        }

    });

}


// ---------- SHOW PUBLIC EXAMS ----------

function showExams() {

    if (!examList) return;

    examList.textContent = "Loading exam links...";

    onSnapshot(collection(db, "exams"), function(snapshot) {

        examList.textContent = "";

        if (snapshot.empty) {
            examList.textContent = "No exam links added yet.";
            return;
        }

        const exams = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        exams.sort((a, b) => {
            const dateA = a.createdAt?.toMillis?.() || 0;
            const dateB = b.createdAt?.toMillis?.() || 0;
            return dateB - dateA;
        });

        exams.forEach(exam => {

            const item = document.createElement("div");
            item.className = "resource-item";

            const title = document.createElement("h3");
            title.textContent = exam.title;

            const openButton = document.createElement("button");
            openButton.className = "ssc-btn";
            openButton.textContent = "Open Exam";

            openButton.onclick = () => {
                window.open(exam.link, "_blank", "noopener,noreferrer");
            };

            item.append(title, openButton);
            examList.appendChild(item);

        });

    }, function(error) {

        console.error(error);
        examList.textContent = "Could not load exam links.";

    });

}


// ---------- INITIAL LOAD ----------

showPDFs();
showExams();
