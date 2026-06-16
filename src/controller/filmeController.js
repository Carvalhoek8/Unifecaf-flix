const filmeModel = require('../model/filmeModel')

const getFilmes = async (req, res) => {
    try {
        const filmes = await filmeModel.getAllFilmes()

        return res.status(200).json(filmes)
    } catch (error) {
        return res.status(500).json({
            erro: 'Erro interno do servidor'
        })
    }
}

const getFilmeById = async (req, res) => {
    try {
        const id = req.params.id

        const filme = await filmeModel.getFilmeById(id)

        if (!filme) {
            return res.status(404).json({
                mensagem: 'Filme não encontrado'
            })
        }

        return res.status(200).json(filme)

    } catch (error) {
        return res.status(500).json({
            erro: 'Erro interno do servidor'
        })
    }
}

const getFilmeByNome = async (req, res) => {
    try {
        const nome = req.query.nome

        const filmes = await filmeModel.getFilmeByNome(nome)

        return res.status(200).json(filmes)

    } catch (error) {
        return res.status(500).json({
            erro: 'Erro interno do servidor'
        })
    }
}

module.exports = {
    getFilmes,
    getFilmeById,
    getFilmeByNome
}