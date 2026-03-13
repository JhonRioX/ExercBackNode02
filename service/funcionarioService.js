let bd = require("../repository/funcionarioRepository.json");

class FuncService {

    getFunc() {
        return bd;
    }

    inserirFunc(obj) {

        const {funcao, cpf} = obj;
        const objetoFunc = {id: bd.length + 1, funcao, cpf};

        if(!funcao || !cpf) {
            throw new Error(`Algo está errado. Tente novamente.`);
        }

        if(funcao == " " || cpf == " ") {
            throw new Error(`Preencha todos os campos.`);
        }

        bd.push(objetoFunc);
        return "Funcionário inserido com sucesso!";

    }

    atualizarFunc(id, obj) {

        let objetoFunc = bd.find(item => item.id == id);

        if(!objetoFunc) {
            throw new Error(`Funcionário com o ID ${id} não encontrado.`);
        }

        objetoFunc.funcao = obj.funcao;
        objetoFunc.cpf = obj.cpf;

        return "Funcionário atualizado com sucesso!";

    }

    excluirFunc(id) {

        let objetoFunc = bd.find((item) => item.id == id);

        if(!objetoFunc) {
            throw new Error(`Funcionário com o ID ${id} não encontrado.`);
        }

        bd = bd.filter(item => item.id != id);

        return "Funcionário excluído com sucesso!";

    }

}

module.exports = FuncService;