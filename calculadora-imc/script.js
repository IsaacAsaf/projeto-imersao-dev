// Ei, JavaScript! Vamos pegar as ferramentas que vamos precisar da nossa caixa de HTML.
const calculateBtn = document.getElementById('calculate-btn'); // O botão de "Calcular"
const weightInput = document.getElementById('weight'); // A caixinha onde se digita o peso
const heightInput = document.getElementById('height'); // A caixinha onde se digita a altura
const resultContainer = document.getElementById('result-container'); // A área escondida que vai mostrar o resultado
const imcValueElement = document.getElementById('imc-value'); // O lugar onde vamos escrever o número do IMC
const imcStatusElement = document.getElementById('imc-status'); // O lugar onde vamos escrever se a pessoa está no peso normal, etc.

// --- A Função Mágica que Faz a Conta ---
// Esta função é chamada quando o botão "Calcular" é apertado.
function calculateImc() {
    // 1. Pega o que a pessoa escreveu nas caixinhas e transforma em número.
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    // 2. Verifica se a pessoa digitou números de verdade (e não letras ou deixou em branco).
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        // Se os números forem inválidos, mostra um aviso.
        alert("Opa! Por favor, coloque um peso e uma altura de verdade.");
        return; // Para a função aqui mesmo.
    }

    // 3. A fórmula secreta do IMC! Peso dividido pela altura ao quadrado.
    const imc = weight / (height * height);

    // 4. Agora que temos o número, vamos chamar nosso amigo que sabe mostrar o resultado na tela.
    displayResult(imc);
}

// --- A Função que Mostra o Resultado na Tela ---
// Esta função recebe o número do IMC e desenha o resultado.
function displayResult(imc) {
    // Prepara duas caixinhas vazias: uma para o texto (status) e outra para a cor.
    let status = '';
    let color = '';

    // Agora, vamos ver em qual categoria o número do IMC se encaixa.
    if (imc < 18.5) {
        status = 'Abaixo do peso';
        color = '#8ab4f8'; // A cor será azul.
    } else if (imc >= 18.5 && imc < 24.9) {
        status = 'Peso normal';
        color = '#81c995'; // A cor será verde.
    } else if (imc >= 25 && imc < 29.9) {
        status = 'Sobrepeso';
        color = '#fdd663'; // A cor será amarela.
    } else {
        status = 'Obesidade';
        color = '#f28b82'; // A cor será vermelha.
    }

    // Agora vamos escrever as informações nos lugares certos lá no HTML.
    imcValueElement.textContent = imc.toFixed(2); // Mostra o número do IMC com duas casas depois da vírgula.
    imcStatusElement.textContent = status; // Mostra o texto (ex: "Peso normal").
    imcStatusElement.style.color = color; // Pinta o texto com a cor que escolhemos.

    // Tira a "capa de invisibilidade" da área de resultado para que ela apareça!
    resultContainer.classList.remove('hidden');
}

// --- O "Ouvido" do Botão ---
// Aqui, a gente fala para o JavaScript: "Fique de ouvido no botão 'Calcular'. Quando alguém clicar, chame a função 'calculateImc'".
calculateBtn.addEventListener('click', calculateImc);