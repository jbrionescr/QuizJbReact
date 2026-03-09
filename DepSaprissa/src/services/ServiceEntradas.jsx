async function getEntradas() {

    try {

        const respuestaServidor = await fetch("http://localhost:3001/entradas")
      
        
        const datosEntradas= await respuestaServidor.json();
   
        
        return datosEntradas;
        
    } catch (error) {
        
        console.error("Error al obtener los Entradas", error);
    }


}



//POST USUARIOS AQUI S EVA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO


async function postEntradas(entrada){

       try {

        const respuesta = await fetch("http://localhost:3001/entradas",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(entrada)

        })

        const datosEntradas= await respuesta.json();

        return datosEntradas;
        
    } catch (error) {
        
        console.error("Error al obtener los Entradas", error);
    }



}


//PUT


async function putEntradas(entrada,id){

       try {

        const respuesta = await fetch("http://localhost:3001/entradas/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(entrada)

        })

        const datosEntradas= await respuesta.json();

        return datosEntradas;
        
    } catch (error) {
        
        console.error("Error al actualizar los cambios", error);
    }
}



//DELETE



async function deleteEntradas(id){

       try {

        const respuesta = await fetch("http://localhost:3001/entradas/"+id,{
            method:"DELETE",
        })

        const datosEntradas= await respuesta.json();

        return datosEntradas;
        
    } catch (error) {
        
        console.error("Error al Eliminar el registro", error);
    }
}

export default{postEntradas,getEntradas,putEntradas,deleteEntradas}
