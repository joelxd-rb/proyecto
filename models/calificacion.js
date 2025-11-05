import mongoose from "mongoose"

const CalificacionSchema = new mongoose.Schema({
  parcial1: { type: Number, required: true},
  parcial2: { type: Number, required: true},
  parcial3: { type: Number, required: true},
  promedio: { type: Number, required: true}
});

export default mongoose.model('Calificaion', CalificacionSchema);
