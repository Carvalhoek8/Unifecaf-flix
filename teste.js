const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function testar() {
    const filmes = await prisma.tb_filme.findMany()

    console.log(filmes)
}

testar()