document.addEventListener("DOMContentLoaded", () => {
  const listaChamados = document.getElementById("lista-chamados");
  const dialogoExclusao = document.getElementById("confirmacao-exclusao");
  const confirmarExclusao = document.getElementById("confirmar-exclusao");
  let idParaExcluir = null;

  if (!listaChamados || !dialogoExclusao || !confirmarExclusao) {
    return;
  }

  function buscarChamado(id) {
    return obterChamados().find((chamado) => chamado.id === id);
  }

  function atualizarLista() {
    if (typeof aplicarFiltros === "function") {
      aplicarFiltros();
    }
  }

  listaChamados.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-action]");

    if (!botao) {
      return;
    }

    const linha = botao.closest("[data-id]");
    const id = Number(linha?.dataset.id);
    const chamado = buscarChamado(id);

    if (!chamado) {
      return;
    }

    if (botao.dataset.action === "editar") {
      document.dispatchEvent(
        new CustomEvent("chamado:editar", { detail: { chamado } })
      );
      return;
    }

    if (botao.dataset.action === "excluir") {
      idParaExcluir = id;
      dialogoExclusao.showModal();
    }
  });

  confirmarExclusao.addEventListener("click", () => {
    if (idParaExcluir === null || !excluirChamado(idParaExcluir)) {
      return;
    }

    document.dispatchEvent(
      new CustomEvent("chamado:excluido", { detail: { id: idParaExcluir } })
    );
    idParaExcluir = null;
    atualizarLista();
  });

  dialogoExclusao.addEventListener("close", () => {
    idParaExcluir = null;
  });
});
