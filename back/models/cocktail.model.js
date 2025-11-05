import mongoose from 'mongoose';

const cocktailSchema = new mongoose.Schema({
    nom: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    recette: {
      type: String,
      required: true
    },
    auteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
}, { timestamps: true });

export default mongoose.model('Cocktail', cocktailSchema);
