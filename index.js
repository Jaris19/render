const express = require("express");
const app = express();

app.use(express.json());


let bancos = [
  {
    id: 1,
    nombre: "Banco Central",
    personas: [
      { id: 1, nombre: "miguel", saldo: 1687879 },
      { id: 2, nombre: "luis", saldo: 1270203 }
    ]
  },
  {
    id: 2,
    nombre: "Banco Nacional",
    personas: [
      { id: 1, nombre: "angel", saldo: 349984 }

    ]
  },

  {
    id: 3,
    nombre: "Banreservas",
    personas: [
      { id: 1, nombre: "jeilan", saldo: 43634 },
      { id: 2, nombre: "jeidan", saldo: 13522 }
    ]
  },

  {
    id: 4,
    nombre: "scotiabank",
    personas: [
      { id: 1, nombre: "pedro", saldo: 54256 },
      { id: 2, nombre: "francisco", saldo: 235321 }
    ]
  }
];

app.get("/", (req,res) =>{
  res.json(bancos);
});

app.get("/banco", (req, res) => {
  res.json(bancos);
});


app.get("/banco/:id", (req, res) => {
  const banco = bancos.find(b => b.id == req.params.id);

  if (!banco) {
    return res.status(404).json({ mensaje: "Banco no encontrado" });
  }

  res.json(banco);
});



app.get("/banco/:id/personas", (req, res) => {
  const banco = bancos.find(b => b.id == req.params.id);

  if (!banco) {
    return res.status(404).json({ mensaje: "Banco no encontrado" });
  }

  res.json(banco.personas);
});


app.get("/banco/:id/personas/:personaId", (req, res) => {
  const banco = bancos.find(b => b.id == req.params.id);

  if (!banco) {
    return res.status(404).json({ mensaje: "Banco no encontrado" });
  }

  const persona = banco.personas.find(p => p.id == req.params.personaId);

  if (!persona) {
    return res.status(404).json({ mensaje: "Persona no encontrada" });
  }

  res.json(persona);
});



app.post("/banco", (req, res) => {
  const nuevoBanco = {
    id: bancos.length + 1,
    nombre: req.body.nombre,
    personas: []
  };

  bancos.push(nuevoBanco);

  res.status(201).json(nuevoBanco);
});



app.post("/banco/:id/personas", (req, res) => {
  const banco = bancos.find(b => b.id == req.params.id);

  if (!banco) {
    return res.status(404).json({ mensaje: "Banco no encontrado" });
  }

  const nuevaPersona = {
    id: banco.personas.length + 1,
    nombre: req.body.nombre,
    saldo: req.body.saldo
  };

  banco.personas.push(nuevaPersona);

  res.status(201).json(nuevaPersona);
});


app.put("/banco/:id/personas/:personaId", (req, res) => {
  const banco = bancos.find(b => b.id == req.params.id);

  if (!banco) {
    return res.status(404).json({ mensaje: "Banco no encontrado" });
  }

  const persona = banco.personas.find(p => p.id == req.params.personaId);

  if (!persona) {
    return res.status(404).json({ mensaje: "Persona no encontrada" });
  }

  persona.nombre = req.body.nombre || persona.nombre;
  persona.saldo = req.body.saldo || persona.saldo;

  res.json(persona);
});



app.delete("/banco/:id/personas/:personaId", (req, res) => {
  const banco = bancos.find(b => b.id == req.params.id);

  if (!banco) {
    return res.status(404).json({ mensaje: "Banco no encontrado" });
  }

  banco.personas = banco.personas.filter(
    p => p.id != req.params.personaId
  );

  res.json({ mensaje: "Persona eliminada" });
});


const PORT = 3000;

app.listen(PORT, () => {
  console.log("el servidor ejecutando en http://localhost:3000");
});