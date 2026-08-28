// Botão "Jogar agora"
const playButton = document.getElementById("playButton");

playButton.addEventListener("click", () => {
    document.getElementById("brawlers").scrollIntoView({
        behavior: "smooth"
    });
});

// Informações dos Brawlers
const buttons = document.querySelectorAll(".infoButton");

const brawlerInfo = {
    Shelly: "Shelly usa sua espingarda para causar muito dano de perto. Seu Super pode destruir obstáculos e empurrar inimigos.",
    
    Colt: "Colt é um excelente atirador. Suas rajadas de balas podem causar muito dano quando acertam o alvo.",
    
    Spike: "Spike é um Brawler que lança cactos explosivos. Seu Super cria uma área que desacelera os inimigos."
};

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const brawler = button.dataset.brawler;

        alert(
            "⭐ " + brawler.toUpperCase() + "\n\n" +
            brawlerInfo[brawler]
        );
    });

});

// Brawler aleatório
const randomButton = document.getElementById("randomButton");
const result = document.getElementById("result");

const brawlers = [
    "Shelly 🔫",
    "Colt 🔴",
    "Spike 🌵",
    "Bull 🐂",
    "Jessie ⚡",
    "Dynamike 💣",
    "Leon 🦎",
    "Crow 🐦‍⬛",
    "Poco 🎸",
    "El Primo 💪"
];

randomButton.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * brawlers.length);

    result.textContent =
        "Seu Brawler é: " + brawlers[randomIndex] + "!";

});

// Efeito simples nos cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});
