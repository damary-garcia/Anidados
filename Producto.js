

const Producto={
    
        nombre: "Celular",
        precio: "$300",
        categoría:"Tecnología" ,



    inventario:{
        stock: "25",
        proveedor: "Movilis",
        ubicacion:"San Miguel",

    },

    hitorial:{

            fechaIngreso:"01/08/2025",
            ultimaVenta:"28/08/2025",
            ventasTotales:"20",

    }
}

console.log(Producto);


Producto.inventario.stock = 50

Producto.categoría = "Electronica";

const{nombre, precio} = Producto
console.log(nombre);
console.log(precio);



console.log(Producto);






