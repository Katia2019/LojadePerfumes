const form = document.getElementById("formPerfume");

const lista = document.getElementById("listaPerfumes");

let Perfumes = JSON.parse(localStorage.getItem("Perfumes")) || [];
let editandoPerfumes = null;

function renderizarLista() {

  lista.innerHTML = "";
  
  Perfumes.forEach((Perfume, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${Perfume.nome} - ${Perfume.marca} - ${Perfume.familiaolfativa} - ${Perfume.valor}
      <button onclick="excluirPerfume(${index})">Excluir</button>🤷‍♀️
      <button onclick="editandoPerfume(${index})">Alterar Dados</button>🤪
      `;

    lista.appendChild(li);
  });
}  

function excluirPerfume(index){

  Perfumes.splice(index, 1);

  localStorage.setItem("Perfumes", JSON.stringify(Perfumes));

  renderizarLista();
}

function editandoPerfume(index) {

  const Perfume = Perfumes[index];
  document.getElementById("nome").value = Perfume.nome;
  document.getElementById("marca").value = Perfume.marca;
  document.getElementById("familiaolfativa").value = Perfume.familiaolfativa;
  document.getElementById("valor").value = Perfume.valor;
  editandoPerfumes = index;
  
}

form.addEventListener("submit", function (e) {

  e.preventDefault();


  const nome = document.getElementById("nome").value.trim();

  const marca = document.getElementById("marca").value.trim();

  const familiaolfativa = document.getElementById("familiaolfativa").value.trim();

  const valor = document.getElementById("valor").value;

  if (!nome || !marca || !familiaolfativa || !valor) {

    alert("Preencha todos os campos.");
    return; // Para a função aqui, não continua
  }
  
  if (editandoPerfumes !== null) {

    Perfumes[editandoPerfumes] = {nome, marca, familiaolfativa, valor};
    editandoPerfumes = null

  }

  else {

  Perfumes.push({nome, marca, familiaolfativa, valor})   
  }

  localStorage.setItem("Perfumes", JSON.stringify(Perfumes));

  form.reset();

  renderizarLista();
});

renderizarLista();