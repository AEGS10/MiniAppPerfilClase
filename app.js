/*
app.js
Esta logica simula la "navegacion" entre pantallas.
No hay internet ni base de datos aqui (eso viene luego).
*/
// 1) Capturamos elementos del HTML por id
const screenHome = document.getElementById("screenHome");
const screenProfile = document.getElementById("screenProfile");
const appTitle = document.getElementById("appTitle");
const btnGoProfile = document.getElementById("btnGoProfile");
const btnBackHome = document.getElementById("btnBackHome");
const screenAbout = document.getElementById("screenAbout");
const btnGoAbout = document.getElementById("btnGoAbout");
const btnBackFromAbout = document.getElementById("btnBackFromAbout");
// 2) Funcion para mostrar una pantalla y ocultar otra
function goToProfile(){
    screenHome.classList.remove("active");
    screenProfile.classList.add("active");
    appTitle.textContent = "Perfil";
}

function goToHome(){
    screenProfile.classList.remove("active");
    screenHome.classList.add("active");
    appTitle.textContent = "Inicio";
}

function goToAbout(){
    screenHome.classList.remove("active");
    screenProfile.classList.remove("active");
    screenAbout.classList.add("active");
    appTitle.textContent = "Acerca de";
}

function backToHomeFromAbout(){
    screenAbout.classList.remove("active");
    screenHome.classList.add("active");
    appTitle.textContent = "Inicio";
}
// 3) Eventos: cuando el usuario toca botones
btnGoProfile.addEventListener("click", goToProfile);
btnBackHome.addEventListener("click", goToHome);
btnGoAbout.addEventListener("click", goToAbout);
btnBackFromAbout.addEventListener("click", backToHomeFromAbout);
