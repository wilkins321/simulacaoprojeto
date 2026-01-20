const usuarios = [
  {nome:"Wilkins Lacerda", matricula:"001", email:"wilkinsdax21@gmail.com", setor:"TI", status:"Ativo"},
  {nome:"Maize Costa", matricula:"002", email:"maizedax21@gmail.com", setor:"RH", status:"Ativo"},
  {nome:"Alana Mangieri", matricula:"003", email:"alanadaz21@gmail.com", setor:"Financeiro", status:"Inativo"},
];

function atualizar() {
  const busca = document.getElementById("busca").value.toLowerCase();
  const setor = document.getElementById("setor").value;
  const statusFiltro = document.getElementById("status").value;
  const tbody = document.getElementById("lista");

  tbody.innerHTML = "";

  let ativos = 0;
  let inativos = 0;

  usuarios.forEach((u, i) => {
    if (
      (u.nome.toLowerCase().includes(busca) ||
       u.matricula.includes(busca) ||
       u.email.toLowerCase().includes(busca)) &&
      (setor === "" || u.setor === setor) &&
      (statusFiltro === "" || u.status === statusFiltro)
    ) {
      if (u.status === "Ativo") ativos++;
      else inativos++;

      tbody.innerHTML += `
      <tr>
        <td>${u.nome}</td>
        <td>${u.matricula}</td>
        <td>${u.email}</td>
        <td>${u.setor}</td>
        <td><span class="status ${u.status === "Ativo" ? "ativo":"inativo"}">${u.status}</span></td>
        <td>
          <button class="${u.status === "Ativo" ? "btn-desativar":"btn-ativar"}"
          onclick="toggle(${i})">
          ${u.status === "Ativo" ? "Desativar":"Ativar"}
          </button>
        </td>
      </tr>`;
    }
  });

  document.getElementById("ativos").innerText = usuarios.filter(u=>u.status==="Ativo").length;
  document.getElementById("inativos").innerText = usuarios.filter(u=>u.status==="Inativo").length;
  document.getElementById("total").innerText = usuarios.length;
}

function toggle(i){
  usuarios[i].status = usuarios[i].status === "Ativo" ? "Inativo" : "Ativo";
  atualizar();
}

document.querySelectorAll("input,select").forEach(el =>
  el.addEventListener("input", atualizar)
);

atualizar();