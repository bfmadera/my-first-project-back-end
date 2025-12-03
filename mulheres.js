const express = require("express")
const router = express.Router()

const app = express()
const porta = 3333


const mulheres = [
    {
        nome: 'Bárbara Fernandes Madera',
        imagem: 'https://github.com/bfmadera.png',
        minibio: ' Desenvolvedora, Engenheira de Dados, Apaixonada por Gatos e TI'
    },
    {
        nome: 'Débora Fernandes Madera',
        imagem:  '',
        minibio: 'Psicologa TCC, Gamer, Apaixonada por Gatos e Música'
    },

    {
        nome: 'Mari Lúcia Cáceres Fernandes',
        imagem: '',
        minibio: 'Servidora Pública, Advogada, Apoixonada por Gatos e Moda '
    }
]
function mostraMulheres(request, response){
    response.json(mulheres)
}
function mostraPorta() {
    console.log('Servidor criado e rodando na porta ', porta)
}

app.use(router.get('/mulheres', mostraMulheres))
app.listen(porta, mostraPorta)


