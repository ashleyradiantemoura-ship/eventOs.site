const eventos = {

techfuture:{
nome:"Tech Future 2026",
preco:120,
local:"São Paulo - SP"
},

campnou:{
nome:"Camp Nou Experience",
preco:899,
local:"Barcelona - Espanha"
},

juventus:{
nome:"Juventus Stadium Tour",
preco:750,
local:"Allianz Stadium - Itália"
},

gpbelgica:{
nome:"GP da Bélgica - Fórmula 1",
preco:3500,
local:"Spa-Francorchamps - Bélgica"
},

bariloche:{
nome:"Inverno em Bariloche",
preco:2800,
local:"Bariloche - Argentina"
},

rockrio:{
nome:"Rock in Rio 2026",
preco:450,
local:"Rio de Janeiro - Brasil"
},

febraban:{
nome:"FEBRABAN TECH 2026",
preco:250,
local:"São Paulo - SP"
},

gpmonaco:{
nome:"GP de Mônaco",
preco:4000,
local:"Monte Carlo - Mônaco"
},

cruzeiro:{
nome:"Cruzeiro Marítimo Internacional",
preco:3500,
local:"Santos - Brasil"
},

wimbledon:{
nome:"Wimbledon Experience",
preco:4200,
local:"Londres - Inglaterra"
},

resort:{
nome:"Experiência Resort & Águas Termais",
preco:350,
local:"Caldas Novas - GO"
},

lemans:{
nome:"24 Horas de Le Mans",
preco:2800,
local:"Le Mans - França"
},

tomorrowland:{
nome:"Tomorrowland",
preco:3200,
local:"Bélgica"
},

aurora:{
nome:"Aurora Boreal",
preco:6500,
local:"Islândia"
},

paris:{
nome:"Experiência Cultural em Paris",
preco:2500,
local:"Paris - França"
},

carnaval:{
nome:"Carnaval do Rio",
preco:900,
local:"Rio de Janeiro - Brasil"
},

chocolate:{
nome:"Festival de Chocolate",
preco:350,
local:"Gramado - Brasil"
},

nba:{
nome:"NBA Experience",
preco:5000,
local:"Nova York - EUA"
},

disney:{
nome:"Disney Cultural Experience",
preco:4800,
local:"Orlando - EUA"
},

louvre:{
nome:"Exposição de Arte no Louvre",
preco:300,
local:"Paris - França"
}

};



// Pega o evento da URL

const url = new URLSearchParams(window.location.search);

const eventoSelecionado = url.get("evento");

const evento = eventos[eventoSelecionado];

if(!evento){

    alert("Evento não encontrado.");

    throw new Error("Evento inválido");

}

// Mostra os dados do evento

if(evento){


    document.getElementById("nomeEvento").innerHTML =
    evento.nome;


    document.getElementById("precoEvento").innerHTML =
    "Preço inicial: R$ " + evento.preco.toFixed(2);


    document.getElementById("localEvento").innerHTML =
    "Local: " + evento.local;


}



// Cálculo do ingresso

const quantidade = document.getElementById("quantidade");
const tipoIngresso = document.getElementById("tipoIngresso");
const valorIngresso = document.getElementById("valorIngresso");

function calcularValor(){

    let valor = evento.preco;

    switch(tipoIngresso.value){

        case "meia":
            valor = valor * 0.5;
        break;

        case "vip":
            valor = valor * 1.5;
        break;

        case "premium":
            valor = valor * 2;
        break;

    }

    valor *= Number(quantidade.value);

    valorIngresso.innerHTML =
    "Valor Total: R$ " +
    valor.toLocaleString("pt-BR",{
        minimumFractionDigits:2
    });

}

tipoIngresso.addEventListener("change", calcularValor);

quantidade.addEventListener("input", calcularValor);

calcularValor();

// Confirmar inscrição

const formulario = document.querySelector("form");

formulario.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Inscrição realizada com sucesso!");

});

formulario.addEventListener("submit", function(e){


    e.preventDefault();



    let nome = document.getElementById("nome").value;

    let email = document.getElementById("email").value;

    let quantidade = document.getElementById("quantidade").value;

    let pagamento = document.getElementById("pagamento").value;



    alert(
        "Inscrição realizada com sucesso!\n\n" +

        "Evento: " + evento.nome +
        "\nNome: " + nome +
        "\nE-mail: " + email +
        "\nIngressos: " + quantidade +
        "\nPagamento: " + pagamento
    );


});


formulario.addEventListener("submit", function(event){

    event.preventDefault();


    let nome = document.getElementById("nome").value;

    let email = document.getElementById("email").value;

    let telefone = document.getElementById("telefone").value;

    let quantidade = document.getElementById("quantidade").value;

    let ingresso = document.getElementById("tipoIngresso").value;

    let pagamento = document.getElementById("pagamento").value;



    if(
        nome === "" ||
        email === "" ||
        telefone === "" ||
        quantidade === "" ||
        ingresso === "" ||
        pagamento === ""
    ){

        alert("Preencha todos os campos!");

        return;

    }



    alert(
        "Inscrição realizada com sucesso!\n\n" +

        "Nome: " + nome +
        "\nE-mail: " + email +
        "\nTelefone: " + telefone +
        "\nIngressos: " + quantidade +
        "\nTipo: " + ingresso +
        "\nPagamento: " + pagamento
    );



    formulario.reset();


});z
