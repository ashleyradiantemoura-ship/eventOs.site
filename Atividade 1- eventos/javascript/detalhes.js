const eventos = {


techfuture:{
titulo:"Tech Future 2026",
imagem:"../imagens/festa.jpg",
categoria:"Tecnologia",
data:"20/07/2026",
local:"São Paulo - SP",
preco:"R$120,00",
vagas:"400 vagas disponíveis",
descricao:"Evento sobre tecnologia, inovação e novidades do futuro digital."
},



campnou:{
titulo:"Camp Nou Experience",
imagem:"../imagens/campnou.jpg",
categoria:"Esporte",
data:"15/09/2026",
local:"Barcelona - Espanha",
preco:"R$899,00",
vagas:"300 vagas disponíveis",
descricao:"Conheça o estádio do Barcelona, museu e bastidores do clube."
},



juventus:{
titulo:"Juventus Stadium Tour",
imagem:"../imagens/stadio-allianz.jpg",
categoria:"Esporte",
data:"08/11/2026",
local:"Allianz Stadium - Itália",
preco:"R$750,00",
vagas:"250 vagas disponíveis",
descricao:"Tour pelo estádio da Juventus com acesso exclusivo."
},



gpbelgica:{
titulo:"GP da Bélgica - Fórmula 1",
imagem:"../imagens/gpbelgica.jpg",
categoria:"Automobilismo",
data:"26/07/2026",
local:"Spa-Francorchamps - Bélgica",
preco:"R$3.500,00",
vagas:"150 vagas disponíveis",
descricao:"Experiência completa acompanhando uma etapa da Fórmula 1."
},



bariloche:{
titulo:"Inverno em Bariloche",
imagem:"../imagens/bariloche.jpg",
categoria:"Turismo",
data:"05/07/2026",
local:"Bariloche - Argentina",
preco:"R$2.800,00",
vagas:"100 vagas disponíveis",
descricao:"Viagem para aproveitar neve, paisagens e experiências únicas."
},



rockrio:{
titulo:"Rock in Rio 2026",
imagem:"../imagens/rockrio.webp",
categoria:"Festival",
data:"10/09/2026",
local:"Rio de Janeiro - Brasil",
preco:"R$450,00",
vagas:"1000 vagas disponíveis",
descricao:"Um dos maiores festivais de música do mundo."
},



febraban:{
titulo:"FEBRABAN TECH 2026",
imagem:"../imagens/febrabantech.jpg",
categoria:"Tecnologia",
data:"09/06/2026",
local:"São Paulo - SP",
preco:"R$250,00",
vagas:"500 vagas disponíveis",
descricao:"Evento de tecnologia, inovação e transformação digital."
},



gpmonaco:{
titulo:"GP de Mônaco - Fórmula 1",
imagem:"../imagens/gpmonaco.jpg",
categoria:"Automobilismo",
data:"24/05/2026",
local:"Monte Carlo - Mônaco",
preco:"R$4.000,00",
vagas:"120 vagas disponíveis",
descricao:"Veja de perto uma das corridas mais famosas da Fórmula 1."
},



cruzeiro:{
titulo:"Cruzeiro Marítimo Internacional",
imagem:"../imagens/cruzeiro.jpg",
categoria:"Lazer",
data:"05/01/2027",
local:"Santos - Brasil",
preco:"R$3.500,00",
vagas:"200 vagas disponíveis",
descricao:"Cruzeiro com lazer, entretenimento e experiências no mar."
},



wimbledon:{
titulo:"Wimbledon Experience",
imagem:"../imagens/wimbledon.jpg",
categoria:"Esporte",
data:"03/07/2026",
local:"Londres - Inglaterra",
preco:"R$4.200,00",
vagas:"80 vagas disponíveis",
descricao:"Assista ao tradicional torneio de tênis inglês."
},



resort:{
titulo:"Experiência Resort & Águas Termais",
imagem:"../imagens/resort.jpg",
categoria:"Lazer",
data:"22/01/2027",
local:"Caldas Novas - GO",
preco:"R$350,00",
vagas:"300 vagas disponíveis",
descricao:"Dias de descanso em um resort com águas termais."
},



lemans:{
titulo:"24 Horas de Le Mans",
imagem:"../imagens/lemans.jpg",
categoria:"Automobilismo",
data:"13/06/2026",
local:"Le Mans - França",
preco:"R$2.800,00",
vagas:"150 vagas disponíveis",
descricao:"Uma das maiores provas automobilísticas do mundo."
},



tomorrowland:{
titulo:"Tomorrowland",
imagem:"../imagens/tomorrowland.jpg",
categoria:"Festival",
data:"24/07/2026",
local:"Bélgica",
preco:"R$3.200,00",
vagas:"700 vagas disponíveis",
descricao:"Festival internacional de música eletrônica."
},



aurora:{
titulo:"Aurora Boreal",
imagem:"../imagens/auroraboreal.jpg",
categoria:"Turismo",
data:"15/12/2026",
local:"Islândia",
preco:"R$6.500,00",
vagas:"50 vagas disponíveis",
descricao:"Experiência para observar um dos fenômenos naturais mais incríveis."
},



paris:{
titulo:"Experiência Cultural em Paris",
imagem:"../imagens/culturaparis.jpg",
categoria:"Cultura",
data:"05/09/2026",
local:"Paris - França",
preco:"R$2.500,00",
vagas:"150 vagas disponíveis",
descricao:"Conheça monumentos, história e cultura francesa."
},



carnaval:{
titulo:"Carnaval do Rio",
imagem:"../imagens/carnavalrio.jpg",
categoria:"Cultura",
data:"14/02/2027",
local:"Rio de Janeiro - Brasil",
preco:"R$900,00",
vagas:"600 vagas disponíveis",
descricao:"Experiência cultural com o maior carnaval do Brasil."
},



chocolate:{
titulo:"Festival de Chocolate",
imagem:"../imagens/chocofest.webp",
categoria:"Gastronomia",
data:"18/04/2026",
local:"Gramado - Brasil",
preco:"R$350,00",
vagas:"400 vagas disponíveis",
descricao:"Festival gastronômico com chocolates e experiências."
},



nba:{
titulo:"NBA Experience",
imagem:"../imagens/nba.jpg",
categoria:"Esporte",
data:"20/01/2027",
local:"Nova York - EUA",
preco:"R$5.000,00",
vagas:"100 vagas disponíveis",
descricao:"Experiência para conhecer o universo da NBA."
},



disney:{
titulo:"Disney Cultural Experience",
imagem:"../imagens/disney.jpg",
categoria:"Lazer",
data:"10/07/2026",
local:"Orlando - EUA",
preco:"R$4.800,00",
vagas:"200 vagas disponíveis",
descricao:"Viagem inesquecível pelos parques da Disney."
},



louvre:{
titulo:"Exposição de Arte no Louvre",
imagem:"../imagens/louvre.jpg",
categoria:"Cultura",
data:"18/10/2026",
local:"Paris - França",
preco:"R$300,00",
vagas:"300 vagas disponíveis",
descricao:"Visita cultural ao famoso museu do Louvre."
}

};


const url = new URLSearchParams(window.location.search);

const escolhido = url.get("evento");

const evento = eventos[escolhido];

if (!evento) {

    alert("Evento não encontrado.");

} else {

    document.getElementById("imagemEvento").src = evento.imagem;
    document.getElementById("categoria").textContent = evento.categoria;
    document.getElementById("titulo").textContent = evento.titulo;
    document.getElementById("data").textContent = evento.data;
    document.getElementById("local").textContent = evento.local;
    document.getElementById("preco").textContent = evento.preco;
    document.getElementById("vagas").textContent = evento.vagas;
    document.getElementById("descricao").textContent = evento.descricao;

    document.getElementById("inscricao").href =
    "../páginas/inscricoes.html?evento=" + escolhido;

}