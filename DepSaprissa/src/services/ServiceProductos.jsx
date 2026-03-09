async function getProductos() {

    try {

        const respuestaServidor = await fetch("http://localhost:3001/productos")
      
        
        const datosProductos= await respuestaServidor.json();
   
        
        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al obtener los Productos", error);
    }


}



//POST USUARIOS AQUI S EVA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO


async function postProductos(producto){

       try {

        const respuesta = await fetch("http://localhost:3001/productos",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(producto)

        })

        const datosProductos= await respuesta.json();

        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al obtener los Productos", error);
    }



}


//PUT


async function putProductos(producto,id){

       try {

        const respuesta = await fetch("http://localhost:3001/productos/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(producto)

        })

        const datosProductos= await respuesta.json();

        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al actualizar los cambios", error);
    }
}



//DELETE



async function deleteProductos(id){

       try {

        const respuesta = await fetch("http://localhost:3001/productos/"+id,{
            method:"DELETE",
        })

        const datosProductos= await respuesta.json();

        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al Eliminar el registro", error);
    }
}

export default{postProductos,getProductos,putProductos,deleteProductos}
