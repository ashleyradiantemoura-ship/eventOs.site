const pesquisa = document.getElementById("pesquisa");
const categoria = document.getElementById("categoria");
const cards = document.querySelectorAll(".card");

function filtrarEventos() {

    const texto = pesquisa.value.toLowerCase().trim();
    const filtro = categoria.value;

    cards.forEach(card => {

        const titulo = card.querySelector("h3").textContent.toLowerCase();

        const categoriaCard = card.querySelector("span").classList[1];

        const correspondePesquisa =
            titulo.includes(texto);

        const correspondeCategoria =
            filtro === "todos" || categoriaCard === filtro;

        if (correspondePesquisa && correspondeCategoria) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

pesquisa.addEventListener("keyup", filtrarEventos);

categoria.addEventListener("change", filtrarEventos);

