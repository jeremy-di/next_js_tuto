
import { Router } from "express";
import { createCocktail, getAllCocktails, getCocktailById, updateCocktail, deleteCocktail } from "../controllers/cocktail.controller.js"
import auth from '../middlewares/auth.js'

const router = Router()

router.post('/new', auth, createCocktail)
router.get('/all', getAllCocktails)
router.get('/:id', getCocktailById)
router.put('/:id', auth, updateCocktail)
router.delete('/:id', auth, deleteCocktail)

export default router