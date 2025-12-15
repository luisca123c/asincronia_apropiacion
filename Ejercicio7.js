function funcion_promesa(){
    return new Promise((resolve)=>{
        setTimeout(()=> resolve ("Promesa Cumplida"),2000)
    })
}
async function iniciar(){
    console.log("Iniciando Promesa...");
    let promesa = await funcion_promesa()
    console.log(promesa);
}

iniciar();