
const jogos = [
    {
        nome: "Stardew Valley",
        preco: 24.99,
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/413150/header.jpg"
    },
    {
        nome: "The Sims 4",
        preco: 0,
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1222670/header.jpg"
    },
    {
        nome: "Resident Evil 4",
        preco: 149.90,
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg"
    },
    {
        nome: "GTA V",
        preco: 99.90,
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg"
    },
    {
        nome: "Terraria",
        preco: 19.99,
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/105600/header.jpg"
    },
    {
        nome: "Portal 2",
        preco: 32.99,
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/620/header.jpg"
    }
];

let carrinho = [];

const listaJogos = document.getElementById("lista-jogos");
const pesquisa = document.getElementById("pesquisa");
const itensCarrinho = document.getElementById("itens-carrinho");
const totalElemento = document.getElementById("total");
const mensagemVazia = document.getElementById("mensagem-vazia");
const finalizarCompra = document.getElementById("finalizar-compra");

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarJogos(filtro = "") {
    listaJogos.innerHTML = "";

    const encontrados = jogos.filter(jogo =>
        jogo.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    if (encontrados.length === 0) {
        listaJogos.innerHTML = "<p>Nenhum jogo encontrado.</p>";
        return;
    }

    encontrados.forEach(jogo => {
        const card = document.createElement("div");
        card.className = "card";

        const imagem = document.createElement("img");
        imagem.src = jogo.imagem;
        imagem.alt = "Capa do jogo " + jogo.nome;
        imagem.onerror = function () {
            this.alt = "Imagem indisponível: " + jogo.nome;
            this.src = "https://placehold.co/460x215/202035/ffffff?text=Imagem+indisponivel";
        };

        const nome = document.createElement("h3");
        nome.textContent = jogo.nome;

        const preco = document.createElement("p");
        preco.className = "preco";
        preco.textContent = jogo.preco === 0
            ? "Grátis"
            : formatarPreco(jogo.preco);

        const botao = document.createElement("button");
        botao.textContent = "Adicionar ao carrinho";
        botao.addEventListener("click", () => adicionarCarrinho(jogo.nome));

        card.append(imagem, nome, preco, botao);
        listaJogos.appendChild(card);
    });
}

function adicionarCarrinho(nome) {
    const jogo = jogos.find(item => item.nome === nome);
    carrinho.push(jogo);
    mostrarCarrinho();
}

function removerCarrinho(indice) {
    carrinho.splice(indice, 1);
    mostrarCarrinho();
}

function mostrarCarrinho() {
    itensCarrinho.innerHTML = "";

    mensagemVazia.hidden = carrinho.length > 0;

    carrinho.forEach((jogo, indice) => {
        const item = document.createElement("div");
        item.className = "item-carrinho";

        const nome = document.createElement("span");
        nome.textContent = jogo.nome + " - " + formatarPreco(jogo.preco);

        const botao = document.createElement("button");
        botao.className = "remover";
        botao.textContent = "Remover";
        botao.addEventListener("click", () => removerCarrinho(indice));

        item.append(nome, botao);
        itensCarrinho.appendChild(item);
    });

    const total = carrinho.reduce((soma, jogo) => soma + jogo.preco, 0);
    totalElemento.textContent = formatarPreco(total);
}

pesquisa.addEventListener("input", () => {
    mostrarJogos(pesquisa.value);
});

finalizarCompra.addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum jogo ao carrinho primeiro!");
        return;
    }

    alert("Compra simulada com sucesso! Obrigado por visitar a GameStore.");
    carrinho = [];
    mostrarCarrinho();
});

mostrarJogos();
mostrarCarrinho();
