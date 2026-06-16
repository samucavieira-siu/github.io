// Botão modo escuro
var btnEscuro = document.getElementById("bot-escuro");

btnEscuro.addEventListener("click", function() {
  
  document.body.classList.toggle("modo-escuro");
  
  // Muda o emoji
  if (document.body.classList.contains("modo-escuro")) {
    btnEscuro.textContent = "☀️";
  } else {
    btnEscuro.textContent = "🌙";
  }
  
  
});

// Validação do formulário

var formulario = document.getElementById("contato");

if (formulario) {
  
  formulario.addEventListener("submit", function(evento) {
    var temErro = false;

    // Validar o campo Nome (mínimo de 3 letras)
    var campoNome = document.getElementById("campo-nome");
    var grupoNome = document.getElementById("nome");
    if (campoNome.value.trim().length < 3) {
      grupoNome.classList.add("campo-invalido");
      temErro = true;
    } else {
      grupoNome.classList.remove("campo-invalido");
    }

    // Validar o campo E-mail (procura por @ e ponto)
    var campoEmail = document.getElementById("campo-email");
    var grupoEmail = document.getElementById("email");
    var emailTexto = campoEmail.value;
    if (emailTexto.indexOf("@") === -1 || emailTexto.indexOf(".") === -1) {
      grupoEmail.classList.add("campo-invalido");
      temErro = true;
    } else {
      grupoEmail.classList.remove("campo-invalido");
    }

    // Se houver algum erro, cancela o envio automático do HTML
    if (temErro === true) {
      evento.preventDefault();
    } else {
      alert("Mensagem enviada com sucesso!");
    }
    
  });
}
// Mudar o tamanho da fonte
var btnAumentar = document.getElementById("bot-aumentar");
var btnDiminuir = document.getElementById("bot-diminuir");

// Definimos que o tamanho inicial padrão da página é 16 pixels
var tamanhoAtual = 16;

// aumentar a fonte
btnAumentar.addEventListener("click", function() {
  if (tamanhoAtual < 22) { // Limite máximo para não quebrar o layout
    tamanhoAtual = tamanhoAtual + 2;
    document.body.style.fontSize = tamanhoAtual + "px";
  }
});

// diminuir a fonte
btnDiminuir.addEventListener("click", function() {
  if (tamanhoAtual > 12) { // Limite mínimo para manter legível
    tamanhoAtual = tamanhoAtual - 2;
    document.body.style.fontSize = tamanhoAtual + "px";
  }
});