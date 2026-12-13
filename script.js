'use strict';

const koszykBtn = document.getElementById("koszykBtn");
const koszykPanel = document.querySelector(".koszyk");
const koszykLista = document.querySelector(".koszyk-lista");
const koszykSuma = document.querySelector(".koszyk-suma");
const zamknijBtn = document.querySelector(".zamknij-koszyk");
const addBtn = document.querySelectorAll(".add");

let koszyk = [];

koszykBtn.addEventListener("click", () => {
    navigator.vibrate(7);
    koszykPanel.classList.toggle("otwarty");
});

if (zamknijBtn) {
    zamknijBtn.addEventListener("click", () => {
        navigator.vibrate(7);
        koszykPanel.classList.remove("otwarty");
    });
}

addBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        navigator.vibrate([4, 30, 25, 30, 100]);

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
            navigator.vibrate(10);
            const idx = e.target.getAttribute("data-index");
            koszyk.splice(idx, 1);
            odswiezKoszyk();
        });
    });
}

const zamowBtn = document.querySelector(".zamow-btn");
const koszykForm = document.querySelector(".koszyk-form");

koszykForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Blokuje przeładowanie strony

    if (koszyk.length === 0) {
        navigator.vibrate([15, 40, 15, 40, 15]);
        zamowBtn.textContent = "Koszyk jest pusty!";
        setTimeout(() => {
            zamowBtn.textContent = "Rezerwuj";
        }, 1200);
        return;
    }

    // Zamiana koszyka na czytelny tekst do e-maila
    const listaTekst = koszyk.map(p => `${p.nazwa} ${p.time} (${p.cena} zł)`).join(", ");
    const sumaTekst = document.querySelector(".koszyk-suma").textContent;
    document.querySelector(".ukryte-zamowienie").value = `${listaTekst} | ${sumaTekst}`;

    zamowBtn.textContent = "Wysyłanie...";

    const daneFormularza = new FormData(koszykForm);

    fetch("https://formsubmit.co/ajax/mucha.adam14@gmail.com", {
        method: "POST",
        headers: {
            "Accept": "application/json"
        },
        body: daneFormularza
    })
    .then(response => response.json())
    .then(data => {
        navigator.vibrate([10, 40, 15, 40, 40]);
        zamowBtn.textContent = "Zarezerwowano";
        koszyk = [];
        odswiezKoszyk();
        koszykForm.reset();

        setTimeout(() => {
            zamowBtn.textContent = "Rezerwuj";
            koszykPanel.classList.remove("otwarty");
        }, 1500);
    })
    .catch(error => {
        navigator.vibrate([30, 50, 30]);
        zamowBtn.textContent = "Błąd wysyłki!";
        setTimeout(() => {
            zamowBtn.textContent = "Rezerwuj";
        }, 1500);
    });
});
