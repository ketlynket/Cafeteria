const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('mundoEncantado', 'root', 'senha', {
    host: 'localhost',
    dialect: 'mysql'
});

async function conectar() {
    try {
        await sequelize.authenticate();
        console.log('Conectado ao banco com sucesso!');
    } catch (erro) {
        console.error('Erro ao conectar:', erro);
    }
}

module.exports = { sequelize, conectar };