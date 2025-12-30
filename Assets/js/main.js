console.log("JS CARREGOU - THE DAILY GRIND");

document.addEventListener("DOMContentLoaded", () => {
    
    // ===========================================
    // 1. MENU MOBILE (Lógica Original Mantida e Aprimorada)
    // ===========================================
    const btnMenu = document.querySelector(".menu-btn");
    const nav = document.querySelector(".nav");

    if (btnMenu && nav) {
        // Função principal de toggle
        const toggleNav = (forceClose = false) => {
            const isOpened = nav.classList.contains("active");

            if (forceClose && !isOpened) return; // Se for para fechar e já estiver fechado, sai.

            const opened = nav.classList.toggle("active", !forceClose && !isOpened);

            btnMenu.setAttribute("aria-expanded", opened ? "true" : "false");
            btnMenu.innerHTML = opened ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-bars"></i>';
        };

        // Clique no botão
        btnMenu.addEventListener("click", (e) => {
            toggleNav();
            e.stopPropagation();
        });

        // Fechar menu ao clicar fora
        document.addEventListener("click", (e) => {
            if (!nav.contains(e.target) && e.target !== btnMenu && nav.classList.contains("active")) {
                toggleNav(true);
            }
        });

        // Fechar com ESC
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && nav.classList.contains("active")) {
                toggleNav(true);
            }
        });

        // Fechar ao clicar em um link (para navegação suave)
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('active')) {
                    toggleNav(true); 
                }
            });
        });
    }

    // ===========================================
    // 2. CARROSSEL DE PRODUTOS
    // ===========================================
    const track = document.querySelector('.carrossel-track');
    
    // Verifica se o carrossel existe na página
    if (track) {
        const cards = document.querySelectorAll('.produto-card');
        const prevBtn = document.querySelector('.carrossel-prev');
        const nextBtn = document.querySelector('.carrossel-next');
        const dots = document.querySelectorAll('.dot');
        
        if (cards.length > 0) {
            let currentIndex = 0;
            // Define a largura do card, incluindo o gap de 20px (do CSS)
            // Nota: Isso é uma aproximação e pode precisar de ajuste fino em cenários complexos de CSS Grid/Flex.
            const getCardWidth = () => cards[0].offsetWidth + 20; 
            
            function updateCarrossel() {
                // Para responsividade, recalcula a largura do card a cada atualização
                const cardWidth = getCardWidth();

                if (track) {
                    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
                    
                    // Atualiza dots
                    dots.forEach((dot, index) => {
                        dot.classList.toggle('active', index === currentIndex);
                    });
                }
            }
            
            if (nextBtn) {
                nextBtn.addEventListener('click', function() {
                    // Lógica para avançar: se não for o último card (pode ter que ajustar a condição em telas pequenas)
                    if (currentIndex < cards.length - 1) { 
                        currentIndex++;
                        updateCarrossel();
                    }
                });
            }
            
            if (prevBtn) {
                prevBtn.addEventListener('click', function() {
                    if (currentIndex > 0) {
                        currentIndex--;
                        updateCarrossel();
                    }
                });
            }
            
            // Clique nos dots
            dots.forEach((dot, index) => {
                dot.addEventListener('click', function() {
                    currentIndex = index;
                    updateCarrossel();
                });
            });

            // Resposta à mudança de tamanho da tela (Responsividade)
            window.addEventListener('resize', updateCarrossel);
            
            // Inicializa o carrossel
            updateCarrossel();
        }
    }

    // ===========================================
    // 3. SCROLL HEADER EFEITO
    // ===========================================
    const header = document.querySelector('.header');
    
    // Função unificada de scroll
    function handleScroll() {
        if (header) {
            if (window.scrollY > 100) { // O seu valor de 100 é um bom gatilho
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    if (header) {
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Verifica no carregamento inicial
    }

    // ===========================================
    // 4. ANIMAÇÕES AO SCROLL (Intersection Observer)
    // ===========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Opcional: Desobserva após a primeira animação
            }
        });
    }, observerOptions);

    // Observa elementos para animação
    document.querySelectorAll('.card, .sala-card, .evento-card, .produto-card, .vantagem, .plano, .newsletter-pre-lancamento').forEach(el => {
        // Adicionando a seção newsletter para animar também
        if (!el.classList.contains('fade-in')) { // Garante que a classe não está lá
            observer.observe(el);
        }
    });

    // ===========================================
    // 5. BOTÃO LOGIN - FEEDBACK VISUAL
    // ===========================================
    const loginBtn = document.querySelector('.btn-login-grande');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            // Verifica se o link é para #, se for, previne o comportamento padrão (pode mudar se o link for real)
            if (this.getAttribute('href') === '#') {
                 e.preventDefault(); 
            }
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> REDIRECIONANDO...';
            this.style.opacity = '0.8';
        });
    }
    
    // ===========================================
    // 6. SIMULAÇÃO DE PROGRESSO DA NEWSLETTER
    // ===========================================
    function updateProgress(percentage) {
        const fillElement = document.querySelector('.barra-progresso-fill-novo');
        const percentElement = document.querySelector('.progresso-percentagem');
        
        if (fillElement && percentElement) {
            fillElement.style.width = percentage + '%';
            percentElement.textContent = percentage + '% CONCLUÍDO';
        }
    }

    // Define o valor do progresso (85% como no seu HTML/CSS)
    updateProgress(85); 
    
    console.log("Todas as funcionalidades JS foram inicializadas!");

});
