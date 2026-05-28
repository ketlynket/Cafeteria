let index = 0;
const slides = document.querySelectorAll(".carousel img");

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

setInterval(nextSlide, 3000);

const busca = document.getElementById("busca");
const botao = document.getElementById("btnBuscar");
const produtos = document.querySelectorAll(".card");
const carousel = document.getElementById("carousel");

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function filtrarProdutos() {
    const valorBusca = normalizar(busca.value);
    carousel.style.display = valorBusca !== "" ? "none" : "";

    produtos.forEach(produto => {
        const nome = produto.querySelector("h5").innerText;
        const textoProduto = normalizar(nome);
        produto.style.display = textoProduto.includes(valorBusca) ? "" : "none";
    });
}

busca.addEventListener("input", filtrarProdutos);
botao.addEventListener("click", filtrarProdutos);

busca.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        filtrarProdutos();
    }
});

const carrinho = [];
const botoesComprar = document.querySelectorAll(".btnComprar");
const itensCarrinho = document.getElementById("itensCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const finalizarPedido = document.getElementById("finalizarPedido");
const mensagemPedido = document.getElementById("mensagemPedido");

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarCarrinho() {
    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = "<p>Seu carrinho esta vazio.</p>";
        totalCarrinho.innerText = "R$ 0,00";
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
        return;
    }

    let total = 0;
    itensCarrinho.innerHTML = "";

    carrinho.forEach(item => {
        total += item.preco;

        const itemCarrinho = document.createElement("div");
        itemCarrinho.className = "item-carrinho";
        itemCarrinho.innerHTML = `<span>${item.nome}</span><strong>${formatarPreco(item.preco)}</strong>`;
        itensCarrinho.appendChild(itemCarrinho);
    });

    totalCarrinho.innerText = formatarPreco(total);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

botoesComprar.forEach(botaoComprar => {
    botaoComprar.addEventListener("click", () => {
        carrinho.push({
            nome: botaoComprar.dataset.nome,
            preco: Number(botaoComprar.dataset.preco)
        });

        mensagemPedido.innerText = "";
        atualizarCarrinho();
    });
});

finalizarPedido.addEventListener("click", () => {
    if (carrinho.length === 0) {
        mensagemPedido.innerText = "Adicione um item ao carrinho antes de finalizar.";
        return;
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    window.location.href = "./compra.html";
});
