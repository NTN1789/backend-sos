const db = require('../config/db')

exports.getAll = async () => {
    const result = await db.query('SELECT * FROM doacoes ORDER BY id')
    return result.rows
}

exports.getById = async (id) => {
    const result = await db.query(
        'SELECT * FROM doacoes WHERE id = $1',
        [id]
    )
    return result.rows[0]
}

exports.create = async (data) => {
    const {
        necessidade_id,
        doador_nome,
        telefone,
        quantidade,
        status = 'pendente',
        data_entrega_prevista
    } = data

    const result = await db.query(
        `INSERT INTO doacoes
        (necessidade_id, doador_nome, telefone, quantidade, status, data_entrega_prevista)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [necessidade_id, doador_nome, telefone, quantidade, status, data_entrega_prevista]
    )

    return result.rows[0]
}

exports.update = async (id, data) => {
    const {
        necessidade_id,
        doador_nome,
        telefone,
        quantidade,
        status,
        data_entrega_prevista
    } = data

    const result = await db.query(
        `UPDATE doacoes
        SET necessidade_id = $1,
            doador_nome = $2,
            telefone = $3,
            quantidade = $4,
            status = $5,
            data_entrega_prevista = $6
        WHERE id = $7
        RETURNING *`,
        [necessidade_id, doador_nome, telefone, quantidade, status, data_entrega_prevista, id]
    )

    return result.rows[0]
}

exports.delete = async (id) => {
    const result = await db.query(
        'DELETE FROM doacoes WHERE id = $1 RETURNING *',
        [id]
    )
    return result.rows[0]
}