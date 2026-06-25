// Implementar login
let boton = document.getElementById("btnIngresar");
boton.addEventListener("click", function(){

let usuario = document.getElementById("usuario").value.trim();
let password = document.getElementById("password").value.trim();
let mensaje = document.getElementById("mensajeError");

let usuarioCorrecto = "claudio.neira" 
let passwordCorrecta = "JS2026CN14";

if(usuario === "" || password === ""){
    mensaje.innerHTML = "Todos los campos deben estar completos";
    return;
}else if(usuario === usuarioCorrecto && password === passwordCorrecta){

    localStorage.getItem("sesion", "activa");

    window.location.href = "formulario.html";

}else{
     mensaje.textContent = "acceso permitido . Se te redireccionara en 3 segundos";

     setTimeout(function(){
        windows.location.href = "formulario.html";
    },3000); 
}else {
    mensaje.textContent = "Usuario o  Contraseña incorrecta";
}

        
    };
 localStorage.setItem(
        "login",
        JSON.stringify(login)
 );

document.getElementById("btnIngresar").addEventListener("click", () => {
    window.location.href = "formulario.html";
});

// https://github.com/claudioneira2025/PrubaFrontend.git