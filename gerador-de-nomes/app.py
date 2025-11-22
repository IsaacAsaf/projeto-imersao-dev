# Importa o Flask e outras ferramentas necessárias
from flask import Flask, request, jsonify
# Importa o "crachá de permissão" que permite a conversa entre o site e o Python
from flask_cors import CORS
import random

# 1. A Lógica Original do seu Projeto de Console
def gerar_nome_usuario(palavra_chave):
    """Gera um nome de usuário aleatório baseado em uma palavra-chave."""
    if not palavra_chave or not palavra_chave.strip():
        return "Palavra inválida"
    
    numero_aleatorio = random.randint(100, 999)
    simbolos = ['_', '.', '']
    simbolo_aleatorio = random.choice(simbolos)
    
    nome_gerado = f"{palavra_chave.strip().lower()}{simbolo_aleatorio}{numero_aleatorio}"
    return nome_gerado

# 2. A "Ponte" da API com Flask
app = Flask(__name__)
# AQUI ESTÁ A MÁGICA: Damos o crachá de permissão para o nosso app.
CORS(app)

# Define a rota (o endereço) que o JavaScript vai chamar
@app.route('/gerar', methods=['POST'])
def handle_geracao():
    dados = request.get_json()

    if not dados or 'palavra' not in dados:
        return jsonify({'erro': 'Nenhuma palavra-chave fornecida'}), 400

    palavra_chave_recebida = dados['palavra']
    nome_de_usuario = gerar_nome_usuario(palavra_chave_recebida)
    
    return jsonify({'nome_gerado': nome_de_usuario})

# Linha para rodar o servidor Flask quando executamos o script
if __name__ == '__main__':
    # O debug=True ajuda a gente a ver os erros mais fácil
    app.run(debug=True, port=5000)