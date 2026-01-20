

function cadastrado(){

    const mens = document.getElementById("mens");
    mens.innerText = "✅Equipamento cadastrado com sucesso.";

    setTimeout(()=>{mens.innerText = ""}, 3000);
}