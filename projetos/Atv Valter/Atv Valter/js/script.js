function obterdados(){
    let nome = prompt("Qual é o seu nome completo?");
    let idade = prompt("Quantos anos você tem?");
    let endereco = prompt("Qual é o seu endereço?");
    let telefone = prompt("Qual é o seu telefone?");

    document.querySelector("#dados").innerHTML = `
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Idade:</strong> ${idade} anos</p>
        <p><strong>Endereço:</strong> ${endereco}</p>
        <p><strong>Telefone:</strong> ${telefone}</p>
    `;
}