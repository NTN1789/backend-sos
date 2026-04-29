const express = require('express')
const cors = require('cors')

const abrigoRoutes = require('./routes/abrigo.routes')
const necessidadeRoutes = require('./routes/necessidade.routes')
const doacaoRoutes = require('./routes/doacao.routes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/abrigos', abrigoRoutes)
app.use('/necessidades', necessidadeRoutes)
app.use('/doacoes', doacaoRoutes)

module.exports = app