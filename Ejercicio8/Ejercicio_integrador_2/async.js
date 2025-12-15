
function verificacion(ordenes)
{
    return new Promise((resolve, reject)=>{
        let proceso = true
        if (proceso){
            console.log("\nIniciando la verificacion");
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

async function iniciar_verificacion() {
    let verifica = await verificacion(ordenes);
    console.log(`\n${verifica}`);
}
async function iniciar_procesamiento() {
    let procesa = await procesamiento(ordenes);
    console.log(`\n\n${procesa}`);
}
async function iniciar_registro() {
    let registra = await registro(ordenes);
    console.log(`\n\n${registra}`);
}
async function iniciar_notificacion() {
    let notifica = await notificacion(ordenes)
    console.log(`\n\n${notifica}`);
}

async function iniciar() {
    let verifica = await verificacion(ordenes);
    let procesa = await procesamiento(ordenes);
    let registra = await registro(ordenes);
    let notifica = await notificacion(ordenes)
    console.log(`\n${verifica} \n\n${procesa} \n\n${registra} \n\n${notifica}`);
}

iniciar()

setTimeout(()=>{
    iniciar_verificacion()
    iniciar_procesamiento()
    iniciar_registro()
    iniciar_notificacion()

},5000)
