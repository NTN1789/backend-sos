const db = require('../config/db')

exports.getAll = async () => {
    const result = await db.query('SELECT * FROM necessidades ORDER BY id')
    return result.rows
}

exports.getById = async (id) => {
    const result = await db.query(
        'SELECT * FROM necessidades WHERE id = $1',
        [id]
    )
    return result.rows[0]
}

exports.create = async (data) => {
    const {
        abrigo_id,
        item,
        quantidade_necessaria,
        quantidade_recebida = 0,
        urgencia,
        categoria,
        observacoes
    } = data

    const result = await db.query(
        `INSERT INTO necessidades
        (abrigo_id, item, quantidade_necessaria, quantidade_recebida, urgencia, categoria, observacoes)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
        [abrigo_id, item, quantidade_necessaria, quantidade_recebida, urgencia, categoria, observacoes]
    )

    return result.rows[0]
}

exports.update = async (id, data) => {
    const {
        abrigo_id,
        item,
        quantidade_necessaria,
        quantidade_recebida,
        urgencia,
        categoria,
        observacoes
    } = data

    const result = await db.query(
        `UPDATE necessidades
        SET abrigo_id = $1,
            item = $2,
            quantidade_necessaria = $3,
            quantidade_recebida = $4,
            urgencia = $5,
            categoria = $6,
            observacoes = $7
        WHERE id = $8
        RETURNING *`,
        [abrigo_id, item, quantidade_necessaria, quantidade_recebida, urgencia, categoria, observacoes, id]
    )

    return result.rows[0]
}

exports.delete = async (id) => {
    const result = await db.query(
        'DELETE FROM necessidades WHERE id = $1 RETURNING *',
        [id]
    )
    return result.rows[0]
}