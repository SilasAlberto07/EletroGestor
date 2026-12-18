// Regras de negócio: tipos de mão de obra
// O cliente pode cadastrar, editar e excluir os tipos (inclusive os 6 que vêm de fábrica).
const repo = require('./maoobra.repository');
const { texto, dinheiro } = require('../ipc');

function validar(dados) {
  const tipo = {
    descricao: texto(dados.descricao),
    unidade: texto(dados.unidade) || 'un',
    preco: dinheiro(dados.preco),
  };
  if (!tipo.descricao) throw new Error('Informe o tipo de mão de obra.');
  if (tipo.preco < 0) throw new Error('O valor não pode ser negativo.');

  const repetido = repo
    .listar(tipo.descricao)
    .find((t) => t.descricao.toLowerCase() === tipo.descricao.toLowerCase() && String(t.id) !== String(dados.id));
  if (repetido) throw new Error(`Já existe um tipo de mão de obra chamado "${repetido.descricao}".`);
  return tipo;
}

function listar(busca) {
  return repo.listar(texto(busca));
}

function obter(id) {
  return repo.obter(id);
}

function salvar(dados) {
  const tipo = validar(dados);
  if (dados.id) {
    if (!repo.obter(dados.id)) throw new Error('Tipo de mão de obra não encontrado.');
    repo.atualizar(dados.id, tipo);
    return repo.obter(dados.id);
  }
  return repo.obter(repo.inserir(tipo));
}

// Os orçamentos guardam uma cópia do nome, da unidade e do valor,
// então excluir um tipo não altera os orçamentos já feitos.
function excluir(id) {
  repo.excluir(id);
  return true;
}

module.exports = { listar, obter, salvar, excluir };
