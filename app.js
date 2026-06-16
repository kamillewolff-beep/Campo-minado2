const minefield = document.getElementById("minefield");

// ==========================
// 25 HTML
// ==========================
const htmlItems = [
    { name: "<div>", desc: "Bloco genérico" },
    { name: "<p>", desc: "Parágrafo" },
    { name: "<a>", desc: "Link" },
    { name: "<img>", desc: "Imagem" },
    { name: "<ul>", desc: "Lista" },
    { name: "<ol>", desc: "Lista ordenada" },
    { name: "<li>", desc: "Item de lista" },
    { name: "<h1>", desc: "Título principal" },
    { name: "<h2>", desc: "Subtítulo" },
    { name: "<h3>", desc: "Título menor" },
    { name: "<button>", desc: "Botão" },
    { name: "<input>", desc: "Entrada" },
    { name: "<form>", desc: "Formulário" },
    { name: "<label>", desc: "Rótulo" },
    { name: "<span>", desc: "Texto inline" },
    { name: "<br>", desc: "Quebra de linha" },
    { name: "<hr>", desc: "Linha horizontal" },
    { name: "<strong>", desc: "Negrito" },
    { name: "<em>", desc: "Itálico" },
    { name: "<title>", desc: "Título da aba" },
    { name: "<meta>", desc: "Metadados" },
    { name: "<link>", desc: "Arquivo externo" },
    { name: "<nav>", desc: "Navegação" },
    { name: "<header>", desc: "Cabeçalho" },
    { name: "<footer>", desc: "Rodapé" }
];

// ==========================
// 25 CSS
// ==========================
const cssItems = [
    { name: "color", desc: "Cor do texto" },
    { name: "background", desc: "Fundo" },
    { name: "font-size", desc: "Tamanho da fonte" },
    { name: "font-family", desc: "Fonte" },
    { name: "margin", desc: "Espaço externo" },
    { name: "padding", desc: "Espaço interno" },
    { name: "border", desc: "Borda" },
    { name: "width", desc: "Largura" },
    { name: "height", desc: "Altura" },
    { name: "display", desc: "Exibição" },
    { name: "position", desc: "Posição" },
    { name: "top", desc: "Topo" },
    { name: "left", desc: "Esquerda" },
    { name: "right", desc: "Direita" },
    { name: "bottom", desc: "Baixo" },
    { name: "text-align", desc: "Alinhamento" },
    { name: "border-radius", desc: "Arredondado" },
    { name: "box-shadow", desc: "Sombra" },
    { name: "opacity", desc: "Transparência" },
    { name: "overflow", desc: "Conteúdo extra" },
    { name: "z-index", desc: "Camadas" },
    { name: "flex", desc: "Flexbox" },
    { name: "gap", desc: "Espaço" },
    { name: "justify-content", desc: "Horizontal" },
    { name: "align-items", desc: "Vertical" }
];

let items = [];
let mode = "";

// embaralhar
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function startGame(type) {
    minefield.innerHTML = "";
    mode = type;

    // 🔥 GARANTE EXATAMENTE 50 (25 + 25)
    let base = type === "html" ? htmlItems : cssItems;

    items = shuffle([...base, ...base]).slice(0, 50);

    items.forEach((item, index) => {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        cell.textContent = index + 1;

        cell.dataset.name = item.name;
        cell.dataset.desc = item.desc;
        cell.dataset.state = "number";

        cell.onclick = () => {

            // 1º clique → nome
            if (cell.dataset.state === "number") {
                cell.textContent = item.name;
                cell.dataset.state = "name";
                cell.classList.add(type);
                return;
            }

            // 2º clique → explicação
            if (cell.dataset.state === "name") {
                cell.textContent = item.desc;
                cell.dataset.state = "desc";
                cell.classList.add("open");
                return;
            }
        };

        minefield.appendChild(cell);
    });
}

// iniciar automático
startGame("html");