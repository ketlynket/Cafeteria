const connection = require('../Database/database')
const Produto = require('../Models/produtoModel')

class ProdutoController {
    async listarProdutos(req, res){
        try{
            const [rows] = await connection.query("SELECT * FROM produtos");

            res.json(rows);
        } catch(err) {
            res.status(500).json({ erro: err.message });
        }
    }
}

module.exports = new ProdutoController();