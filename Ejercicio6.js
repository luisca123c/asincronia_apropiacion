function numero_random(max)
{
    numero= Math.floor(Math.random()* max);
    console.log(numero);
    return numero;
}
const promesas = new Promise((resolve, reject) =>{
    const numero_aleatorio = numero_random(100);
    if (numero_aleatorio % 2 != 0)
    {
        resolve("Numero impar")
    }
    else{
        reject("Numero par")
    }
})

promesas.then((resultado)=>{
    console.log(resultado);
})
.catch((error)=>{
    console.error(error)
})