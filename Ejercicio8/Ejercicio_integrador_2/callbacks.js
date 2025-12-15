function verificacion(ordenes, callback)
{
    console.log("Iniciando la verificacion");
    setTimeout(()=>{
        callback("Verificación Completada \nTiempo de ejecucion: 1500ms")
    },1500)
}

function procesamiento(ordenes, callback)
{
    console.log("\nIniciando el procesamiento");
    setTimeout(()=>{
        callback("Procesamiento Completado \nTiempo de ejecucion: 2000ms")        
    },2000)
}
function registro(ordenes, callback)
{
    console.log("\nIniciando el registro");
    setTimeout(()=>{
        callback("Registro Completado \nTiempo de ejecucion: 1000ms")        
    },1000)
}
function notificacion(ordenes, callback)
{
    console.log("\nIniciando la notificacion");
    setTimeout(()=>{
        callback("notificacion Completada \nTiempo de ejecucion: 500ms")
    },500)
}

const ordenes = [ 
 { id: 1, cliente: "Ana", monto: 120000 }, 
 { id: 2, cliente: "Luis", monto: 80000 }, 
 { id: 3, cliente: "María", monto: 150000 } 
]; 
/* Aqui comienza el infierno de las callbacks */
verificacion(ordenes,(verificacion)=>{
    console.log(verificacion);
    procesamiento(ordenes,(procesamiento) =>{
        console.log(procesamiento);
        registro(ordenes, (registro) =>{
            console.log(registro);
            notificacion(ordenes, (notificacion) =>{
                console.log(notificacion);
            })
        })
    })
})