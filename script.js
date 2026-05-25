// BANCO DE DADOS LOCAL INICIAL
const defaultPosts = [
    {
        id: 1,
        title: "Inauguração do Novo Laboratório de Indústria 4.0",
        desc: "Confira a nova estrutura tecnológica voltada para a capacitação profissional e prática dos estudantes do SENAI.",
        category: "Inovação",
        type: "carousel",
        img: "https://images.unsplash.com/photo-1562774053-701939374585?w=1000&auto=format&fit=crop&q=80",
        date: "25 Mai, 2026"
    },
    {
        id: 2,
        title: "Estudantes do SENAI vencem Hackathon Estadual",
        desc: "A solução inteligente criada otimiza processos logísticos industriais utilizando algoritmos avançados e IA.",
        category: "Projetos",
        type: "carousel", // Mudado para carrossel para sincronizar com o clique do menu
        img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop&q=60",
        date: "24 Mai, 2026"
    },
    {
        id: 3,
        title: "Feira de Empregabilidade e Conexões com o Mercado",
        desc: "Conecte-se com mais de 30 grandes empresas parceiras do setor industrial nesta semana de recrutamento.",
        category: "Eventos",
        type: "carousel", // Mudado para carrossel para sincronizar com o clique do menu
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60",
        date: "22 Mai, 2026"
    },
    {
        id: 4,
        title: "Novas Vagas para Cursos Técnicos de Automação",
        desc: "Inscreva-se para as turmas do próximo semestre. Vagas limitadas com foco em braços robóticos industriais.",
        category: "Notícias",
        type: "carousel",
        img: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=500&auto=format&fit=crop&q=60",
        date: "20 Mai, 2026"
    }
];

// Estado global da aplicação
let posts = JSON.parse(localStorage.getItem('senai_posts')) || defaultPosts;
let currentCarouselIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    loadUserProfile();
    setupMenuFilters();
});

// FUNÇÃO COMPLETA DE RENDERIZAÇÃO
function renderAll(filteredPosts = posts) {
    renderCarousel(filteredPosts.filter(p => p.type === 'carousel'));
    renderGrid(filteredPosts.filter(p => p.type === 'grid' || p.type === 'carousel')); // Garante exibição no grid também
}

// RENDERIZAR CARROSSEL
function renderCarousel(carouselItems) {
    const container = document.getElementById('carouselContainer');
    if (carouselItems.length === 0) {
        container.style.display = "none";
        return;
    }
    container.style.display = "block";

    if (currentCarouselIndex >= carouselItems.length) currentCarouselIndex = 0;
    if (currentCarouselIndex < 0) currentCarouselIndex = carouselItems.length - 1;

    let html = '';
    carouselItems.forEach((item, index) => {
        html += `
            <div class="carousel-slide ${index === currentCarouselIndex ? 'active' : ''}">
                <img src="${item.img}" alt="${item.title}">
                <div class="carousel-caption">
                    <span class="tag">${item.category}</span>
                    <h2>${item.title}</h2>
                    <p>${item.desc}</p>
                </div>
            </div>
        `;
    });

    html += `
        <div class="carousel-controls">
            <button class="carousel-btn" onclick="moveCarousel(-1, event)"><i class="fa-solid fa-chevron-left"></i></button>
            <button class="carousel-btn" onclick="moveCarousel(1, event)"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
    `;
    container.innerHTML = html;
}

function moveCarousel(direction, event) {
    if(event) event.stopPropagation();
    const carouselItems = posts.filter(p => p.type === 'carousel');
    if (carouselItems.length <= 1) return;

    currentCarouselIndex += direction;
    if (currentCarouselIndex >= carouselItems.length) currentCarouselIndex = 0;
    if (currentCarouselIndex < 0) currentCarouselIndex = carouselItems.length - 1;

    renderCarousel(carouselItems);
}

// RENDERIZAR GRID DE CARDS
function renderGrid(gridItems) {
    const grid = document.getElementById('postsGrid');
    if (gridItems.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:#777; font-weight:500;">Nenhum conteúdo correspondente foi encontrado.</p>`;
        return;
    }

    grid.innerHTML = gridItems.map(item => `
        <article class="post-card">
            <img src="${item.img}" alt="${item.title}">
            <div class="card-content">
                <div>
                    <span class="tag" style="background: var(--azul-senai);">${item.category}</span>
                    <span style="font-size:0.8rem; color:#999; margin-left:10px;">${item.date}</span>
                </div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.desc}</p>
            </div>
        </article>
    `).join('');
}

// AJUDANTE DE REMOÇÃO DE ACENTOS
function normalizeText(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// BARRA DE PESQUISA INTELIGENTE
function handleSearch() {
    const rawTerm = document.getElementById('searchInput').value;
    const term = normalizeText(rawTerm);
    
    if (term.length > 0) {
        const links = document.querySelectorAll('.nav-link');
        links.forEach(l => l.classList.remove('active'));
        document.getElementById('gridTitle').innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> Resultados para: "${rawTerm}"`;
    } else {
        document.querySelector('[data-category="todos"]').classList.add('active');
        document.getElementById('gridTitle').innerHTML = `<i class="fa-solid fa-star"></i> Conteúdos em Destaque`;
    }

    const filtered = posts.filter(post => {
        return normalizeText(post.title).includes(term) || 
               normalizeText(post.desc).includes(term) || 
               normalizeText(post.category).includes(term);
    });

    renderAll(filtered);
}

// ==========================================
// AJUSTE SOLICITADO: SINCRONIZAÇÃO DO CARROSSEL COM O MENU
// ==========================================
function setupMenuFilters() {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('searchInput').value = ""; 
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const cat = link.getAttribute('data-category');
            
            if (cat === 'todos') {
                document.getElementById('gridTitle').innerHTML = `<i class="fa-solid fa-star"></i> Conteúdos em Destaque`;
                currentCarouselIndex = 0; // Reseta para o primeiro slide padrão
                renderAll(posts);
            } else {
                // 1. Atualiza o título dinâmico com o ícone de pasta igual à captura de tela
                document.getElementById('gridTitle').innerHTML = `<i class="fa-solid fa-folder-open"></i> Filtrado em: ${cat}`;
                
                // 2. Filtra os posts do grid inferior
                const gridFiltered = posts.filter(p => p.category.toLowerCase() === cat.toLowerCase());
                renderGrid(gridFiltered);

                // 3. Modifica a imagem do carrossel superior baseado no item clicado
                const carouselItems = posts.filter(p => p.type === 'carousel');
                const targetIndex = carouselItems.findIndex(p => p.category.toLowerCase() === cat.toLowerCase());
                
                if (targetIndex !== -1) {
                    currentCarouselIndex = targetIndex; // Altera o ponteiro para o slide correspondente
                }
                
                document.getElementById('carouselContainer').style.display = "block";
                renderCarousel(carouselItems);
            }
        });
    });
}

function filterByCategory(categoryName) {
    document.getElementById('searchInput').value = ""; 
    document.getElementById('gridTitle').innerHTML = `<i class="fa-solid fa-folder-open"></i> Categoria: ${categoryName}`;
    const filtered = posts.filter(p => p.category.toLowerCase() === categoryName.toLowerCase());
    renderGrid(filtered);
    
    const carouselItems = posts.filter(p => p.type === 'carousel');
    const targetIndex = carouselItems.findIndex(p => p.category.toLowerCase() === categoryName.toLowerCase());
    if (targetIndex !== -1) {
        currentCarouselIndex = targetIndex;
        renderCarousel(carouselItems);
    }
    
    document.getElementById('postsGrid').scrollIntoView({ behavior: 'smooth' });
}

// PAINEL ADMINISTRATIVO (CRIAR POSTS)
function handleCreatePost(event) {
    event.preventDefault();

    const title = document.getElementById('postTitle').value;
    const desc = document.getElementById('postDesc').value;
    const category = document.getElementById('postCategory').value;
    const type = document.getElementById('postType').value;
    const img = document.getElementById('postImg').value;

    const newPost = {
        id: Date.now(),
        title,
        desc,
        category,
        type,
        img,
        date: new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    posts.unshift(newPost);
    localStorage.setItem('senai_posts', JSON.stringify(posts));
    
    renderAll();
    closeModal('adminModal');
    document.getElementById('addPostForm').reset();
}

// LOGIN E CONSERVAÇÃO DO PERFIL DO ESTUDANTE
function handleLogin(event) {
    event.preventDefault();
    const name = document.getElementById('usernameInput').value;
    const photo = document.getElementById('photoInput').value || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=60';

    const userData = { name, photo };
    localStorage.setItem('senai_user', JSON.stringify(userData));
    
    applyUserProfile(name, photo);
    closeModal('loginModal');
}

function loadUserProfile() {
    const savedUser = JSON.parse(localStorage.getItem('senai_user'));
    if (savedUser) {
        applyUserProfile(savedUser.name, savedUser.photo);
        document.getElementById('usernameInput').value = savedUser.name;
        document.getElementById('photoInput').value = savedUser.photo;
    }
}

function applyUserProfile(name, photo) {
    document.getElementById('userName').textContent = name;
    document.getElementById('userAvatar').src = photo;
}

// UTILITÁRIOS DOS MODAIS
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

function toggleMenu() {
    const nav = document.getElementById('navMenu');
    nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
    if(nav.style.display === 'flex') {
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '70px'; nav.style.left = '0';
        nav.style.width = '100%'; nav.style.backgroundColor = 'var(--azul-senai)';
        nav.style.padding = '20px';
    }
}