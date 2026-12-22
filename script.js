//full name
const nameInput=document.querySelector("#full-name");
const previewName=document.querySelector("#preview-name");

nameInput.addEventListener("input",()=>{
    previewName.textContent=nameInput.value||"Your Name";
})


//education
const educationInput=document.querySelector("#education");
const previewEducation=document.querySelector("#preview-education");

educationInput.addEventListener("input",()=>{
    previewEducation.textContent=educationInput.value||"Your Education";

})


//projects
const inputProjects=document.querySelector("#projects");
const previewProjects=document.querySelector("#preview-projects");

inputProjects.addEventListener("input",()=>{
    previewProjects.textContent=inputProjects.value||"Your Projects";
})


//skills
const inputSkills=document.querySelector("#skills");
const previewSkills=document.querySelector("#preview-skills");

inputSkills.addEventListener("input",()=>{
    previewSkills.textContent=inputSkills.value||"Your Skills";
})


//experience
const inputExp=document.querySelector("#experience");
const previewExp=document.querySelector("#preview-experience");

inputExp.addEventListener("input",()=>{
    previewExp.textContent=inputExp.value||"Your Experience";
})


//email and phone number
const emailInput=document.querySelector("#email");
const phoneInput=document.querySelector("#phone");
const previewContact=document.querySelector("#preview-contact");

function updateContact(){
    const email=emailInput.value||"Your Email";
    const phone=phoneInput.value||"Your Phone Number";
    previewContact.textContent=`${email} | ${phone}`;
}

emailInput.addEventListener("input",updateContact);
phoneInput.addEventListener("input",updateContact);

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