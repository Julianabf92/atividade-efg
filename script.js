/* ===================================
   EFEITO NO TÍTULO PRINCIPAL
=================================== */

// Procura o primeiro h1 da página
const titulo = document.querySelector("h1");

if (titulo) {
    titulo.addEventListener("mouseenter", function () {
        titulo.style.textShadow = "0 0 20px #22c55e";
    });

    titulo.addEventListener("mouseleave", function () {
        titulo.style.textShadow = "none";
    });
}
  

// Quando o mouse sai do título
titulo.addEventListener("mouseleave", function () {

    titulo.style.textShadow =
        "none";

});


/* ===================================
   QUIZ - PERGUNTA 1
=================================== */

function verificarResposta(opcao) {

    // Procura o elemento onde será exibido o resultado
    const resultado =
        document.getElementById("resultado");

    // Verifica se escolheu a alternativa correta
    if (opcao === "a") {

        resultado.textContent =
            "✅ Correto! Senhas fortes possuem letras, números e caracteres especiais.";

    } else {

        resultado.textContent =
            "❌ Resposta incorreta. Tente novamente.";

    }

}


/* ===================================
   QUIZ - PERGUNTA 2
=================================== */

function verificarPhishing(opcao) {

    const resultado =
        document.getElementById(
            "resultadoPhishing"
        );

    if (opcao === "b") {

        resultado.textContent =
            "✅ Correto! Phishing tenta enganar usuários para roubar informações.";

    } else {

        resultado.textContent =
            "❌ Resposta incorreta.";

    }

}


/* ===================================
   QUIZ - PERGUNTA 3
=================================== */

function verificarFirewall(opcao) {

    const resultado =
        document.getElementById(
            "resultadoFirewall"
        );

    if (opcao === "b") {

        resultado.textContent =
            "✅ Correto! O firewall monitora e bloqueia tráfego suspeito.";

    } else {

        resultado.textContent =
            "❌ Resposta incorreta.";

    }

}


/* ===================================
   BOTÃO DE DICAS
=================================== */

function mostrarDicas() {

    // Procura a lista de dicas
    const dicas =
        document.getElementById(
            "listaDicas"
        );

    // Se estiver escondida
    if (dicas.style.display === "none") {

        // Mostra a lista
        dicas.style.display =
            "block";

    }

    // Caso já esteja visível
    else {

        // Esconde novamente
        dicas.style.display =
            "none";

    }

}