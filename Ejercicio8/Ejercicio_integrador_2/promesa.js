
function verificacion(ordenes)
{
    return new Promise((resolve, reject)=>{
        let proceso = true
        if (proceso){
            console.log("Iniciando la verificacion");
            setTimeout(()=>{
                resolve("Verificación Completada \nTiempo de ejecucion: 1500ms")
            },1500)
        }
        else{
            reject("Verificacion no Completada")
        }
    })

}

function procesamiento(ordenes)
{
    return new Promise((resolve, reject)=>{
        let proceso = true
        if (proceso){
            console.log("\nIniciando el procesamiento");
            setTimeout(()=>{
                resolve("Procesamiento Completado \nTiempo de ejecucion: 2000ms")        
            },2000)
        }
        else{
            reject("procesamiento no Completado")
        }
    })
    
}
function registro(ordenes)
{
    return new Promise((resolve, reject)=>{
        let proceso = true
        if (proceso){
            console.log("\nIniciando el registro");
            setTimeout(()=>{
                resolve("Registro Completado \nTiempo de ejecucion: 1000ms")        
            },1000)
        }
        else{
            reject("Registro no Completado")
        }
    })  
}
function notificacion(ordenes)
{
    return new Promise((resolve, reject)=>{
        let proceso = true
        if (proceso){
            console.log("\nIniciando la notificacion");
            setTimeout(()=>{
                resolve("notificacion Completada \nTiempo de ejecucion: 500ms")
            },500)
        }
        else{
            reject("Notificacion no Completada")
        }
    })
}

const ordenes = [ 
 { id: 1, cliente: "Ana", monto: 120000 }, 
 { id: 2, cliente: "Luis", monto: 80000 }, 
 { id: 3, cliente: "María", monto: 150000 } 
]; 


verificacion(ordenes)
.then((verificacion) =>{
    console.log(`\n${verificacion}`);
})
.catch((error)=>{
    console.error(error);
})

procesamiento(ordenes)
.then((procesamiento)=>{
    console.log(`\n${procesamiento}`);
})
.catch((error)=>{
    console.error(error);
})

registro(ordenes)
.then((registro)=>{
    console.log(`\n${registro}`);
})
.catch((error)=>{
    console.error(error);
})

notificacion(ordenes)
.then((notificacion)=>{
    console.log(`\n${notificacion}`);
})
.catch((error)=>{
    console.error(error);
})

