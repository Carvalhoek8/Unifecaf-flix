const URL = 'http://localhost:8080/v1/controle-filmes/filme'

async function carregarFilmes() {

    try {

        const response = await fetch(URL)

        const filmes = await response.json()

        exibirFilmes(filmes)

    } catch (erro) {

        console.error('Erro ao carregar filmes:', erro)

    }

}

function exibirFilmes(filmes) {

    const container = document.getElementById('filmes')

    container.innerHTML = ''

    filmes.forEach(filme => {

        container.innerHTML += `
            <div class="card">
                <h2>${filme.nome}</h2>
                <p>${filme.sinopse}</p>
            </div>
        `

    })

}

async function buscarFilmes() {

    const nome = document.getElementById('busca').value

    if (nome === '') {

        carregarFilmes()
        return

    }

    try {

        const response = await fetch(
            `http://localhost:8080/v1/controle-filmes/filtro/filme?nome=${nome}`
        )

        const filmes = await response.json()

        exibirFilmes(filmes)

    } catch (erro) {

        console.error('Erro ao buscar filmes:', erro)

    }

}

carregarFilmes()