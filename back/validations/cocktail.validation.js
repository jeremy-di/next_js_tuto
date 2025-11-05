import joi from "joi";

export default function cocktailValidation(body){
    const cocktailCreate = joi.object({
      nom: joi.string().required(),
      description: joi.string().required(),
      recette: joi.string().required(),
      auteur: joi.string()
    })

    const cocktailUpdate = joi.object({
      nom: joi.string(),
      description: joi.string(),
      recette: joi.string(),
      auteur: joi.string()
    })

    return {
        cocktailCreate: cocktailCreate.validate(body),
        cocktailUpdate: cocktailUpdate.validate(body),
    }
}
