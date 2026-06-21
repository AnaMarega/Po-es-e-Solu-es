# Poções e Soluções 🔮

Este é o projeto da loja de poções de **Annabelle Merigold**, localizada no **Beco da Última Saída**. Trata-se de uma aplicação completa (Web Service + Frontend) construída para cadastrar, listar e remover poções de forma dinâmica usando uma estética clássica e sóbria e o tema de bruxaria/Harry Potter.

# Trouxa Contratada para Desenvolvimento

- Ana Rita Marega Gonçalves
- 15746365

## 🛠️ Tecnologias Utilizadas

- **Backend (Web Service):** Node.js, Express, Sequelize e banco de dados SQLite em memória (`:memory:`).
- **Frontend:** HTML5, CSS3 Customizado (Paleta escura, fontes elegantes, animações mágicas, totalmente responsivo) e JavaScript (AJAX com a API `fetch`).
- **Design:** Fonte sóbria (família *Gill Sans* via Google Fonts/local), tons escuros de obsidian, roxo místico e detalhes em ouro envelhecido.

---

## 📂 Estrutura do Projeto

```
Felix Felicis/
├── public/                 # Arquivos estáticos do frontend
│   ├── css/
│   │   └── style.css       # Estilo temático da loja, painel administrativo e página secreta
│   ├── js/
│   │   ├── app.js          # Consome a API de poções para a visão do comprador
│   │   ├── admin.js        # Gerencia requisições AJAX de cadastro/deleção
│   │   └── polissuco.js    # Lógica da página secreta (Poção Polissuco)
│   ├── images/             # Ilustrações das poções e fachada da loja
│   ├── index.html          # Página principal da loja (Comprador)
│   ├── admin.html          # Painel administrativo da loja (Annabelle)
│   └── polissuco.html      # Página secreta da Poção Polissuco 🤫
├── package.json            # Dependências e scripts do projeto
└── server.js               # Código do servidor Express e banco SQLite com Sequelize
```

---

## ⚙️ Configuração e Execução

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Passo 1: Instalar as dependências
Navegue até o diretório do projeto e execute:
```bash
npm install
```

### Passo 2: Executar o servidor
Você pode iniciar o servidor em ambiente de desenvolvimento (com auto-reload usando nodemon) ou produção:

Para ambiente de desenvolvimento:
```bash
npm run dev
```

Para iniciar diretamente com Node:
```bash
npm start
```

Após iniciar, o console exibirá:
```
Banco de dados SQLite em memória sincronizado.
Banco inicial populado com as poções padrões.
Servidor rodando na porta 3000
Acesse o site em: http://localhost:3000
```

---

## 📡 Endpoints do Web Service (API REST)

O Web Service disponibiliza as seguintes rotas sob a porta `3000`:

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| **GET** | `/api/potions` | Retorna a lista de todas as poções cadastradas (ordenadas por mais recentes primeiro). |
| **POST** | `/api/potions` | Cadastra uma nova poção. Requer um JSON com os campos `{ nome, descricao, imagem, preco }`. |
| **DELETE** | `/api/potions/:id` | Remove a poção correspondente ao ID especificado. |

---

## 🧪 Banco de Dados em Memória e Dados Iniciais

De acordo com as diretrizes da atividade, o banco de dados **SQLite roda em modo memória** (`storage: ":memory:"`). Isso significa que a base de dados é recriada limpa toda vez que o servidor é reiniciado.

Para garantir que o site nunca fique sem produtos em uma primeira inicialização, o backend executa automaticamente um *seed* ao iniciar, populando o banco com as **6 poções padrão** sugeridas na atividade:
1. Poção Blue Sky (300 moedas)
2. Poção do Perfume Misterioso (200 moedas)
3. Poção de Pinus (3000 moedas)
4. Poção da Beleza Eterna (100 moedas)
5. Poção do Arco-Íris (120 moedas)
6. Caldeirão das Verdades Secretas (150 moedas)

---

## 🤫 Página Secreta — Poção Polissuco

Existe uma página oculta no site, acessível apenas por quem conhece o ritual de entrada. Ela **não aparece na navegação principal** e não é indexada por buscadores.

### Como acessar

**Passo 1 — URL secreta**

Digite diretamente na barra de endereços do navegador:
```
http://localhost:3000/polissuco
```

**Passo 2 — Interrogatório do Ministério da Magia**

Um pop-up surgirá com a pergunta:
> *"Você trabalha para o Controle de Substâncias Ilegais do Ministério da Magia?"*

- Clique em **"Sim, sou do Ministério"** → você é redirecionado de volta à loja.
- Clique em **"🤞 Não, JURO."** → avança para a tela de senha.

**Passo 3 — Tela de Senha**

Digite a seguinte frase no campo (sem diferenciar maiúsculas/minúsculas):
```
juro solenemente não fazer nada de bom
```

**Passo 4 — Acesso liberado!**

A página da **Poção Polissuco** será revelada, contendo:
- Descrição do produto e preço (10.000 moedas de ouro)
- Botão de compra funcional com modal de confirmação
- Avaliações de clientes ilustres (G. Weasley e Bruxa Desesperada)
