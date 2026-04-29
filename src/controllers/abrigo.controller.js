const Abrigo = require('../models/abrigo.model')


exports.listar = async (req, res) => {

    try {

        const data = await Abrigo.getAll()

        res.json(data)

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }

}


exports.buscarPorId = async (req, res) => {

    try {

        const { id } = req.params

        const abrigo = await Abrigo.getById(id)

        if (!abrigo) {
            return res.status(404).json({
                erro: 'Abrigo não encontrado'
            })
        }

        res.json(abrigo)

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }

}


exports.criar = async (req, res) => {

    try {

        const novo = await Abrigo.create(req.body)

        res.status(201).json(novo)

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }

}


exports.atualizar = async (req, res) => {

    try {

        const { id } = req.params

        const existe = await Abrigo.getById(id)

        if (!existe) {
            return res.status(404).json({
                erro: 'Abrigo não encontrado'
            })
        }

        const atualizado = await Abrigo.update(
            id,
            req.body
        )

        res.json(atualizado)

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }

}


exports.deletar = async (req, res) => {

    try {

        const { id } = req.params

        const removido = await Abrigo.delete(id)

        if (!removido) {
            return res.status(404).json({
                erro: 'Abrigo não encontrado'
            })
        }

        res.json({
            mensagem: 'Abrigo removido com sucesso',
            dados: removido
        })

    } catch (error) {

        res.status(500).json({
            erro: error.message
        })

    }

}