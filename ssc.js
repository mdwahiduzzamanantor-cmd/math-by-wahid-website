
// =====================================
// MATH BY WAHID - SSC PORTAL
// Public PDF Notes + Online Exams
// =====================================


// ---------- PUBLIC PDF LIST ----------

const pdfNotes = [
    {
        title: "General Math",
        date: "December 2026",
        link: "https://raw.githubusercontent.com/mdwahiduzzamanantor-cmd/math-by-wahid-pdfs/main/General%20Math.pdf"
    }
];


// ---------- SHOW PDF LIST ----------

function showPDFs() {

    const pdfList = document.getElementById("pdfList");

    if (!pdfList) return;

    pdfList.textContent = "";

    pdfNotes.forEach(function (pdf) {

        const item = document.createElement("div");
        item.className = "resource-item";

        const title = document.createElement("h3");
        title.textContent = pdf.title;

        const date = document.createElement("p");
        date.textContent = "Uploaded: " + pdf.date;

        const viewButton = document.createElement("button");
        viewButton.className = "ssc-btn";
        viewButton.textContent = "View";

        viewButton.addEventListener("click", function () {
            window.open(pdf.link, "_blank", "noopener,noreferrer");
        });

        const downloadButton = document.createElement("button");
        downloadButton.className = "ssc-btn";
        downloadButton.textContent = "Download";

        downloadButton.addEventListener("click", function () {

            const link = document.createElement("a");

            link.href = pdf.link;
            link.download = "General Math.pdf";

            document.body.appendChild(link);
            link.click();
            link.remove();

        });

        item.append(title, date, viewButton, downloadButton);

        pdfList.appendChild(item);

    });

}


// ---------- ONLINE EXAMS ----------

const examTitle = document.getElementById("examTitle");
const examLink = document.getElementById("examLink");
const examList = document.getElementById("examList");

let exams = [];

try {
    exams = JSON.parse(localStorage.getItem("sscExams")) || [];
    if (!Array.isArray(exams)) exams = [];
} catch {
    exams = [];
}


// ---------- ADD EXAM LINK ----------

document.getElementById("addExam").addEventListener("click", function () {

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

    if (parsedURL.protocol !== "https:" && parsedURL.protocol !== "http:") {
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


// ---------- SAVE EXAMS ----------

function saveExams() {
    localStorage.setItem("sscExams", JSON.stringify(exams));
}


// ---------- SHOW EXAMS ----------

function showExams() {

    examList.textContent = "";

    if (exams.length === 0) {
        examList.textContent = "No exam links added yet.";
        return;
    }

    exams.forEach(function (exam) {

        const item = document.createElement("div");
        item.className = "resource-item";

        const title = document.createElement("h3");
        title.textContent = exam.title;

        const openButton = document.createElement("button");
        openButton.className = "ssc-btn";
        openButton.textContent = "Open Exam";

        openButton.addEventListener("click", function () {
            window.open(exam.link, "_blank", "noopener,noreferrer");
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "ssc-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            deleteExam(exam.id);
        });

        item.append(title, openButton, deleteButton);
        examList.appendChild(item);

    });
}


// ---------- DELETE EXAM ----------

function deleteExam(id) {

    if (!confirm("Do you want to delete this exam link?")) return;

    exams = exams.filter(function (exam) {
        return exam.id !== id;
    });

    saveExams();
    showExams();
}


// ---------- INITIAL LOAD ----------

showPDFs();
showExams();
