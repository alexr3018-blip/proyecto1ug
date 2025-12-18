// Cambio de tema
const btnTema = document.getElementById("temaBtn");
btnTema.addEventListener("click", () => {
document.body.classList.toggle("tema-oscuro");
});


// Galería
const items=document.querySelectorAll('.small-image');
const big=document.querySelector('.big-image');
for (let item of items){
    item.addEventListener('click',()=>{
        big.setAttribute('src',item.getAttribute('scr'));
    });
}

// Validación del formulario
document.getElementById("formulario").addEventListener("submit", function(e) {
e.preventDefault();
const nombre = document.getElementById("nombre").value;
const correo = document.getElementById("correo").value;
const mensaje = document.getElementById("mensaje").value;


if (nombre === "" || correo === "" || mensaje === "") {
document.getElementById("resultado").textContent = "Todos los campos son obligatorios";
document.getElementById("resultado").style.color = "red";
} else {
document.getElementById("resultado").textContent = "Mensaje enviado correctamente";
document.getElementById("resultado").style.color = "green";
this.reset();
}
});