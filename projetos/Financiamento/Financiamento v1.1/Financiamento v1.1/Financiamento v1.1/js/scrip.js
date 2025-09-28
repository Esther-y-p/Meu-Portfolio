/*Quando criar uma função no html, chame ela aqui no js, para isso, use "function" e ponha o nome que vc colocou na sua função*/
function calcular(){
    let valor = document.getElementById('valor').value;
    let entrada= document.getElementById('entrada').value;
    let select = document.getElementById('select').value;

    if(select = '1x'){
        let x = (parseFloat(valor) - parseFloat (entrada))

        /*a aspa faz parte da semântica, mas ela demosntra que está chamando uma variável lá do html */
        document.getElementById('valorparcerlas').value = x.toLocaleString ('pt-BR', {style: 'currency', currency: 'BRL'});
    }
}

   