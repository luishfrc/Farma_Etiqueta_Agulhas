const natal = document.getElementById("efeito-natal");

// QUANTIDADE DE FLOCOS
const quantidadeFlocos = 65;

// CRIA A NEVE
for (let i = 0; i < quantidadeFlocos; i++) {

    const floco = document.createElement("span");

    floco.className = "floco";
    floco.innerHTML = "❄";

    floco.style.left = Math.random() * 100 + "%";

    floco.style.fontSize =
        (Math.random() * 12 + 8) + "px";

    floco.style.animationDuration =
        (Math.random() * 8 + 6) + "s";

    floco.style.animationDelay =
        (Math.random() * 10) + "s";

    natal.appendChild(floco);
}

// CORES DAS BOLINHAS
const cores = [
    "#d71935",
    "#e5b422",
    "#168d60",
    "#2779c7",
    "#d71935",
    "#e5b422"
];

// CRIA OS ENFEITES DE NATAL
for (let i = 0; i < 16; i++) {

    const fio = document.createElement("div");
    const bola = document.createElement("div");

    fio.className = "fio-natal";
    bola.className = "bola-natal";

    const posicao = (i * 6.25) + 1;

    fio.style.left = posicao + "%";
    bola.style.left = `calc(${posicao}% - 9px)`;

    fio.style.height = (25 + Math.random() * 20) + "px";

    bola.style.top = fio.style.height;

    bola.style.background = cores[
        Math.floor(Math.random() * cores.length)
    ];

    natal.appendChild(fio);
    natal.appendChild(bola);
}