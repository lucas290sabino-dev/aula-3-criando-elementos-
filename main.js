'use strict'

const botaoCadastrar = document.getElementById('cadastrar')
let contadorCodigo = 1

function cadastrarProduto(){
    const tabela = document.getElementById('tabela')
    const caixaProduto =  document.getElementById('nome-produto')
    const caixaQtd = document.getElementById('qtd-produto')
    const caixaPreco = document.getElementById('preco-produto')

    const novaLinha = document.createElement('tr')

    const tdCodigo = document.createElement('td')
    tdCodigo.textContent = contadorCodigo++

    const tdNome = document.createElement('td')
    tdNome.textContent= caixaProduto.value

    const tdQtd = document.createElement('td')
    tdQtd.textContent = caixaProduto.value

    const tdPreco = document.createElement('td')
    tdPreco.textContent = caixaPreco.value

    novaLinha.append(tdCodigo)
    novaLinha.append(tdNome)
    novaLinha.append(tdQtd)
    novaLinha.append(tdPreco)

    tabela.append(novaLinha)
}
    

botaoCadastrar.addEventListener('click', cadastrarProduto)
