document.addEventListener("DOMContentLoaded", () => {
  const formChamado = document.getElementById("form-chamado");
  const idChamado = document.getElementById("id-chamado");
  const cancelarEdicao = document.getElementById("cancelar-edicao");
  const salvarChamado = document.getElementById("salvar-chamado");
  const tituloFormulario = document.getElementById("form-title");

  if (!formChamado) {
    return;
  }

  function atualizarLista() {
    if (typeof aplicarFiltros === "function") {
      aplicarFiltros();
    }
  }

  function limparFormulario() {
    formChamado.reset();
    idChamado.value = "";
    cancelarEdicao.hidden = true;
    salvarChamado.textContent = "Salvar chamado";
    tituloFormulario.textContent = "Novo chamado";
  }

  function iniciarEdicao(chamado) {
    idChamado.value = chamado.id;
    document.getElementById("titulo").value = chamado.titulo;
    document.getElementById("solicitante").value = chamado.solicitante;
    document.getElementById("categoria").value = chamado.categoria;
    document.getElementById("prioridade").value = chamado.prioridade;
    document.getElementById("prazo").value = chamado.prazo || "";
    document.getElementById("status").value = chamado.status || "aberto";
    document.getElementById("descricao").value = chamado.descricao;

    cancelarEdicao.hidden = false;
    salvarChamado.textContent = "Salvar alterações";
    tituloFormulario.textContent = "Editar chamado";
    window.location.hash = "novo-chamado";
    document.getElementById("novo-chamado").focus();
  }

  formChamado.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const idInput = idChamado.value;
    const titulo = document.getElementById("titulo").value.trim();
    const solicitante = document.getElementById("solicitante").value.trim();
    const categoria = document.getElementById("categoria").value;
    const prioridade = document.getElementById("prioridade").value;
    const prazo = document.getElementById("prazo").value;
    const status = document.getElementById("status").value;
    const descricao = document.getElementById("descricao").value.trim();

    if (!titulo || !solicitante || !categoria || !prioridade || !descricao) {
      return;
    }

    const id = idInput ? Number(idInput) : Date.now();
    const chamadoExistente = obterChamados().find((item) => item.id === id);
    const chamado = {
      id,
      titulo,
      solicitante,
      categoria,
      prioridade,
      prazo: prazo || "",
      descricao,
      status,
      dataCriacao: chamadoExistente?.dataCriacao || new Date().toISOString(),
    };

    if (idInput) {
      atualizarChamado(chamado);
    } else {
      adicionarChamado(chamado);
    }

    limparFormulario();
    atualizarLista();
    window.location.hash = "chamados";
    document.getElementById("chamados").focus();
  });

  cancelarEdicao.addEventListener("click", () => {
    limparFormulario();
    window.location.hash = "chamados";
    document.getElementById("chamados").focus();
  });

  document.addEventListener("chamado:editar", (evento) => {
    iniciarEdicao(evento.detail.chamado);
  });

  document.addEventListener("chamado:excluido", (evento) => {
    if (Number(idChamado.value) === evento.detail.id) {
      limparFormulario();
    }
  });
});
