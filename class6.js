
const subjects = [
  "বাংলা",
  "English",
  "গণিত",
  "বিজ্ঞান",
  "তথ্য ও যোগাযোগ প্রযুক্তি",
  "বাংলাদেশ ও বিশ্বপরিচয়",
  "শারীরিক শিক্ষা ও স্বাস্থ্য",
  "কর্ম ও জীবনমুখী শিক্ষা",
  "কৃষিশিক্ষা",
  "গার্হস্থ্য বিজ্ঞান",
  "চারু ও কারুকলা",
  "সংগীত",
  "বৌদ্ধধর্ম শিক্ষা",
  "খ্রিষ্টধর্ম শিক্ষা",
  "হিন্দুধর্ম শিক্ষা",
  "ইসলাম শিক্ষা"
];

const subjectGrid = document.getElementById("subjectGrid");
const subjectSelect = document.getElementById("pdfSubject");

subjects.forEach(subject => {
  const card = document.createElement("div");
  card.className = "subject-card";
  card.innerHTML = `<h3>${subject}</h3><p>Learning Materials</p>`;
  subjectGrid.appendChild(card);

  const option = document.createElement("option");
  option.value = subject;
  option.textContent = subject;
  subjectSelect.appendChild(option);
});

// IndexedDB database
let db;

const request = indexedDB.open("MathByWahidClass6", 1);

request.onupgradeneeded = function(event) {
  db = event.target.result;

  if (!db.objectStoreNames.contains("pdfs")) {
    db.createObjectStore("pdfs", {
      keyPath: "id",
      autoIncrement: true
    });
  }
};

request.onsuccess = function(event) {
  db = event.target.result;
  showPDFs();
};

request.onerror = function() {
  alert("Database could not be opened.");
};

// Upload PDF
document.getElementById("uploadBtn").addEventListener("click", function() {
  const title = document.getElementById("pdfTitle").value.trim();
  const chapter = document.getElementById("pdfChapter").value.trim();
  const subject = document.getElementById("pdfSubject").value;
  const file = document.getElementById("pdfFile").files[0];

  if (!title || !chapter || !subject || !file) {
    alert("Please fill in all fields and select a PDF.");
    return;
  }

  if (file.type !== "application/pdf") {
    alert("Please select a valid PDF file.");
    return;
  }

  if (!db) {
    alert("Database is not ready. Please try again.");
    return;
  }

  const pdf = {
    title: title,
    chapter: chapter,
    subject: subject,
    file: file
  };

  const transaction = db.transaction(["pdfs"], "readwrite");
  const store = transaction.objectStore("pdfs");
  store.add(pdf);

  transaction.oncomplete = function() {
    document.getElementById("uploadMessage").textContent =
      "PDF uploaded successfully!";

    document.getElementById("pdfTitle").value = "";
    document.getElementById("pdfChapter").value = "";
    document.getElementById("pdfSubject").value = "";
    document.getElementById("pdfFile").value = "";

    showPDFs();
  };

  transaction.onerror = function() {
    alert("PDF upload failed.");
  };
});

// Show uploaded PDFs
function showPDFs() {
  if (!db) return;

  const list = document.getElementById("pdfList");
  list.innerHTML = "";

  const transaction = db.transaction(["pdfs"], "readonly");
  const store = transaction.objectStore("pdfs");

  store.getAll().onsuccess = function(event) {
    const pdfs = event.target.result;

    if (pdfs.length === 0) {
      list.innerHTML = "<p>No PDF uploaded yet.</p>";
      return;
    }

    pdfs.forEach(pdf => {
      const item = document.createElement("div");
      item.className = "pdf-item";

      const heading = document.createElement("h3");
      heading.textContent = pdf.title;

      const details = document.createElement("p");
      details.textContent = pdf.subject + " | " + pdf.chapter;

      const viewBtn = document.createElement("button");
      viewBtn.textContent = "View PDF";
      viewBtn.addEventListener("click", function() {
        const url = URL.createObjectURL(pdf.file);
        window.open(url, "_blank");
      });

      const downloadBtn = document.createElement("button");
      downloadBtn.textContent = "Download";
      downloadBtn.addEventListener("click", function() {
        const url = URL.createObjectURL(pdf.file);
        const link = document.createElement("a");
        link.href = url;
        link.download = pdf.title + ".pdf";
        link.click();
        URL.revokeObjectURL(url);
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.addEventListener("click", function() {
        deletePDF(pdf.id);
      });

      item.appendChild(heading);
      item.appendChild(details);
      item.appendChild(viewBtn);
      item.appendChild(downloadBtn);
      item.appendChild(deleteBtn);

      list.appendChild(item);
    });
  };
}

// Delete PDF
function deletePDF(id) {
  if (!confirm("Are you sure you want to delete this PDF?")) return;

  const transaction = db.transaction(["pdfs"], "readwrite");
  const store = transaction.objectStore("pdfs");

  store.delete(id);

  transaction.oncomplete = function() {
    showPDFs();
  };
}
