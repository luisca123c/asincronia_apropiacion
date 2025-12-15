function tomarDatos()
{
    return new Promise ((resolve, reject)=>{
        console.log("Iniciando la toma de datos");
        let proceso = true;
        if (proceso)
        {
            setTimeout(()=>{
            let datos = {
                nombre : "Luis",
                Apellido : "Villamizar",
                Edad : 19
            }
            resolve(datos)
            },1000)
        }
        else{
            reject("Error en la toma de datos")
        }
    })
}
function procesarDatos(datos)
{
    return new Promise ((resolve, reject)=>
    {
        console.log("Procesando datos");
        let proceso = true;
        if (proceso)
        {
            setTimeout(()=>{
            datos_procesados = datos
            resolve(datos)
            },2000)
        }
        else{
            reject("Error en el procesado de datos")
        }
        
    })
}


function MostrarResultados(datos)
{
    return new Promise ((resolve, reject) =>{
        let proceso = true;
        if (proceso)
        {
            setTimeout(()=>
            {
                for (key in datos){
                    console.log(`${key} : ${datos[key]}`);
                    resolve("Datos Mostrados Correctamente")
                }
            },2000)
        }
        else{
            reject("Error en el mostrado de datos")
        }
    })
}

tomarDatos()
.then((resultado)=>{
    return procesarDatos(resultado)
}).then((resultado) =>{
    return MostrarResultados(resultado)
}).then((resultado)=>{
    console.log(resultado);
})
.catch((error)=>{
    console.error(error);
})