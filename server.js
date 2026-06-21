import express from "express";
import cors from "cors";
import { Sequelize, DataTypes } from "sequelize";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Cria conexão com banco em memória
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: ":memory:",
  logging: false,
});

// Modelo de Poção
const Potion = sequelize.define("Potion", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  imagem: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  preco: {
    type: DataTypes.DOUBLE,
    allowNull: false,
  },
});

// Seed data
const defaultPotions = [
  {
    nome: "🧪 Poção Blue Sky",
    descricao: "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
    imagem: "/images/blue-sky.png",
    preco: 300.0,
  },
  {
    nome: "🌸 Poção do Perfume Misterioso",
    descricao: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
    imagem: "/images/perfume-misterioso.png",
    preco: 200.0,
  },
  {
    nome: "🌲 Poção de Pinus",
    descricao: "Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.",
    imagem: "/images/pinus.png",
    preco: 3000.0,
  },
  {
    nome: "💀 Poção da Beleza Eterna",
    descricao: "Veneno que mata rápido.",
    imagem: "/images/beleza-eterna.png",
    preco: 100.0,
  },
  {
    nome: "🌈 Poção do Arco-Íris",
    descricao: "Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias.",
    imagem: "/images/arco-iris.png",
    preco: 120.0,
  },
  {
    nome: "🔮 Caldeirão das Verdades Secretas",
    descricao: "As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.",
    imagem: "/images/caldeirao-verdades.png",
    preco: 150.0,
  },
];

// Rota secreta — Poção Polissuco 🤫
app.get("/polissuco", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "polissuco.html"));
});

// Rotas do Web Service
app.get("/api/potions", async (req, res) => {
  try {
    const potions = await Potion.findAll({ order: [["createdAt", "DESC"]] });
    res.json(potions);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar poções." });
  }
});

app.post("/api/potions", async (req, res) => {
  try {
    const { nome, descricao, imagem, preco } = req.body;
    if (!nome || !descricao || !imagem || preco === undefined) {
      return res.status(400).json({ error: "Todos os campos (nome, descricao, imagem, preco) são obrigatórios." });
    }
    const newPotion = await Potion.create({ nome, descricao, imagem, preco: parseFloat(preco) });
    res.status(201).json(newPotion);
  } catch (error) {
    res.status(500).json({ error: "Erro ao cadastrar a poção." });
  }
});

app.delete("/api/potions/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Potion.destroy({ where: { id } });
    if (deleted) {
      res.json({ message: "Poção removida com sucesso!" });
    } else {
      res.status(404).json({ error: "Poção não encontrada." });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao remover a poção." });
  }
});

// Inicialização do Banco de Dados e Servidor
async function startServer() {
  try {
    await sequelize.sync({ force: true });
    console.log("Banco de dados SQLite em memória sincronizado.");

    // Popular banco inicial
    await Potion.bulkCreate(defaultPotions);
    console.log("Banco inicial populado com as poções padrões.");

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
      console.log(`Acesse o site em: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Falha ao iniciar o servidor:", error);
  }
}

startServer();
