const express = require("express")

const app = express();


app.get("/", function(req,res){
console.log("PAIS: "+req.query.pais,"NOMBRE: "+req.query.nombre);
res.json({mensaje: "HOLA MUNDO DESDE node JS"})
}


)


app.listen(3000, () => {

    console.log("Servidor Iniciado");
    
})