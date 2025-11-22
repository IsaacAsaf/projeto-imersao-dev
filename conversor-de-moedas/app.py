# Importa as ferramentas que vamos usar
from flask import Flask, request, jsonify
from flask_cors import CORS

# --- A LÓGICA DO SEU PROJETO ---
# Esta função faz a conta da conversão.
# Para este exemplo, vamos usar taxas de conversão fixas.
def converter_moeda(valor, moeda_origem, moeda_destino):
    """Converte um valor de uma moeda para outra."""
    
    # Dicionário com taxas de conversão de exemplo.
    # Todas as taxas são baseadas em 1 Dólar Americano (USD).
    taxas = {
        'USD': 1.0,      # Dólar Americano
        'BRL': 5.25,     # Real Brasileiro
        'EUR': 0.92,     # Euro
        'JPY': 148.50    # Iene Japonês (exemplo extra)
    }

    # Verifica se as moedas que recebemos existem no nosso dicionário.
    if moeda_origem not in taxas or moeda_destino not in taxas:
        return "Moeda inválida"

    # 1. Converte o valor da moeda de origem para Dólar (nossa moeda base).
    valor_em_usd = valor / taxas[moeda_origem]
    
    # 2. Converte o valor em Dólar para a moeda de destino.
    valor_convertido = valor_em_usd * taxas[moeda_destino]
    
    return valor_convertido

# --- A "PONTE" DA API COM FLASK ---
app = Flask(__name__)
CORS(app) # Adiciona o "crachá de permissão" para o site poder conversar com este script.

# Define a rota (o endereço) que o JavaScript vai chamar.
@app.route('/converter', methods=['POST'])
def handle_conversao():
    dados = request.get_json() # Pega os dados que o JavaScript enviou.
    resultado = converter_moeda(float(dados['valor']), dados['origem'], dados['destino'])
    return jsonify({'resultado_conversao': resultado}) # Envia a resposta de volta para o JavaScript.

# Linha para rodar o servidor Flask.
if __name__ == '__main__':
    # Rodamos na porta 5001 para não dar conflito com o outro projeto Python.
    app.run(debug=True, port=5001)