


const perfilUsuario ={

    informacioPersonal:{

    nombre: "Diana",
    edad:"18",
    email: "damary@gmail.com",
    },
    

    preferencias: {
        idioma: "español",
        notificaciones: "silencio",
        tema: "oscuro",

    },

    EstadisDeUso: {

        fechaRegistro: new Date ("23/07/2025"),
        ultimoAcceso: new Date ("29/08/2025"),
        numeroSesiones: "10"
    }

}

console.log(perfilUsuario);


perfilUsuario.preferencias.idioma= "ingles";

perfilUsuario.EstadisDeUso.ultimoAcceso= new Date();

delete perfilUsuario.preferencias.notificaciones

const {email} = perfilUsuario.informacioPersonal
const {idioma} = perfilUsuario.preferencias

console.log(perfilUsuario);

console.log(email);
console.log(idioma);


