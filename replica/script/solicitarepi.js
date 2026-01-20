
//FUNÇÕES DO ARQUIVO "solicitado.php"
//Essa função é chamada quando aperta no botão Recusar
function mostrarRecusa(id) {
  document.getElementById("divRecusa-"+id).style.display = 'block';  
  document.getElementById("botoes-"+id).style.display = "none";
}

//Essa função é chamada quando aperta no botão Cancelar
function cancelarRecusa(id) {
    document.getElementById('divRecusa-'+id).style.display = 'none';
    document.getElementById("botoes-"+id).style.display = "flex";
}

//Essa função é chamada quando aperta no botão Salvar
function salvarRecusa(id){
  let motivo = document.getElementById('motivo-'+id).value;

  if(motivo === ""){
    alert("Digite o motivo da recusa");

  }else{
    fetch('../api/recusa.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: `id_solicitacao=${id}&motivo_recusa=${motivo}`
    })
    .then(response => response.json())
    .then(data => {
    if (data.sucesso) {
      location.reload() 

    } else {
      alert("Erro ao recusar solicitação.");
    }
    })
  }
}

//Essa função é chamada quando aperta no botão Aprovar a solicitação
function aprovarSolicitacao(id){

  fetch('../api/aprova.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: `id_solicitacao=${id}`
    })
    .then(response => response.json())
    .then(data => {
    if (data.sucesso) {
      location.reload() 

    } else {
      alert("Erro ao aprovar a solicitação.");
    }
    })
  
}


//FUNÇÕES DO ARQUIVO "cadastroEpi.php"
// Seleciona os elementos do modal
var modal = document.getElementById("modalConfirmacao");

function abrirModal() {
    modal.style.display = "flex";
}

function fecharModal() {
    modal.style.display = "none";
}

function excluirCadastroEpi(id) {
    fetch('../api/excluirCadastroEpis.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: `id_epi=${id}`
    })
    .then(response => response.json())
    .then(data => {
    if (data.sucesso) { 
        alert("EPI excluído com sucesso!");
        fecharModal();
        location.reload()

    } else {
      alert("Erro ao excluir o cadastro de EPI.");
    }
    }) 
}




