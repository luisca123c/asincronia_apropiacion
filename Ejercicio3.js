function procesarPedido (callback){
    console.log("Procesando pedido");
    setTimeout(() => {
        return callback("pedido Entregado")
        
    },3000)
}

procesarPedido((respuesta)=>{
    console.log(respuesta);
})