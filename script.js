const text = [
"Mahasiswa Sistem Komputer",
"Teknik Listrik",
"Fast Learner",
"Problem Solver"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type() {

current = text[i];

document.getElementById("typing").textContent =
current.substring(0,j);

if(!isDeleting){
j++;

if(j > current.length){
isDeleting = true;
setTimeout(type,1000);
return;
}
}else{

j--;

if(j === 0){
isDeleting = false;
i++;

if(i === text.length){
i = 0;
}
}
}

setTimeout(type,isDeleting ? 50 : 120);
}

type();

const darkModeButton = document.getElementById("darkMode");
const darkModeIcon = darkModeButton.querySelector("i");

function syncThemeIcon() {
const isDark = document.body.classList.contains("dark");
darkModeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";
}

darkModeButton.addEventListener("click",()=>{
document.body.classList.toggle("dark");
syncThemeIcon();
});

syncThemeIcon();

const cursor = document.querySelector(".cursor");

if (cursor && window.matchMedia("(pointer: fine)").matches) {
document.addEventListener("pointermove",(event)=>{
cursor.style.left = `${event.clientX}px`;
cursor.style.top = `${event.clientY}px`;
});

document.querySelectorAll("a, button, .card, .box, .stat-card, .highlight-card").forEach((element)=>{
element.addEventListener("mouseenter",()=>cursor.classList.add("active"));
element.addEventListener("mouseleave",()=>cursor.classList.remove("active"));
});
}