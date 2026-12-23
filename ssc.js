
// =====================================
// MATH BY WAHID - SSC PORTAL
// Automatic PDF Notes + Online Exams
// =====================================

// ---------- PDF REPOSITORY ----------

const PDF_API =
"https://api.github.com/repos/mdwahiduzzamanantor-cmd/math-by-wahid-pdfs/contents/";

const PDF_RAW =
"https://raw.githubusercontent.com/mdwahiduzzamanantor-cmd/math-by-wahid-pdfs/main/";

// ---------- SHOW PDF LIST ----------

async function showPDFs() {

    const pdfList = document.getElementById("pdfList");

    if (!pdfList) return;

    pdfList.textContent = "Loading PDF notes...";

    try {

        const response = await fetch(PDF_API);

        if (!response.ok) {
            throw new Error("Could not load PDF list.");
        }

        const files = await response.json();

        pdfList.textContent = "";

        const pdfFiles = files.filter(function(file) {
            return file.type === "file" &&
                   file.name.toLowerCase().endsWith(".pdf");
        });

        if (pdfFiles.length === 0) {
            pdfList.textContent = "No PDF notes available.";
            return;
        }

        pdfFiles.forEach(function(pdf) {

            const item = document.createElement("div");
            item.className = "resource-item";

            const title = document.createElement("h3");
            title.textContent = pdf.name.replace(/\.pdf$/i, "");

            const viewButton = document.createElement("button");
            viewButton.className = "ssc-btn";
            viewButton.textContent = "View";

            viewButton.addEventListener("click", function() {
                window.open(pdf.download_url, "_blank", "noopener,noreferrer");
            });

            const downloadButton = document.createElement("button");
            downloadButton.className = "ssc-btn";
            downloadButton.textContent = "Download";

            downloadButton.addEventListener("click", function() {
                window.open(pdf.download_url, "_blank", "noopener,noreferrer");
            });

            item.append(title, viewButton, downloadButton);
            pdfList.appendChild(item);

        });

    } catch (error) {

        pdfList.textContent =
        "PDF notes could not be loaded. Please try again later.";

        console.error(error);

    }
}


// ---------- ONLINE EXAMS ----------

const examTitle = document.getElementById("examTitle");
const examLink = document.getElementById("examLink");
const examList = document.getElementById("examList");
const addExamButton = document.getElementById("addExam");

let exams = [];

try {
    exams = JSON.parse(localStorage.getItem("sscExams")) || [];
    if (!Array.isArray(exams)) exams = [];
} catch {
    exams = [];
}


// ---------- ADD EXAM LINK ----------

if (addExamButton) {

    addExamButton.addEventListener("click", function() {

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

        if (parsedURL.protocol !== "https:" &&
            parsedURL.protocol !== "http:") {
            alert("Only HTTP or HTTPS links are allowed.");
            return;
        }

        exams.push({
            id: Date.now(),
            title: title,
            link: parsedURL.href
        });

        saveExams();

        examTitle.value = "";
        examLink.value = "";

        showExams();

    });

}


// ---------- SAVE EXAMS ----------

function saveExams() {
    localStorage.setItem("sscExams", JSON.stringify(exams));
}


// ---------- SHOW EXAMS ----------

function showExams() {

    if (!examList) return;

    examList.textContent = "";

    if (exams.length === 0) {
        examList.textContent = "No exam links added yet.";
        return;
    }

    exams.forEach(function(exam) {

        const item = document.createElement("div");
        item.className = "resource-item";

        const title = document.createElement("h3");
        title.textContent = exam.title;

        const openButton = document.createElement("button");
        openButton.className = "ssc-btn";
        openButton.textContent = "Open Exam";

        openButton.addEventListener("click", function() {
            window.open(exam.link, "_blank", "noopener,noreferrer");
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "ssc-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteExam(exam.id);
        });

        item.append(title, openButton, deleteButton);
        examList.appendChild(item);

    });

}


// ---------- DELETE EXAM ----------

function deleteExam(id) {

    if (!confirm("Do you want to delete this exam link?")) return;

    exams = exams.filter(function(exam) {
        return exam.id !== id;
    });

    saveExams();
    showExams();

}


// ---------- INITIAL LOAD ----------

showPDFs();
showExams();
