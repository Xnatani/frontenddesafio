// Função do PDF para baixar JSON
function baixarComoJSON(nomeArquivo, dadosObjeto) {
    const conteudo = JSON.stringify(dadosObjeto, null, 2);
    const blob = new Blob([conteudo], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = nomeArquivo;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

// Carrega dados da URL (passados pelo form)
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    document.getElementById('nomeDisplay').textContent = urlParams.get('nome') || '';
    document.getElementById('sobrenomeDisplay').textContent = urlParams.get('sobrenome') || '';
    document.getElementById('emailDisplay').textContent = urlParams.get('email') || '';
    document.getElementById('idadeDisplay').textContent = urlParams.get('idade') || '';
});

// Botão Editar - volta para o formulário
document.getElementById('btnEditar').addEventListener('click', function() {
    window.history.back();
});

// Botão Confirmar - salva JSON e redireciona
document.getElementById('btnConfirmar').addEventListener('click', function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    const dadosConfirmados = {
        nome: urlParams.get('nome'),
        sobrenome: urlParams.get('sobrenome'),
        email: urlParams.get('email'),
        idade: urlParams.get('idade')
    };

    // Salva o JSON
    baixarComoJSON("data.json", dadosConfirmados);
    
    // Redireciona para página inicial
    setTimeout(() => {
        window.location.href = "index.html";
    }, 500);
});