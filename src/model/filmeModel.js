const prisma = require('../config/prisma')

const getAllFilmes = async () => {
    return await prisma.tb_filme.findMany()
}

const getFilmeById = async (id) => {
    return await prisma.tb_filme.findUnique({
        where: {
            id: Number(id)
        }
    })
}

const getFilmeByNome = async (nome) => {
    return await prisma.tb_filme.findMany({
        where: {
            OR: [
                {
                    nome: {
                        contains: nome
                    }
                },
                {
                    sinopse: {
                        contains: nome
                    }
                }
            ]
        }
    })
}

module.exports = {
    getAllFilmes,
    getFilmeById,
    getFilmeByNome
}