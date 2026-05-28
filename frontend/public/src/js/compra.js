const resumoCompra = document.getElementById("resumoCompra");
const totalCompra = document.getElementById("totalCompra");
const checkoutForm = document.querySelector(".checkout-form");
const mensagemCompra = document.getElementById("mensagemCompra");
const carrinhoCompra = JSON.parse(localStorage.getItem("carrinho")) || [];

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarResumo() {
    if (carrinhoCompra.length === 0) {
        resumoCompra.innerHTML = "<p>Nenhum item no pedido.</p>";
        totalCompra.innerText = "R$ 0,00";
        return;
    }

    let total = 0;
    resumoCompra.innerHTML = "";

    carrinhoCompra.forEach(item => {
        total += item.preco;

        const itemCompra = document.createElement("div");
        itemCompra.className = "item-carrinho";
        itemCompra.innerHTML = `<span>${item.nome}</span><strong>${formatarPreco(item.preco)}</strong>`;
        resumoCompra.appendChild(itemCompra);
    });

    totalCompra.innerText = formatarPreco(total);
}

checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (carrinhoCompra.length === 0) {
        mensagemCompra.innerText = "Volte ao cardapio e adicione itens antes de confirmar.";
        return;
    }

    mensagemCompra.innerText = "Pedido confirmado! Retire na cafeteria. Nao realizamos entrega.";
    localStorage.removeItem("carrinho");
});

mostrarResumo();
