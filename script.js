// script.js - Hotel Aurora (Login/Cadastro Card)

// Capturas dos Formulários
const formCadastro = document.getElementById("formCadastro");
const formLogin = document.getElementById("formLogin");

// Campos de Cadastro
const signupNome = document.getElementById("signupNome");
const signupEmail = document.getElementById("signupEmail");
const signupSenha = document.getElementById("signupSenha");

// Campos de Login
const loginEmail = document.getElementById("loginEmail");
const loginSenha = document.getElementById("loginSenha");

const resultado = document.getElementById("resultado");

// Estado: Carrega usuários salvos localmente
let usuarios = JSON.parse(localStorage.getItem('hotelAuroraUsuarios')) || [];

// --- Validações ---
function validarNome(valor) {
    return valor.trim().length >= 3;
}
function validarEmail(valor) {
    // Regex simples para garantir formato básico de email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(valor);
}
function validarSenha(valor) {
    // Senha deve ter pelo menos 6 caracteres
    return valor.length >= 6; 
}
function emailExiste(email) {
    return usuarios.some(u => u.email.toLowerCase() === email.toLowerCase());
}

// --- UI helpers ---
function mostrarResultado(html, tipo = "info") {
    // Garante que a div resultado tenha o estilo certo antes de mostrar o alerta
    resultado.innerHTML = `<div class="alert alert-${tipo}">${html}</div>`;
    resultado.style.display = 'block';
}
function adicionarUsuario(n, e, s) {
    usuarios.push({ nome: n, email: e, senha: s });
    localStorage.setItem('hotelAuroraUsuarios', JSON.stringify(usuarios)); // Salva no Local Storage
}
function marcarCampo(inputEl, valido) {
    inputEl.classList.remove("is-valid", "is-invalid");
    inputEl.classList.add(valido ? "is-valid" : "is-invalid");
}

// --- Validação em tempo real (Sign Up) ---
signupNome.addEventListener("input", () => marcarCampo(signupNome, validarNome(signupNome.value)));
signupEmail.addEventListener("input", () => marcarCampo(signupEmail, validarEmail(signupEmail.value)));
signupSenha.addEventListener("input", () => marcarCampo(signupSenha, validarSenha(signupSenha.value)));

// --- Handler de Cadastro (Sign Up) ---
formCadastro.addEventListener("submit", function(event) {
    event.preventDefault();
    const nomeValido = validarNome(signupNome.value);
    const emailValido = validarEmail(signupEmail.value);
    const senhaValida = validarSenha(signupSenha.value);

    marcarCampo(signupNome, nomeValido);
    marcarCampo(signupEmail, emailValido);
    marcarCampo(signupSenha, senhaValida);

    if (nomeValido && emailValido && senhaValida) {
        if (emailExiste(signupEmail.value)) {
            mostrarResultado("Erro: Este email já está cadastrado.", "alert-danger");
            marcarCampo(signupEmail, false);
            return;
        }

        adicionarUsuario(signupNome.value, signupEmail.value, signupSenha.value);
        
        mostrarResultado(
            "🎉 Cadastro realizado com sucesso! Você já pode fazer login.",
            "alert-success"
        );
        
        // Limpa e move para o Log In
        formCadastro.reset();
        [signupNome, signupEmail, signupSenha].forEach(i => i.classList.remove("is-valid", "is-invalid"));
        document.getElementById('reg-log').checked = false; 

    } else {
        mostrarResultado("Há erros no formulário. Verifique os campos. (Senha precisa de 6 caracteres, nome de 3)", "alert-danger");
    }
});


// --- Handler de Login (Log In) ---
formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = loginEmail.value.toLowerCase();
    const senha = loginSenha.value;

    const usuarioEncontrado = usuarios.find(u => u.email.toLowerCase() === email);

    if (usuarioEncontrado) {
        if (usuarioEncontrado.senha === senha) {
            mostrarResultado(
                `👋 Bem-vindo(a), **${usuarioEncontrado.nome.split(' ')[0]}**! Login efetuado com sucesso.`, 
                "alert-success"
            );
            formLogin.reset();
        } else {
            mostrarResultado("Erro de Login: Senha incorreta.", "alert-danger");
        }
    } else {
        mostrarResultado("Erro de Login: Email não encontrado. Cadastre-se!", "alert-danger");
    }
});