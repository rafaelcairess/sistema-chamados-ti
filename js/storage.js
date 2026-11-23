const CHAVE_CHAMADOS = "chamados";

function obterChamados() {
  try {
    const chamados = JSON.parse(localStorage.getItem(CHAVE_CHAMADOS));
    return Array.isArray(chamados) ? chamados : [];
  } catch (erro) {
    return [];
  }
}

function salvarChamados(chamados) {
  localStorage.setItem(CHAVE_CHAMADOS, JSON.stringify(chamados));
}

function adicionarChamado(novoChamado) {
  const chamados = obterChamados();
  chamados.unshift(novoChamado);
  salvarChamados(chamados);
  return novoChamado;
}

function atualizarChamado(chamadoAtualizado) {
  const chamados = obterChamados();
  const indice = chamados.findIndex(
    (chamado) => chamado.id === chamadoAtualizado.id
  );

  if (indice === -1) {
    return false;
  }

  chamados[indice] = chamadoAtualizado;
  salvarChamados(chamados);
  return true;
}

function excluirChamado(id) {
  const chamados = obterChamados();
  const chamadosRestantes = chamados.filter((chamado) => chamado.id !== id);

  if (chamadosRestantes.length === chamados.length) {
    return false;
  }

  salvarChamados(chamadosRestantes);
  return true;
}
