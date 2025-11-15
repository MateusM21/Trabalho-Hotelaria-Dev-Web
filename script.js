// script.js - Hotel Aurora

// Capturas
const form = document.getElementById("formCadastro");
const nome = document.getElementById("nome");
const sobrenome = document.getElementById("sobrenome");
const email = document.getElementById("email");
const resultado = document.getElementById("resultado");

// Estado
let usuarios = [];

// Validações
function validarNome(valor) {
  return valor.trim().length > 1;
}
function validarSobrenome(valor) {
  return valor.trim().length > 1;
}
function validarEmail(valor) {
  return valor.includes("@") && valor.includes(".");
}

// UI helpers
function mostrarResultado(html, tipo = "info") {
  resultado.innerHTML = `<div class="alert alert-${tipo}">${html}</div>`;
}
function formatarDados(n, s, e) {
  return `
    <strong>Nome:</strong> ${n.toUpperCase()} ${s.toUpperCase()} <br>
    <strong>Email:</strong> ${e.toLowerCase()}
  `;
}
function adicionarUsuario(n, s, e) {
  usuarios.push({ nome: n, sobrenome: s, email: e });
}
function listarUsuarios() {
  if (usuarios.length === 0) return "<em>Nenhum usuário cadastrado.</em>";
  return usuarios.map((u, idx) => 
    `<div>${idx + 1}. ${u.nome} ${u.sobrenome} — ${u.email}</div>`
  ).join("");
}
function marcarCampo(inputEl, valido) {
  inputEl.classList.remove("is-valid", "is-invalid");
  inputEl.classList.add(valido ? "is-valid" : "is-invalid");
}

// Validação em tempo real
nome.addEventListener("input", () => marcarCampo(nome, validarNome(nome.value)));
sobrenome.addEventListener("input", () => marcarCampo(sobrenome, validarSobrenome(sobrenome.value)));
email.addEventListener("input", () => marcarCampo(email, validarEmail(email.value)));

// Submit
form.addEventListener("submit", function(event) {
  event.preventDefault();
  const nomeValido = validarNome(nome.value);
  const sobrenomeValido = validarSobrenome(sobrenome.value);
  const emailValido = validarEmail(email.value);

  marcarCampo(nome, nomeValido);
  marcarCampo(sobrenome, sobrenomeValido);
  marcarCampo(email, emailValido);

  if (nomeValido && sobrenomeValido && emailValido) {
    adicionarUsuario(nome.value, sobrenome.value, email.value);
    mostrarResultado(
      "Cadastro realizado com sucesso!<hr>" +
      formatarDados(nome.value, sobrenome.value, email.value) +
      "<hr><strong>Usuários cadastrados:</strong><br>" +
      listarUsuarios(),
      "success"
    );
    form.reset();
    [nome, sobrenome, email].forEach(i => i.classList.remove("is-valid", "is-invalid"));
  } else {
    mostrarResultado("Há erros no formulário. Verifique os campos.", "danger");
  }
});
