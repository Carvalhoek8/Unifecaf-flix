const express = require('express')

const router = express.Router()

const filmeController = require('../controller/filmeController')

router.get('/v1/controle-filmes/filme', filmeController.getFilmes)

router.get('/v1/controle-filmes/filme/:id', filmeController.getFilmeById)

router.get('/v1/controle-filmes/filtro/filme', filmeController.getFilmeByNome)

module.exports = router