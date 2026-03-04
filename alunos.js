const alunos = [
    "Ana",
    "Bruno",
    "Carlos",
    "Daniela",
    "Eduardo"
];

const lista = document.getElementById("lista-alunos");

alunos.forEach(function(aluno) {
    const item = document.createElement("li");
    item.textContent = aluno;
    lista.appendChild(item);
});
