let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adiciona a referência para o campo de busca do HTML
let caixaDeBusca = document.querySelector("#caixaDeBusca");

// Adiciona um "escutador de eventos" para o campo de busca
caixaDeBusca.addEventListener("input", buscar);

// Chama a função para carregar os dados assim que a página carregar
document.addEventListener("DOMContentLoaded", iniciar);

async function iniciar() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function buscar() {
    // Pega o valor digitado, em minúsculas para facilitar a comparação
    let termoBusca = caixaDeBusca.value.toLowerCase();

    // Filtra o array 'dados'
    let dadosFiltrados = dados.filter(dado => {
        // Verifica se o nome ou a descrição contêm o termo buscado
        return dado.nome.toLowerCase().includes(termoBusca) || 
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    // Renderiza os cards com os dados filtrados
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    // Limpa o container antes de renderizar os novos cards
    cardContainer.innerHTML = "";
    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h1>${dado.nome}</h1>
        <h2>${dado.data_criacao}</h2>       
        <p>${dado.descricao}</p>
        <a href="${dado.link_oficial}" target="_blank">Saiba mais</a>
        
        tag: ${dado.tags}
        `;
        cardContainer.appendChild(article);        
    }
}
