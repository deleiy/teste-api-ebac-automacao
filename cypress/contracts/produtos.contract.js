const Joi = require('joi')

const produtosSchema = Joi.object({
    quantidade: Joi.number(),
    produtos: Joi.array().items(
        Joi.object({
            nome: Joi.string(),
            preco: Joi.number(),
            descricao: Joi.string(),
            quantidade: Joi.number(),
            imagem: Joi.string().allow(''),
            _id: Joi.string()
        })
    )
})

export default produtosSchema;