const Doacao = require('../models/doacao.model')

exports.listar = async (req, res) => {
    try {
        const data = await Doacao.getAll()
        res.json(data)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.buscarPorId = async (req, res) => {
    try {
        const { id } = req.params
        const doacao = await Doacao.getById(id)

        if (!doacao) {
            return res.status(404).json({ erro: 'Doação não encontrada' })
        }

        res.json(doacao)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.criar = async (req, res) => {
    try {
        const novaDoacao = await Doacao.create(req.body)
        res.status(201).json(novaDoacao)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.atualizar = async (req, res) => {
    try {
        const { id } = req.params

        const existe = await Doacao.getById(id)
        if (!existe) {
            return res.status(404).json({ erro: 'Doação não encontrada' })
        }

        const atualizada = await Doacao.update(id, req.body)
        res.json(atualizada)
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}

exports.deletar = async (req, res) => {
    try {
        const { id } = req.params

        const removida = await Doacao.delete(id)

        if (!removida) {
            return res.status(404).json({ erro: 'Doação não encontrada' })
        }

        res.json({ mensagem: 'Doação removida com sucesso', dados: removida })
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
}