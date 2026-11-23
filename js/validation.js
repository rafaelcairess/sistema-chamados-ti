document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-chamado");

  if (!formulario) {
    return;
  }

  const camposObrigatorios = formulario.querySelectorAll("[required]");

  camposObrigatorios.forEach((campo) => {
    const grupo = campo.closest(".form-field");

    campo.addEventListener("invalid", () => {
      grupo.classList.add("form-field--error");
    });

    campo.addEventListener("input", () => {
      if (campo.validity.valid) {
        grupo.classList.remove("form-field--error");
      }
    });

    campo.addEventListener("change", () => {
      if (campo.validity.valid) {
        grupo.classList.remove("form-field--error");
      }
    });
  });

  formulario.addEventListener("reset", () => {
    formulario.querySelectorAll(".form-field--error").forEach((grupo) => {
      grupo.classList.remove("form-field--error");
    });
  });
});
