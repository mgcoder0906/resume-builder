
const nameInput = document.querySelector("#full-name");
const previewName = document.querySelector("#preview-name");

nameInput.addEventListener("input", () => {
    previewName.textContent = nameInput.value || "Your Name";
})



const educationInput = document.querySelector("#education");
const previewEducation = document.querySelector("#preview-education");

educationInput.addEventListener("input", () => {
    previewEducation.textContent = educationInput.value || "Your Education";

})


const inputProjects = document.querySelector("#projects");
const previewProjects = document.querySelector("#preview-projects");

inputProjects.addEventListener("input", () => {
    previewProjects.textContent = inputProjects.value || "Your Projects";
})



const inputSkills = document.querySelector("#skills");
const previewSkills = document.querySelector("#preview-skills");

inputSkills.addEventListener("input", () => {
    previewSkills.textContent = inputSkills.value || "Your Skills";
})





const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const previewContact = document.querySelector("#preview-contact");

function updateContact() {
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    previewContact.textContent = [email, phone].filter(Boolean).join(" | ") || "email@example.com | +91 9876543210";
}

emailInput.addEventListener("input", updateContact);
phoneInput.addEventListener("input", updateContact);

const preview = document.querySelector("#resume-preview");
const btnClassic = document.querySelector("#btn-classic");
const btnModern = document.querySelector("#btn-modern");

btnClassic.addEventListener("click", () => {
    preview.classList.add("template-classic");
    preview.classList.remove("template-modern");
});

btnModern.addEventListener("click", () => {
    preview.classList.add("template-modern");
    preview.classList.remove("template-classic");
});


const btnPrint = document.querySelector("#btn-print");

btnPrint.addEventListener("click", () => {
    window.print();
});


const accentColorInput = document.querySelector("#accent-color");
const fontSelect = document.querySelector("#font-select");

accentColorInput.addEventListener("input", () => {
    preview.style.setProperty("--accent-color", accentColorInput.value);
});

fontSelect.addEventListener("change", () => {
    preview.style.fontFamily = fontSelect.value;
});


const formFields = document.querySelectorAll("#resume-form input, #resume-form textarea");

function saveResumeData() {
    const data = {};

    formFields.forEach((field) => {
        data[field.id] = field.value;
    });

    data.accentColor = accentColorInput.value;
    data.font = fontSelect.value;

    localStorage.setItem("resumeData", JSON.stringify(data));
}

function loadResumeData() {
    const saved = localStorage.getItem("resumeData");
    if (!saved) return;

    const data = JSON.parse(saved);

    formFields.forEach((field) => {
        if (data[field.id]) {
            field.value = data[field.id];
            field.dispatchEvent(new Event("input"));
        }
    });

    if (data.accentColor) {
        accentColorInput.value = data.accentColor;
        preview.style.setProperty("--accent-color", data.accentColor);
    }

    if (data.font) {
        fontSelect.value = data.font;
        preview.style.fontFamily = data.font;
    }
}

formFields.forEach((field) => {
    field.addEventListener("input", saveResumeData);
});
accentColorInput.addEventListener("input", saveResumeData);
fontSelect.addEventListener("change", saveResumeData);

loadResumeData();


const expList = document.querySelector("#experience-list");
const expPreview = document.querySelector("#preview-experience");

function syncExp() {
    const items = [...expList.querySelectorAll(".entry-item")].map(el => ({
        role: el.querySelector(".exp-role").value,
        company: el.querySelector(".exp-company").value
    }));
    expPreview.innerHTML = items
        .filter(i => i.role || i.company)
        .map(i => `<p class="preview-entry"><strong>${i.role}</strong>${i.company ? " — " + i.company : ""}</p>`)
        .join("");
    localStorage.setItem("resumeExperience", JSON.stringify(items));
}

function addExp(data = {}) {
    const div = document.createElement("div");
    div.className = "entry-item";
    div.innerHTML = `
        <input class="exp-role" placeholder="Role" value="${data.role || ""}">
        <input class="exp-company" placeholder="Company" value="${data.company || ""}">
        <button type="button" class="remove-btn">Remove</button>
    `;
    div.oninput = syncExp;
    div.querySelector(".remove-btn").onclick = () => { div.remove(); syncExp(); };
    expList.appendChild(div);
}

document.querySelector("#add-experience").onclick = () => { addExp(); syncExp(); };
JSON.parse(localStorage.getItem("resumeExperience") || "[]").forEach(addExp);
syncExp();