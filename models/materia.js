import mongoose from "mongoose"

const MateriaSchema = new mongoose.Schema({
  id_mat: { type: mongoose.Schema.Types.ObjectId, required: true},
  nombre_mat : { type: String, required: true },
});

export default mongoose.model('Materia', MateriaSchema);
