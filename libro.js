const libro ={
  informacio:{

    titulo: "culpa Mía",
    autor: "Mrecedes Ron",
    genero: "Poesía",
  }  ,

  disponibilidad:{

    copias: 30,
    prestados: 10,
    ubicacion: "San Miguel",
  },

  registro:{

    fechaPublicación: new Date("10/02/2020"),
    fechaIngreso: "20/03/2022",
    ultimaRevisión: new Date ("20/02/2025"),
  },


}



    
libro.registro.ultimaRevisión= new Date()

libro.informacio.genero = "novela";

const {titulo} = libro.informacio
const {ubicacion} =libro.disponibilidad



console.log(libro);
console.log(titulo);
console.log(ubicacion);




