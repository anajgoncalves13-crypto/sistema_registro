const fs = require('fs');
const path = require('path');


const pastaRegistros = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(pastaRegistros, 'atendimentos.txt');


if (!fs.existsSync(pastaRegistros)) {
    fs.mkdirSync(pastaRegistros);
}


function adicionarAtendimento(cliente, servico) {
    const registro = `Cliente: ${cliente} | Serviço: ${servico}\n`;
    fs.appendFileSync(caminhoArquivo, registro, 'utf-8');
    console.log(' Atendimento registrado.');
}


function mostrarHistorico() {
    if (!fs.existsSync(caminhoArquivo)) {
        console.log('Nenhum atendimento registrado ainda.');
        return;
    }

    const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
    console.log('\n Histórico de atendimentos:');
    console.log(conteudo);
}

adicionarAtendimento('Felipe', 'Driver');
adicionarAtendimento('Gabriela', 'Backup');
adicionarAtendimento('Hugo', 'Rede');


mostrarHistorico();