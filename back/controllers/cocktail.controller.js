import Cocktail from "../models/cocktail.model.js"
import cocktailValidation from "../validations/cocktail.validation.js"

const createCocktail = async(req,res)=>{
    try {
        const {body} = req
        if(!body){
            return res.status(400).json({message: "no data in the request"})
        }
        const {error} = cocktailValidation(body).cocktailCreate
        if(error){
            return res.status(401).json(error.details[0].message)
        }
        body.auteur = req.user.id
        const cocktail = new Cocktail(body)
        const newCocktail = await cocktail.save()
        return res.status(201).json(newCocktail)        
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Server error", error: error})
    }
}

const getAllCocktails = async(req, res) => {
    try {
        const cocktails = await Cocktail.find().populate("auteur", "pseudo")
        return res.status(200).json(cocktails)
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Server Error", error: error})
    }
}

const getCocktailById = async(req,res) => {
    try {
        const cocktail = await Cocktail.findById(req.params.id).populate("auteur", "pseudo")
        if(!cocktail){
            return res.status(404).json({message: "cocktail doesn't exist"})
        }
        return res.status(200).json(cocktail)
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Server error", error: error})
    }
}

const updateCocktail = async(req,res) => {
    try {
        const {body} = req
        if(!body){
            return res.status(400).json({message: "No data in the request"})
        }

        const {error} = cocktailValidation(body).cocktailUpdate
        if(error){
            return res.status(401).json(error.details[0].message)
        }
        const updatedCocktail = await Cocktail.findByIdAndUpdate(req.params.id, body, {new: true})
        if(!updatedCocktail){
            res.status(404).json({message: "cocktail doesn't exist"})
        }
        return res.status(200).json(updatedCocktail)
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Server error", error: error})
    }
}

const deleteCocktail = async(req, res) => {
    try {
        const cocktail = await Cocktail.findByIdAndDelete(req.params.id)
        if(!cocktail){
            return res.status(404).json({message: "cocktail doesn't exist"})
        }
        return res.status(200).json({message: "cocktail has been deleted"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message: "Server error", error: error})
    }
}

export { createCocktail, getAllCocktails, getCocktailById, updateCocktail, deleteCocktail }