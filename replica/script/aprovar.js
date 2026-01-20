
function atualizarResumo() {
    const cards = document.querySelectorAll('.solicitacao-card');

    let total = cards.length;
    let pendente = 0;
    let aprovada = 0;
    let recusada = 0;

    cards.forEach(card => {
        const status = card.dataset.status;
        if (status === 'pendente') pendente++;
        if (status === 'aprovada') aprovada++;
        if (status === 'recusada') recusada++;
    });

    document.getElementById('total').innerText = total;
    document.getElementById('pendentes').innerText = pendente;
    document.getElementById('aprovadas').innerText = aprovada;
    document.getElementById('recusadas').innerText = recusada;
}

// RECUSAR
function mostrarRecusa(id){
    document.getElementById('divRecusa-'+id).style.display = 'block';
    document.getElementById('botoes-'+id).style.display = 'none';
}

function cancelarRecusa(id){
    document.getElementById('divRecusa-'+id).style.display = 'none';
    document.getElementById('botoes-'+id).style.display = 'flex';
}

function salvarRecusa(id){
    const motivo = document.getElementById('motivo-'+id).value;
    if(motivo === ''){
        alert('Digite o motivo da recusa');
        return;
    }

    const card = document.getElementById('solicitacao-'+id);
    card.dataset.status = 'recusada';
    document.getElementById('motivoTexto-'+id).innerText = 'Motivo: ' + motivo;

    document.getElementById('divRecusa-'+id).style.display = 'none';
    document.getElementById('botoes-'+id).style.display = 'none';

    atualizarResumo();
}

// APROVAR
function aprovarSolicitacao(id){
    const card = document.getElementById('solicitacao-'+id);
    card.dataset.status = 'aprovada';
    document.getElementById('botoes-'+id).style.display = 'none';
    atualizarResumo();
}

// BUSCA
document.getElementById('busca').addEventListener('input', function(){
    const termo = this.value.toLowerCase();
    document.querySelectorAll('.solicitacao-card').forEach(card => {
        const nome = card.dataset.nome.toLowerCase();
        card.style.display = nome.includes(termo) ? 'block' : 'none';
    });
});

// FILTRO
document.getElementById('filtroStatus').addEventListener('change', function(){
    const filtro = this.value;
    document.querySelectorAll('.solicitacao-card').forEach(card => {
        card.style.display = (!filtro || card.dataset.status === filtro)
            ? 'block'
            : 'none';
    });
});

atualizarResumo();

