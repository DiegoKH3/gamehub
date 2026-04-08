const API = "http://localhost:3000/api/reviews";

let allData = [];
let filteredData = [];
let currentPage = 1;
const itemsPerPage = 8;

fetch(API)
    .then(res => res.json())
    .then(data => {

        if (!data.length) return;

        allData = data;
        filteredData = data.slice(1); 

        const hero = document.getElementById("hero");

        const main = data[0];

        hero.innerHTML = `
            <a href="review.html?id=${main.id}" class="hero-link">
                <div class="hero-image">
                    <img src="http://localhost:3000/uploads/${main.imagen}">
                </div>
                <div class="hero-info">
                    <span class="hero-badge">🆕 Última noticia</span>
                    <h2>${main.titulo}</h2>
                    <p>${main.descripcion}</p>
                    <div class="meta">${main.autor}</div>
                </div>
            </a>
        `;

        renderPage();

        document.getElementById("searchInput").addEventListener("input", e => {
            const value = e.target.value.toLowerCase();

            filteredData = allData
                .slice(1)
                .filter(r => r.titulo.toLowerCase().includes(value));

            currentPage = 1;
            renderPage();
        });

    })
    .catch(err => console.error("Error:", err));

function renderPage() {
    const container = document.getElementById("reviews-container");
    const pagination = document.getElementById("pagination");

    container.innerHTML = "";
    pagination.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const pageItems = filteredData.slice(start, end);

    pageItems.forEach(r => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <div class="card-img">
                <img src="http://localhost:3000/uploads/${r.imagen}">
            </div>
            <div class="card-content">
                <h3>${r.titulo}</h3>
                <p>${r.descripcion.substring(0, 90)}...</p>
                <div class="meta">${r.autor}</div>
                <a class="read-more" href="review.html?id=${r.id}">Leer más →</a>
            </div>
        `;

        container.appendChild(div);
    });

    renderPagination();
}

function renderPagination() {
    const pagination = document.getElementById("pagination");

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");

        btn.textContent = i;
        btn.classList.add("page-btn");

        if (i === currentPage) {
            btn.classList.add("active");
        }

        btn.onclick = () => {
            currentPage = i;
            renderPage();
        };

        pagination.appendChild(btn);
    }
}