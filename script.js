let skills = [];
let educationList = [];
let experienceList = [];
let photoData = "";
let currentTemplate = "modern";

/* Auto update main inputs */
document.querySelectorAll("#name,#email,#phone,#summary")
.forEach(el=>{
    el.addEventListener("input", generateResume);
});

/* ========================= */
/* SKILLS SYSTEM */
/* ========================= */

document.getElementById("skillInput").addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        e.preventDefault();
        if(this.value.trim()!==""){
            skills.push({name:this.value,level:50});
            this.value="";
            renderSkillsEditor();
            generateResume();
        }
    }
});

function renderSkillsEditor(){
    const container = document.getElementById("skillsContainer");
    container.innerHTML = "";

    skills.forEach((skill,index)=>{
        container.innerHTML += `
            <div style="margin-bottom:10px;">
                <strong>${skill.name}</strong><br>
                <input type="range" min="10" max="100" value="${skill.level}"
                    oninput="updateSkillLevel(${index}, this.value)">
                <span>${skill.level}%</span>
            </div>
        `;
    });
}

function updateSkillLevel(index,value){
    skills[index].level = value;
    renderSkillsEditor();
    generateResume();
}

/* ========================= */
/* EDUCATION SYSTEM */
/* ========================= */

function addEducation(){
    educationList.push("");
    renderEducationInputs();
}

function renderEducationInputs(){
    const container = document.getElementById("educationContainer");
    container.innerHTML = "";

    educationList.forEach((edu,index)=>{
        container.innerHTML += `
            <input type="text"
                placeholder="Qualification - College - Year"
                value="${edu}"
                oninput="updateEducation(${index}, this.value)">
        `;
    });
}

function updateEducation(index,value){
    educationList[index] = value;
    generateResume();
}

/* ========================= */
/* EXPERIENCE SYSTEM */
/* ========================= */

function addExperience(){
    experienceList.push("");
    renderExperienceInputs();
}

function renderExperienceInputs(){
    const container = document.getElementById("experienceContainer");
    container.innerHTML = "";

    experienceList.forEach((exp,index)=>{
        container.innerHTML += `
            <input type="text"
                placeholder="Job Role - Company - Duration"
                value="${exp}"
                oninput="updateExperience(${index}, this.value)">
        `;
    });
}

function updateExperience(index,value){
    experienceList[index] = value;
    generateResume();
}

/* ========================= */
/* PHOTO UPLOAD */
/* ========================= */

document.getElementById("photoInput").addEventListener("change",function(){
    const reader=new FileReader();
    reader.onload=()=>{
        photoData=reader.result;
        generateResume();
    }
    reader.readAsDataURL(this.files[0]);
});

/* ========================= */
/* TEMPLATE SWITCH */
/* ========================= */

function changeTemplate(template){
    currentTemplate = template;
    generateResume();
}

/* ========================= */
/* GENERATE RESUME */
/* ========================= */

function generateResume(){

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const phone=document.getElementById("phone").value;
    const summary=document.getElementById("summary").value;

    const preview=document.getElementById("resumePreview");

    /* 1️⃣ MODERN */
    if(currentTemplate === "modern"){

    preview.innerHTML = `
    <div class="resume-header">
        ${photoData?`<img src="${photoData}">`:""}
        <div>
            <h1>${name}</h1>
            <p>${email} | ${phone}</p>
        </div>
    </div>

    <div class="resume-body">
        <div class="left-column">
            <h3>Skills</h3>
            ${skills.map(skill=>`
                <p>${skill.name}</p>
                <div class="skill-bar">
                    <div class="skill-bar-fill" style="width:${skill.level}%"></div>
                </div>
            `).join("")}
        </div>

        <div class="right-column">
            <h3>Summary</h3>
            <p>${summary}</p>

            <h3>Education</h3>
            ${educationList.map(e=>`<p>${e}</p>`).join("")}

            <h3>Experience</h3>
            ${experienceList.map(e=>`<p>${e}</p>`).join("")}
        </div>
    </div>`;
    }

    /* 2️⃣ CLASSIC */
    else if(currentTemplate === "classic"){

    preview.innerHTML = `
    <h1>${name}</h1>
    <p>${email} | ${phone}</p>
    <hr>

    <h3>Summary</h3>
    <p>${summary}</p>

    <h3>Education</h3>
    ${educationList.map(e=>`<p>${e}</p>`).join("")}

    <h3>Experience</h3>
    ${experienceList.map(e=>`<p>${e}</p>`).join("")}

    <h3>Skills</h3>
    ${skills.map(skill=>`<p>${skill.name} - ${skill.level}%</p>`).join("")}
    `;
    }

    /* 3️⃣ MINIMAL */
    else if(currentTemplate === "minimal"){

    preview.innerHTML = `
    <div style="text-align:center;">
        ${photoData?`<img src="${photoData}" style="width:100px;border-radius:50%;">`:""}
        <h1>${name}</h1>
        <p>${email} | ${phone}</p>
    </div>

    <h3>Summary</h3>
    <p>${summary}</p>

    <h3>Skills</h3>
    ${skills.map(skill=>`
        <span class="skill-badge">${skill.name}</span>
    `).join("")}

    <h3>Education</h3>
    ${educationList.map(e=>`<p>${e}</p>`).join("")}

    <h3>Experience</h3>
    ${experienceList.map(e=>`<p>${e}</p>`).join("")}
    `;
    }

    /* 4️⃣ SIDEBAR */
    else if(currentTemplate === "sidebar"){

    preview.innerHTML = `
    <div style="display:flex;">
        <div style="width:35%;background:#1e293b;color:white;padding:20px;">
            ${photoData?`<img src="${photoData}" style="width:100px;border-radius:50%;margin-bottom:10px;">`:""}
            <h2>${name}</h2>
            <p>${email}</p>
            <p>${phone}</p>

            <h3>Skills</h3>
            ${skills.map(skill=>`<p>${skill.name}</p>`).join("")}
        </div>

        <div style="width:65%;padding:20px;">
            <h3>Summary</h3>
            <p>${summary}</p>

            <h3>Education</h3>
            ${educationList.map(e=>`<p>${e}</p>`).join("")}

            <h3>Experience</h3>
            ${experienceList.map(e=>`<p>${e}</p>`).join("")}
        </div>
    </div>
    `;
    }

    /* 5️⃣ CREATIVE */
    else if(currentTemplate === "creative"){

    preview.innerHTML = `
    <div style="text-align:center;background:#6366f1;color:white;padding:30px;border-radius:10px;">
        ${photoData?`<img src="${photoData}" style="width:100px;border-radius:50%;border:4px solid white;">`:""}
        <h1>${name}</h1>
        <p>${email} | ${phone}</p>
    </div>

    <div style="padding:20px;">
        <h3>About Me</h3>
        <p>${summary}</p>

        <h3>Education</h3>
        ${educationList.map(e=>`<p>📘 ${e}</p>`).join("")}

        <h3>Experience</h3>
        ${experienceList.map(e=>`<p>💼 ${e}</p>`).join("")}

        <h3>Skills</h3>
        ${skills.map(skill=>`
            <span class="skill-badge">${skill.name}</span>
        `).join("")}
    </div>
    `;
    }
}

/* ========================= */
/* DOWNLOAD PDF */
/* ========================= */

function downloadPDF(){
    html2pdf().from(document.getElementById("resumePreview")).save();
}