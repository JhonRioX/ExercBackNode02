const express = require("express");
const FuncService = require("../service/funcionarioService");
const service = new FuncService();
const app = express.Router();

app.use(express.json());

app.get("/funcionarios", (req, res) => {
    let listaFunc = service.getFunc();
    res.json(listaFunc);
});

app.post("/funcionarios", (req, res) => {

    try {
        const corpoRequisicao = req.body;
        const respostaService = service.inserirFunc(corpoRequisicao);
        res.status(201).json({resposta: respostaService});
    } catch(erro) {
        res.status(400).json({erro: erro.message});
    }

});

app.put("/funcionarios/:id", (req, res) => {

    try {
        let id = req.params.id;
        let corpoRequisicao = req.body;
        const respostaService = service.atualizarFunc(id, corpoRequisicao);
        res.status(200).json({msg: respostaService});
    } catch(erro) {
        res.status(400).json({erro: erro.message});
    }

});

app.delete("/funcionarios/:id", (req, res) => {

    try {
        let id = req.params.id;
        const respostaService = service.excluirFunc(id);
        res.status(200).json({msg: respostaService});
    } catch(erro) {
        res.status(400).json({erro: erro.message});
    }
    
});

module.exports = app;