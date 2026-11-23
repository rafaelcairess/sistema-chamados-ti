const { test, expect } = require("@playwright/test");

const errosDasPaginas = new WeakMap();

async function cadastrarChamado(page, dados) {
  await page.locator('a[href="#novo-chamado"]').click();
  await page.locator("#titulo").fill(dados.titulo);
  await page.locator("#solicitante").fill(dados.solicitante);
  await page.locator("#categoria").selectOption(dados.categoria);
  await page.locator("#prioridade").selectOption(dados.prioridade);
  await page.locator("#descricao").fill(dados.descricao);
  await page.locator("#salvar-chamado").click();
}

test.beforeEach(async ({ page }) => {
  const erros = [];
  errosDasPaginas.set(page, erros);
  page.on("pageerror", (erro) => erros.push(erro.message));
  await page.goto("/index.html");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test.afterEach(async ({ page }) => {
  expect(errosDasPaginas.get(page)).toEqual([]);
});

test("cadastra e lista um chamado", async ({ page }) => {
  await cadastrarChamado(page, {
    titulo: "Impressora sem conexão",
    solicitante: "Ana",
    categoria: "hardware",
    prioridade: "alta",
    descricao: "A impressora não responde.",
  });

  await expect(page).toHaveURL(/#chamados$/);
  await expect(page.locator(".ticket-title")).toHaveText(
    "Impressora sem conexão"
  );
  await expect(page.locator('[data-prioridade="alta"]')).toHaveText("Alta");
  await expect(page.locator('[data-status="aberto"]')).toHaveText("Aberto");

  await page.reload();
  await expect(page.locator(".ticket-title")).toHaveText(
    "Impressora sem conexão"
  );
});

test("pesquisa e filtra chamados", async ({ page }) => {
  await cadastrarChamado(page, {
    titulo: "Impressora sem conexão",
    solicitante: "Ana",
    categoria: "hardware",
    prioridade: "alta",
    descricao: "A impressora não responde.",
  });
  await cadastrarChamado(page, {
    titulo: "Acesso ao sistema",
    solicitante: "Bruno",
    categoria: "acesso",
    prioridade: "baixa",
    descricao: "Usuário bloqueado.",
  });

  await page.locator("#busca-chamados").fill("impressora");
  await expect(page.locator(".ticket-title")).toHaveText(
    "Impressora sem conexão"
  );

  await page.locator("#busca-chamados").fill("");
  await page.locator("#filtro-prioridade").selectOption("baixa");
  await expect(page.locator(".ticket-title")).toHaveText("Acesso ao sistema");
});

test("edita prioridade e status", async ({ page }) => {
  await cadastrarChamado(page, {
    titulo: "Configurar computador",
    solicitante: "Carla",
    categoria: "hardware",
    prioridade: "media",
    descricao: "Instalar programas necessários.",
  });

  await page.locator('[data-action="editar"]').click();
  await expect(page).toHaveURL(/#novo-chamado$/);
  await page.locator("#prioridade").selectOption("alta");
  await page.locator("#status").selectOption("em-atendimento");
  await page.locator("#salvar-chamado").click();

  await expect(page.locator('[data-prioridade="alta"]')).toHaveText("Alta");
  await expect(page.locator('[data-status="em-atendimento"]')).toHaveText(
    "Em atendimento"
  );

  await page.reload();
  await expect(page.locator('[data-prioridade="alta"]')).toHaveText("Alta");
  await expect(page.locator('[data-status="em-atendimento"]')).toHaveText(
    "Em atendimento"
  );
});

test("cancela a edição sem alterar o chamado", async ({ page }) => {
  await cadastrarChamado(page, {
    titulo: "Falha na rede",
    solicitante: "Daniel",
    categoria: "rede",
    prioridade: "alta",
    descricao: "Sem acesso à internet.",
  });

  await page.locator('[data-action="editar"]').click();
  await page.locator("#titulo").fill("Título alterado");
  await page.locator("#cancelar-edicao").click();

  await expect(page.locator(".ticket-title")).toHaveText("Falha na rede");
});

test("exclui somente após confirmação", async ({ page }) => {
  await cadastrarChamado(page, {
    titulo: "Trocar teclado",
    solicitante: "Elisa",
    categoria: "hardware",
    prioridade: "baixa",
    descricao: "Teclas não funcionam.",
  });

  await page.locator('[data-action="excluir"]').click();
  await expect(page.locator("#confirmacao-exclusao")).toBeVisible();
  await page.locator("#cancelar-exclusao").click();
  await expect(page.locator(".ticket-title")).toHaveText("Trocar teclado");

  await page.locator('[data-action="excluir"]').click();
  await page.locator("#confirmar-exclusao").click();
  await expect(page.locator(".tickets-table__empty")).toHaveText(
    "Nenhum chamado cadastrado."
  );

  await page.reload();
  await expect(page.locator(".tickets-table__empty")).toHaveText(
    "Nenhum chamado cadastrado."
  );
});

test("bloqueia cadastro com campos obrigatórios vazios", async ({ page }) => {
  await page.locator('a[href="#novo-chamado"]').click();
  await page.locator("#salvar-chamado").click();

  await expect(page.locator("#erro-titulo")).toBeVisible();
  await expect(page.locator("#erro-solicitante")).toBeVisible();
  await expect(page.locator("#erro-categoria")).toBeVisible();
  await expect(page.locator("#erro-prioridade")).toBeVisible();
  await expect(page.locator("#erro-descricao")).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("chamados")))
    .toBeNull();
});
