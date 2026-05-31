const facts = [
    "Арсений видел больше графиков, чем средний трейдер за три жизни.",
    "NFT-подарки оказались подарками в основном для рынка.",
    "Каждое падение называлось временной коррекцией.",
    "Трейдинг дал деньги, NFT дал опыт.",
    "Крипта Трампа вошла в чат.",
    "Арсений покупал на хаях ещё до того, как это стало мейнстримом.",
    "Когда рынок падал, он называл это скидками.",
    "Легенды говорят, что его портфель пережил несколько сезонов криптозимы."
];

const btn = document.getElementById("btn");
const factBox = document.getElementById("factBox");

btn.addEventListener("click", () => {
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factBox.textContent = randomFact;
});
