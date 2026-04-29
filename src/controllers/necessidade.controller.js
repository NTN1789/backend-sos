const Necessidade = require('../models/necessidade.model')

exports.listar = async (req, res) => {
    try {
        const data = await Necessidade.getAll()
        res.json(data)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.buscarPorId = async (req, res) => {
    try {
        const { id } = req.params
        const necessidade = await Necessidade.getById(id)

        if (!necessidade) {
            return res.status(404).json({ erro: 'Necessidade não encontrada' })
        }

        res.json(necessidade)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.criar = async (req, res) => {
    try {
        const novaNecessidade = await Necessidade.create(req.body)
        res.status(201).json(novaNecessidade)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.atualizar = async (req, res) => {
    try {
        const { id } = req.params

        const existe = await Necessidade.getById(id)
        if (!existe) {
            return res.status(404).json({ erro: 'Necessidade não encontrada' })
        }

        const atualizada = await Necessidade.update(id, req.body)
        res.json(atualizada)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.deletar = async (req, res) => {
    try {
        const { id } = req.params

        const removida = await Necessidade.delete(id)

        if (!removida) {
            return res.status(404).json({ erro: 'Necessidade não encontrada' })
        }

        res.json({ mensagem: 'Necessidade removida com sucesso', dados: removida })
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}