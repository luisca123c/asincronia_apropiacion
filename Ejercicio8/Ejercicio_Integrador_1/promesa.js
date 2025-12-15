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
                let datos = [usuario, "Permisos"]
                resolve(datos)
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

consulta_usuario()
.then((usuario)=>{
    return Consulta_permiso(usuario)
}).then((datos)=>{
    return Reporte_Final(datos[0], datos[1])
}).then((Mensaje)=>{
    console.log(Mensaje);
})
.catch((error)=>{
    console.error(error);
})