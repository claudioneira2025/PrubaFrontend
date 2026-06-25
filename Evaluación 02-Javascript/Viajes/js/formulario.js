// Implementar formularioconst btnValidar = document.getElementById("btnValidar");

const btnValidar = document.getElementById("btnValidar");
const contenedorErrores = document.getElementById("errores");


btnValidar.addEventListener("click", () => {

    //Limpiar contenedor
    contenedorErrores.innerHTML = "";

    //Obtener valor campo nombre
    const NombredelPasajero = document.getElementById("NombredelPasajero").value.trim();
    console.log(nombre);
    const Destino = document.getElementById("Destino").value.trim();

    const Fechadeviaje = document.getElementById("Fechadeviaje").value;

    const CantidaddePasajeros = document.getElementById("CantidaddePasajeros").value;

    const TipodeHospedaje = document.getElementById("TipodeHospedaje").value;

 


    //arreglo vacio va almacenar los errores del usuario

    let errores = [];

    //Validaciones
    //Validacion nombre vacio
    if (NombredelPasajero === "") {
        errores.push("Debes ingresar el nombre del Pasajero");
    }
    
    if (Destino === "") {
        errores.push("Debes ingresar un Destino");
    }

    if (Fechadeviaje === "") {
        errores.push("Debes Fecha de viaje");
    }

    if(CantidaddePasajeros ==="") {
        errores.push("Debes ingresar Cantidad de pasajeros");
    }

    if(TipodeHospedaje ==="") {
        errores.push("Debes ingresar un tipo de viaje (hotel,hostal,cabaña");
    }
 

    if(errores.length > 0){

        contenedorErrores.innerHTML = `
            <ul>
               ${errores.map(error => `<li>${error} </li>`).join("")} 
            </ul>

        `;

        return;
    }

    //Crear un objeto

    const alumno = {
        nombre, 
        correo, 
        carrera, 
        semestre, 
        promedio, 
        fechaNacimiento
    };

    //Guardar en Localstorage
    localStorage.setItem(
        "alumno",
        JSON.stringify(alumno)

       );

    window.location.href ="perfil.html"

});
