'use strict';

function wibruj(wzor) {
    if (navigator.vibrate) {
        navigator.vibrate(wzor);
    }
}


const koszykBtn = document.getElementById("koszykBtn");
const koszykPanel = document.querySelector(".koszyk");
const koszykLista = document.querySelector(".koszyk-lista");
const koszykSuma = document.querySelector(".koszyk-suma");
const zamknijBtn = document.querySelector(".zamknij-koszyk");
const addBtn = document.querySelectorAll(".add");

let koszyk = [];

koszykBtn.addEventListener("click", () => {
    wibruj(7);
    koszykPanel.classList.toggle("otwarty");
});

if (zamknijBtn) {
    zamknijBtn.addEventListener("click", () => {
        wibruj(7);
        koszykPanel.classList.remove("otwarty");
    });
}

addBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        wibruj([4, 30, 25, 30, 100]);

        btn.classList.add("dodano");
        btn.textContent = "Dodano do koszyka";

        setTimeout(() => {
            btn.classList.remove("dodano");
            btn.textContent = "Dodaj do koszyka";
        }, 1000);

        const kafelek = btn.closest(".product");
        const nazwa = kafelek.querySelector("h4").textContent;
        const cenaTekst = kafelek.querySelector(".cena").textContent;
        const cena = parseFloat(cenaTekst);

        koszyk.push({ nazwa, cena });
        odswiezKoszyk();
    });
});

function odswiezKoszyk() {
    koszykLista.innerHTML = "";
    let suma = 0;

    koszyk.forEach((produkt, index) => {
        suma += produkt.cena;

        const wiersz = document.createElement("div");
        wiersz.classList.add("koszyk-pozycja");
        wiersz.innerHTML = `
            <span>${produkt.nazwa}</span>
            <span>${produkt.cena} zł</span>
            <button class="usun" data-index="${index}">✕</button>
        `;
        koszykLista.appendChild(wiersz);
    });

    koszykSuma.textContent = `Razem: ${suma} zł`;

    document.querySelectorAll(".usun").forEach((usunBtn) => {
        usunBtn.addEventListener("click", (e) => {
            wibruj(10);
            const idx = e.target.getAttribute("data-index");
            koszyk.splice(idx, 1);
            odswiezKoszyk();
        });
    });
}

const zamowBtn = document.querySelector(".zamow-btn");
const koszykForm = document.querySelector(".koszyk-form");

koszykForm.addEventListener("submit", (e) => {
    if (koszyk.length === 0) {
        e.preventDefault(); // Blokuje wysyłkę TYLKO wtedy, gdy koszyk jest pusty
        wibruj([15, 40, 15, 40, 15]);
        zamowBtn.textContent = "Koszyk jest pusty!";
        setTimeout(() => {
            zamowBtn.textContent = "Rezerwuj";
        }, 1200);
        return;
    }

    // Pakujemy zawartość koszyka do ukrytego pola tuż przed wysyłką
    const listaTekst = koszyk.map(p => `${p.nazwa} (${p.cena} zł)`).join(", ");
    const sumaTekst = document.querySelector(".koszyk-suma").textContent;
    document.querySelector(".ukryte-zamowienie").value = `${listaTekst} | ${sumaTekst}`;

    wibruj([10, 40, 15, 40, 40]);
    zamowBtn.textContent = "Wysyłanie...";
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
}
