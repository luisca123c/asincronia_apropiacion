function consulta_usuario(){
    return new Promise((resolve, reject) =>{
        let proceso = true
        if (proceso){
            console.log("Buscando usuario...");
            setTimeout(()=>{
                resolve("Luis")
            },1000)
        }
        else{
            reject("Datos de Usuario no Encontrados")
        }
    })
    
}
function Consulta_permiso(usuario){
    return new Promise((resolve, reject) => {
        let proceso = true;
        if (proceso){
            console.log(`Buscandos permisos del usuario: ${usuario}`);
            setTimeout(()=>{
                let permiso = "Permisos"
                resolve(permiso)
            },2000)
        }
        else{
            reject(`Permisos del Usuario ${usuario} No encontrados`)
        }
    })
}
function Reporte_Final(usuario, permisos)
{
    return new Promise((resolve, reject) =>{
        let proceso = true;
        if(proceso){
            setTimeout(()=>{
                resolve(`Permisos del usuario ${usuario}: \n${permisos}`)
            })  
        }
        else{
            reject(`Error al Mostrar los Datos`)
        }
    })
}

async function iniciar(){
    let usuario = await consulta_usuario();
    let permisos = await Consulta_permiso(usuario);
    let Mensaje = await Reporte_Final(usuario, permisos);
    console.log(Mensaje);
    
}

iniciar();