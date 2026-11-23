const { test } = require("@playwright/test");

test("gera capturas da interface", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/index.html");
  await page.evaluate(() => {
    localStorage.setItem(
      "chamados",
      JSON.stringify([
        {
          id: 102,
          titulo: "Configurar acesso ao sistema",
          solicitante: "Mariana",
          categoria: "acesso",
          prioridade: "media",
          prazo: "",
          descricao: "Liberar acesso para nova colaboradora.",
          status: "em-atendimento",
          dataCriacao: new Date().toISOString(),
        },
        {
          id: 101,
          titulo: "Impressora sem conexão",
          solicitante: "Carlos",
          categoria: "hardware",
          prioridade: "alta",
          prazo: "",
          descricao: "A impressora do setor não responde.",
          status: "aberto",
          dataCriacao: new Date().toISOString(),
        },
      ])
    );
  });
  await page.reload();
  await page.screenshot({ path: "assets/tela-chamados.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('a[href="#novo-chamado"]').click();
  await page.screenshot({
    path: "assets/tela-novo-chamado-mobile.png",
    fullPage: true,
  });
});
