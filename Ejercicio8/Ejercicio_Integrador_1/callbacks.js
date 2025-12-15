function consulta_usuario(callback){
    console.log("Buscando usuario...");
    setTimeout(()=>{
        callback("Luis")
    },1000)
}
function Consulta_permiso(usuario, callback){
    console.log(`Buscandos permisos del usuario: ${usuario}`);
    setTimeout(()=>{
        callback(usuario, "Permisos")
    },2000)
}
function Reporte_Final(usuario, permisos, callback)
{
    setTimeout(()=>{
        callback(`Permisos del usuario ${usuario}: \n${permisos}`)
    })
}

consulta_usuario((usuario)=>{
    console.log("Usuario Encontrado");
    Consulta_permiso(usuario,(usuario,permisos) =>{
        console.log("Permisos encontrados");
        Reporte_Final(usuario,permisos,(mensaje_final)=>{
            console.log(mensaje_final);
        })
    })
})