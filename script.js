const WHATSAPP = "5511970272980";

const produtos = [
  // NATAL
  {id:1,nome:"Árvore de Natal Minimalista",preco:29.90,categoria:"natal",emoji:"🎄"},
  {id:2,nome:"Árvore com Presépio",preco:49.90,categoria:"natal",emoji:"✨"},
  {id:3,nome:"Sagrada Família",preco:59.90,categoria:"natal",emoji:"🕊️"},
  {id:4,nome:"Snoopy Natalino",preco:39.90,categoria:"natal",emoji:"🐶"},
  {id:5,nome:"Papai Noel Efeito Tricô",preco:19.90,categoria:"natal",emoji:"🎅"},
  {id:6,nome:"Urso Polar Natalino",preco:19.90,categoria:"natal",emoji:"🐻‍❄️"},
  {id:7,nome:"Rena Natalina",preco:19.90,categoria:"natal",emoji:"🦌"},
  {id:8,nome:"Boneco de Neve",preco:19.90,categoria:"natal",emoji:"☃️"},
  {id:9,nome:"Árvore Efeito Tricô",preco:24.90,categoria:"natal",emoji:"🎄"},
  {id:10,nome:"Bandeja Oval (17 cm)",preco:24.90,categoria:"natal",emoji:"🍽️"},
  {id:11,nome:"Letreiro Feliz Natal",preco:19.90,categoria:"natal",emoji:"🎁"},

  // RELIGIOSOS
  {id:12,nome:"Mini Jesus",preco:11.90,categoria:"religioso",emoji:"🤍"},
  {id:13,nome:"Coração de Mão",preco:11.90,categoria:"religioso",emoji:"❤️"},
  {id:14,nome:"Bom Pastor",preco:11.90,categoria:"religioso",emoji:"🐑"},
  {id:15,nome:"Sagrado Coração",preco:11.90,categoria:"religioso",emoji:"❤️"},
  {id:16,nome:"Sagrado Coração Fotinho",preco:11.90,categoria:"religioso",emoji:"💗"},
  {id:17,nome:"Em Oração",preco:11.90,categoria:"religioso",emoji:"🙏"},
  {id:18,nome:"Trono em Oração",preco:19.90,categoria:"religioso",emoji:"👑"},
  {id:19,nome:"Jesus Peregrino",preco:11.90,categoria:"religioso",emoji:"✝️"},
  {id:20,nome:"Nossa Senhora Aparecida",preco:11.90,categoria:"religioso",emoji:"💙"},
  {id:21,nome:"São Francisco",preco:11.90,categoria:"religioso",emoji:"🕊️"},
  {id:22,nome:"Virgem Maria",preco:11.90,categoria:"religioso",emoji:"💙"},
  {id:23,nome:"Kit Religioso (2 peças)",preco:15.90,categoria:"religioso",emoji:"🤍"}
];

let carrinho = [];
let categoriaAtual = "todos";

const grid = document.getElementById("productGrid");

function formatar(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function mostrarProdutos() {
  const busca = document
    .getElementById("searchInput")
    .value.toLowerCase();

  const filtrados = produtos.filter(p => {
    const combinaCategoria =
      categoriaAtual === "todos" ||
      p.categoria === categoriaAtual;

    const combinaBusca =
      p.nome.toLowerCase().includes(busca);

    return combinaCategoria && combinaBusca;
  });

  if (filtrados.length === 0) {
    grid.innerHTML = `
      <p class="empty-cart">
        Nenhum produto encontrado. ♡
      </p>
    `;
    return;
  }

  grid.innerHTML = filtrados.map(p => `
    <article class="product-card">

      <div class="product-picture">
        <span class="product-label">
          ${p.categoria === "natal" ? "Natal" : "Religioso"}
        </span>

        ${p.emoji}
      </div>

      <div class="product-info">

        <h3>${p.nome}</h3>

        <p>Uma peça especial da Da Hora 3D ♡</p>

        <div class="product-bottom">

          <span class="product-price">
            ${formatar(p.preco)}
          </span>

          <button
            class="add-button"
            onclick="adicionar(${p.id})"
            aria-label="Adicionar ${p.nome} ao carrinho"
          >
            +
          </button>

        </div>

      </div>

    </article>
  `).join("");
}

function adicionar(id) {
  const item = carrinho.find(p => p.id === id);

  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({
      id: id,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  mostrarAviso("♡ Produto adicionado ao carrinho!");
}

function atualizarCarrinho() {
  const quantidade = carrinho.reduce(
    (total, p) => total + p.quantidade, 0
  );

  const total = carrinho.reduce((soma, item) => {
    const produto = produtos.find(p => p.id === item.id);
    return soma + produto.preco * item.quantidade;
  }, 0);

  document.getElementById("cartCount").textContent = quantidade;
  document.getElementById("cartTotal").textContent = formatar(total);

  document.getElementById("checkout").disabled =
    carrinho.length === 0;

  const area = document.getElementById("cartItems");

  if (carrinho.length === 0) {
    area.innerHTML = `
      <div class="empty-cart">
        <span>♡</span>
        <h3>Seu carrinho está vazio!</h3>
        <p>Que tal escolher alguma peça especial?</p>
      </div>
    `;
    return;
  }

  area.innerHTML = carrinho.map(item => {
    const p = produtos.find(x => x.id === item.id);

    return `
      <div class="cart-row">

        <div>
          <h4>${p.nome}</h4>
          <small>${formatar(p.preco)} cada</small>

          <div class="quantity">

            <button onclick="alterar(${p.id},-1)">−</button>

            <b>${item.quantidade}</b>

            <button onclick="alterar(${p.id},1)">+</button>

            <button
              class="remove-button"
              onclick="remover(${p.id})"
            >
              Remover
            </button>

          </div>
        </div>

        <strong>
          ${formatar(p.preco * item.quantidade)}
        </strong>

      </div>
    `;
  }).join("");
}

function alterar(id, valor) {
  const item = carrinho.find(p => p.id === id);

  item.quantidade += valor;

  if (item.quantidade <= 0) {
    remover(id);
    return;
  }

  atualizarCarrinho();
}

function remover(id) {
  carrinho = carrinho.filter(p => p.id !== id);
  atualizarCarrinho();
}

function abrirCarrinho() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}

function fecharCarrinho() {
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

function mostrarAviso(texto) {
  const aviso = document.getElementById("toast");

  aviso.textContent = texto;
  aviso.classList.add("show");

  setTimeout(() => {
    aviso.classList.remove("show");
  }, 2000);
}

// FILTROS

document.getElementById("categories").addEventListener("click", e => {
  const botao = e.target.closest("[data-category]");

  if (!botao) return;

  categoriaAtual = botao.dataset.category;

  document.querySelectorAll(".category").forEach(b => {
    b.classList.toggle("active", b === botao);
  });

  mostrarProdutos();
});

// PESQUISA

document.getElementById("searchInput").addEventListener(
  "input",
  mostrarProdutos
);

// BOTÕES DO CARRINHO

document.getElementById("openCart").addEventListener(
  "click",
  abrirCarrinho
);

document.getElementById("closeCart").addEventListener(
  "click",
  fecharCarrinho
);

document.getElementById("overlay").addEventListener(
  "click",
  fecharCarrinho
);

// FINALIZAR PEDIDO PELO WHATSAPP

document.getElementById("checkout").addEventListener("click", () => {

  if (carrinho.length === 0) return;

  let total = 0;

  const lista = carrinho.map(item => {
    const p = produtos.find(x => x.id === item.id);

    const subtotal = p.preco * item.quantidade;

    total += subtotal;

    return `• ${p.nome}
Quantidade: ${item.quantidade}
Subtotal: ${formatar(subtotal)}`;
  });

  const mensagem =
`Olá, Jennifer! Tudo bem? 💜

Gostaria de fazer uma encomenda na Da Hora 3D!

*Meu pedido:*

${lista.join("\n\n")}

*Total dos produtos: ${formatar(total)}*

Poderia confirmar a disponibilidade e me informar o prazo e as opções de entrega?

Obrigada! ♡`;

  const link =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
});

// INICIAR LOJA

mostrarProdutos();
atualizarCarrinho();