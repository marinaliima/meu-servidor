import express from "express";

const app = express();
const PORT = 3000;

// EXERCÍCIO 1.1 
function saudacaoAssincrona(nome) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Olá, ${nome}! Bem-vindo ao Mensageiro Local.`);
    }, 2000);
  });
}

// EXERCÍCIO 1.2 
function obterMensagemPorId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        return reject(
          new Error("ID inválido: deve ser maior que zero")
        );
      } else {
        resolve({
          id: id,
          texto: "Mensagem do laboratório"
        });
      }
    }, 1000);
  });
}

// EXERCÍCIO 2.1
app.get("/saudacao-then", (req, res) => {
  saudacaoAssincrona("Marina")
    .then((mensagem) => {
      res.send(mensagem);
    });
});

// EXERCÍCIO 2.2 
app.get("/mensagem-invalida-then", (req, res) => {
  obterMensagemPorId(-5)
    .then((msg) => {
      res.json(msg);
    })
    .catch((erro) => {
      res.status(500).json({
        erro: erro.message
      });
    });
});


// EXERCÍCIO 3.1
app.get("/saudacao-async", async (req, res) => {
  try {
    const mensagem = await saudacaoAssincrona("Marina");

    res.send(mensagem);

  } catch (erro) {
    res.status(500).json({
      erro: "Falha na saudação"
    });
  }
});

// EXERCÍCIO 3.2
app.get("/mensagem-erro-async", async (req, res) => {
  try {
    const msg = await obterMensagemPorId(-10);

    res.json(msg);

  } catch (erro) {
    res.status(500).json({
      erro: erro.message
    });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});