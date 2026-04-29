const db = require('../config/db')

exports.getAll = async () => {
    const result = await db.query(
        'SELECT * FROM abrigos ORDER BY id'
    )

    return result.rows
}


exports.getById = async (id) => {

    const result = await db.query(
        'SELECT * FROM abrigos WHERE id = $1',
        [id]
    )

    return result.rows[0]
}


exports.create = async (data) => {

    const {
        nome,
        endereco,
        capacidade
    } = data


    const result = await db.query(
        `INSERT INTO abrigos
        (nome,endereco,capacidade)
        VALUES($1,$2,$3)
        RETURNING *`,
        [
            nome,
            endereco,
            capacidade
        ]
    )

    return result.rows[0]

}


exports.update = async (id, data) => {

    const {
        nome,
        endereco,
        capacidade
    } = data

    const result = await db.query(
        `UPDATE abrigos
         SET nome = $1,
             endereco = $2,
             capacidade = $3
         WHERE id = $4
         RETURNING *`,
         [
            nome,
            endereco,
            capacidade,
            id
         ]
    )

    return result.rows[0]

}


exports.delete = async (id) => {

    const result = await db.query(
        'DELETE FROM abrigos WHERE id = $1 RETURNING *',
        [id]
    )

    return result.rows[0]

}