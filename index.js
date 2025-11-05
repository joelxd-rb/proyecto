import express from 'express';
import ejs from 'ejs';
import rutas from './rutas/rutas.js';
import { conectarDB } from './BD/conectar.js';

async function conectar(){
  await conectarDB()
}

const app= express()
app.set("view engine", "ejs")
app.set("views", "./views")
app.use(express.urlencoded({extended:true}))
app.use("/", rutas)
app.use((req, res,next) => {
  res.status(404).render("404");
});
 
const PORT=process.env.PORT || 5000

conectarDB()

app.listen(PORT, function(){
	console.log("Servidor en http://localhost:" + PORT)
});