
// create events for buttons to cycle through projects
const projects = [
    {
        image: "image1.png",
        name: "temporary name1",
        description: "this is one of the first projects I have worked on.",
        github_link: "templink to github"
    },
    {
        image: "image2.png",
        name: "temporary name2",
        description: "This is a place holder description of this specific project.",
        github_link: "templink to github"
    },
    {
        image: "image3.png",
        name: "temporary name 3",
        description: "This ia a place holder to describe the third project I will be working on.",
        github_link: "templink to github"
    }
]
//const images = ["image1.png", "image2.png", "image3.png"];
const previous = document.querySelector("#prev")
const next = document.querySelector("#next")
let projNum = 0
const maxProjects = projects.length - 1

updateButtons()
updateProject()
if (projNum == 0){
    previous.style.display = "none"
}
if(projNum == maxProjects){
    next.style.display = "none"
}
function updateButtons(){
    previous.style.display = projNum === 0 ? "none":"block"
    next.style.display = projNum === maxProjects ? "none":"block"
}
function nextProject(){
    if(projNum < maxProjects){
        projNum++
        document.getElementById("proj").src = projects[projNum].image
        document.getElementById("pj_name").textContent = projects[projNum].name
        document.getElementById("pj_desc").textContent = projects[projNum].description
        document.getElementById("git_link").href = projects[projNum].github_link
        updateButtons()
    }
}
function prevProject(){
    if(projNum > 0){
        projNum--
        document.getElementById("proj").src = projects[projNum].image
        document.getElementById("pj_name").textContent = projects[projNum].name
        document.getElementById("pj_desc").textContent = projects[projNum].description
        document.getElementById("git_link").href = projects[projNum].github_link
        updateButtons()
    }
}
function updateProject(){
    document.getElementById("proj").src = projects[projNum].image
    document.getElementById("pj_name").textContent = projects[projNum].name
    document.getElementById("pj_desc").textContent = projects[projNum].description
    document.getElementById("git_link").href = projects[projNum].github_link
}

function nextSection(sectionId){
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}