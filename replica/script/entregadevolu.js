
function atualizarCards() {
    let entrega = 0;
    let devolucao = 0;
    let atraso = 0;

    document.querySelectorAll(".item").forEach(item => {
        const status = item.dataset.status;
        if (status === "entrega") entrega++;
        if (status === "devolucao") devolucao++;
        if (status === "atraso") atraso++;
    });

    document.getElementById("entregasPendentes").innerText = entrega;
    document.getElementById("devolucoesPendentes").innerText = devolucao;
    document.getElementById("devolucoesAtraso").innerText = atraso;

    document.getElementById("alertaAtraso").style.display =
        atraso > 0 ? "block" : "none";
}

// ENTREGA
function registrarEntrega(botao) {
    const item = botao.closest(".item");
    item.dataset.status = "entregue";
    item.style.opacity = "0.5";
    botao.innerText = "Entregue";
    botao.disabled = true;
    atualizarCards();
}

// DEVOLUÇÃO
function registrarDevolucao(botao) {
    const item = botao.closest(".item");
    item.dataset.status = "devolvido";
    item.style.opacity = "0.5";
    botao.innerText = "Devolvido";
    botao.disabled = true;
    atualizarCards();
}

// BUSCA
document.getElementById("busca").addEventListener("input", function () {
    const termo = this.value.toLowerCase();

    document.querySelectorAll(".item").forEach(item => {
        const texto = (
            item.dataset.nome +
            item.dataset.matricula +
            item.dataset.epi
        ).toLowerCase();

        item.style.display = texto.includes(termo) ? "flex" : "none";
    });
});

atualizarCards();

