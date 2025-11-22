// Vamos criar uma "caixa mágica" que vai guardar a "promessa" de que os dados do nosso livro de histórias (o data.json) vão chegar.
let dadosPromise;

// --- O Carteiro que Busca nosso Livro de Histórias ---
// Esta função vai na internet buscar nosso arquivo `data.json`.
function carregarDados() {
    // Se a gente já pediu para o carteiro ir, não precisa pedir de novo. Ele já está a caminho!
    if (dadosPromise) return dadosPromise;

    try {
        // A gente "promete" que vai buscar o arquivo. O `fetch` é o nosso carteiro.
        dadosPromise = fetch('data.json').then(response => {
            // Quando o carteiro voltar, a gente vê se ele achou o arquivo.
            if (!response.ok) throw new Error(`Erro ao carregar o arquivo: ${response.status}`);
            // Se achou, a gente abre o pacote (o `.json()`) para poder ler o que tem dentro.
            return response.json();
        });
        return dadosPromise;
    } catch (error) {
        // Se o carteiro se perder no caminho, a gente avisa no console.
        console.error("Não foi possível carregar os dados das linguagens:", error);
    }
}

// --- O Dicionário de Figurinhas ---
// Aqui a gente ensina o computador: quando você ler "javascript", use a figurinha (ícone) "devicon-javascript-plain colored".
const techIconMap = {
    javascript: 'devicon-javascript-plain colored',
    html5: 'devicon-html5-plain colored',
    css3: 'devicon-css3-plain colored',
    python: 'devicon-python-plain colored',
    git: 'devicon-git-plain colored'
    // Adicione mais tecnologias aqui conforme precisar
};

// --- O Mágico que Transforma Texto em Desenho ---
// Esta função procura as etiquetas de tecnologia nos projetos...
function renderProjectTechIcons() {
    const tagElements = document.querySelectorAll('.projeto-tags span[data-tech]');
    tagElements.forEach(tag => {
        const techKey = tag.dataset.tech; // ...lê o nome da tecnologia (ex: "javascript")...
        const iconClass = techIconMap[techKey]; // ...procura no nosso dicionário de figurinhas...

        if (iconClass) {
            // ...e se achar, troca o texto pela figurinha colorida!
            tag.innerHTML = `<i class="${iconClass}" title="${tag.textContent}"></i>`;
        }
    });
}

// --- A Lupa de Detetive (Função de Busca) ---
// Esta função é chamada quando a gente clica em "Buscar".
async function iniciarBusca() {
    // 1. Pega o texto digitado no campo de busca e converte para minúsculas.
    const termoBusca = document.querySelector('header input').value.toLowerCase();
    
    // Garante que os dados do JSON foram carregados antes de prosseguir.
    const dadosLinguagens = await carregarDados();

    // 2. Seleciona todos os elementos <article> que são cards de habilidades.
    const cards = document.querySelectorAll('section.card-container > article.card');

    // 3. Limpa qualquer descrição histórica anterior antes de uma nova busca.
    document.querySelectorAll('.descricao-historica').forEach(desc => desc.remove());

    // 4. Itera sobre cada card para decidir se ele deve ser mostrado ou escondido.
    cards.forEach(card => {
        // Pega o texto do título <h2> de cada card.
        const tituloCard = card.querySelector('h2').textContent.toLowerCase();

        // O card "Resumo de Habilidades" deve sempre ficar visível.
        if (tituloCard.includes('resumo de habilidades')) {
            card.style.display = 'flex'; // Usamos flex para manter a consistência do layout
            return; // Pula para o próximo card.
        }

        // Verifica se o título do card inclui o termo buscado.
        if (tituloCard.includes(termoBusca)) {
            card.style.display = 'flex'; // Apenas mostra o card.

            // Se a busca encontrou algo, mostra a história.
            if (termoBusca !== '') {
                const chaveDados = Object.keys(dadosLinguagens).find(key => tituloCard.includes(key));
                if (chaveDados && dadosLinguagens[chaveDados]) {
                    const descricao = document.createElement('p');
                    const dados = dadosLinguagens[chaveDados];
                    descricao.className = 'descricao-historica';
                    descricao.innerHTML = `${dados.historia} <a href="${dados.link}" target="_blank" rel="noopener noreferrer">Saiba mais</a>`;
                    card.appendChild(descricao);
                }
            }
        } else {
            card.style.display = 'none'; // Se não incluir, esconde o card.
        }
    });
}

// --- O Botão de "Ver Tudo de Novo" ---
function limparBusca() {
    // 1. Limpa o campo de input.
    document.querySelector('header input').value = '';

    // 2. Chama a função de busca. Com o campo vazio, ela mostrará todos os cards.
    iniciarBusca();
}

// --- O Segredo dos Cards (Mostrar a História) ---
// Esta função é chamada quando a gente clica em um card de habilidade.
async function mostrarDetalhes(cardElement) {
    // Garante que os dados foram carregados antes de continuar.
    const dadosLinguagens = await carregarDados();

    const descricaoExistente = cardElement.querySelector('.descricao-historica');

    // Remove qualquer outra descrição que esteja aberta em outros cards.
    document.querySelectorAll('.descricao-historica').forEach(desc => {
        if (desc.parentElement !== cardElement) {
            desc.remove();
        }
    });

    // Se o card clicado já tem uma descrição, remove-a (efeito de toggle).
    if (descricaoExistente) {
        descricaoExistente.remove();
        return;
    }

    // Pega o título do card para encontrar os dados correspondentes.
    const tituloCard = cardElement.querySelector('h2').textContent.toLowerCase();
    const chaveDados = Object.keys(dadosLinguagens).find(key => tituloCard.includes(key));

    // Se encontrou os dados, cria e adiciona o parágrafo com a história e o link.
    if (chaveDados && dadosLinguagens[chaveDados]) {
        const descricao = document.createElement('p');
        const dados = dadosLinguagens[chaveDados];
        descricao.className = 'descricao-historica';
        descricao.innerHTML = `${dados.historia} <a href="${dados.link}" target="_blank" rel="noopener noreferrer">Saiba mais</a>`;
        cardElement.appendChild(descricao);
    }
}

// --- O Ponto de Partida ---
// Quando a página HTML terminar de carregar, a gente manda o computador fazer duas coisas:
document.addEventListener('DOMContentLoaded', () => {
    carregarDados(); // 1. Pedir para o carteiro buscar nosso livro de histórias.
    renderProjectTechIcons(); // 2. Chamar o mágico para transformar os textos dos projetos em desenhos.
});

// --- O Mensageiro que Fala com o Python ---
// Esta função é chamada quando clicamos no botão "Gerar" do projeto de nomes.
async function gerarNomeDeUsuario() {
    const inputElement = document.getElementById('palavra-chave-input');
    const resultadoElement = document.getElementById('resultado-nome-usuario');
    const palavra = inputElement.value;

    resultadoElement.textContent = 'Gerando...';

    try {
        // 2. Faz a requisição para a API Flask
        const response = await fetch('http://127.0.0.1:5000/gerar', { // Manda uma mensagem para o nosso "garçom" Python.
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ palavra: palavra }), // Envia a palavra em formato JSON
        });

        // 3. Pega a resposta que o garçom trouxe da cozinha (do Python).
        const data = await response.json();

        // 4. Mostra o prato pronto (o nome gerado) na tela.
        resultadoElement.textContent = `Sugestão: ${data.nome_gerado}`;

    } catch (error) {
        // Se o garçom tropeçar ou a cozinha estiver fechada, a gente avisa que deu erro.
        resultadoElement.textContent = 'Erro ao conectar com o servidor. Verifique se o script Python está rodando.';
        console.error('Erro:', error);
    }
}

async function realizarConversao() {
    // Pega os elementos da tela
    const valorInput = document.getElementById('valor-moeda');
    const origemSelect = document.getElementById('moeda-origem');
    const destinoSelect = document.getElementById('moeda-destino');
    const resultadoElement = document.getElementById('resultado-conversao');

    // Pega os valores escolhidos pelo usuário
    const valor = valorInput.value;
    const origem = origemSelect.value;
    const destino = destinoSelect.value;

    resultadoElement.textContent = 'Convertendo...';

    try {
        // Manda o pedido para a API do conversor na porta 5001
        const response = await fetch('http://127.0.0.1:5001/converter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ valor: valor, origem: origem, destino: destino }),
        });

        const data = await response.json();

        // Formata o resultado para mostrar como dinheiro
        const resultadoFormatado = data.resultado_conversao.toLocaleString('pt-BR', { style: 'currency', currency: destino });

        resultadoElement.textContent = resultadoFormatado;

    } catch (error) {
        resultadoElement.textContent = 'Erro ao converter. Verifique se o servidor Python está rodando.';
        console.error('Erro:', error);
    }
}