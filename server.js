const express = require('express')
const cors = require('cors')

const filmeRoutes = require('./src/routes/filmeRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.use(filmeRoutes)

app.get('/teste', (req, res) => {
    res.send('API FUNCIONANDO')
})
app.listen(8080, () => {
    console.log('Servidor rodando na porta 8080')
})