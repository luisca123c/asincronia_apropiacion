function tomarDatos(callback){
    console.log("Iniciando la toma de datos");
    setTimeout(()=>{
        let datos = {
            nombre : "Luis",
            Apellido : "Villamizar",
            Edad : 19
        }
        callback(true, datos)
    },1000)
}

function procesarDatos(resultado_previo, callback){
    console.log("Procesando datos");    
    setTimeout(()=>{
        callback (null, resultado_previo)
    },2000)
}

function MostrarResultados(resultado_previo, callback){
    setTimeout(()=>{
        console.log("Datos Finales:");
        callback( null, resultado_previo)
    },3000)
}

tomarDatos((error1, resultado1) =>{
    if(error1){
        return console.error(`Error en la toma de datos`);
    }
    console.log(`Toma de datos completada`);
    procesarDatos(resultado1, (error2, resultado2)=>{
        if(error2){
            return console.error(`Error en el procesamiento de datos`);
        }
        console.log("Procesamiento de datos completado");
        MostrarResultados(resultado2, (error3, resultadoFinal) =>{
            if(error3){
                return console.error(`Error al mostrar los resultados`);
            }
            console.log("Mostrando resultados finales");
            for(key in resultadoFinal){
                console.log(`${key} : ${resultadoFinal[key]}`);
            }            
        })
    })
})