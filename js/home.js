document.addEventListener('DOMContentLoaded', function() {
    const showMenu = (toggleId, navbarId, bodyId) => {
        const toggle = document.getElementById(toggleId),
              navbar = document.getElementById(navbarId),
              bodyEl = document.body;

        if (toggle && navbar && bodyEl) {
            toggle.addEventListener('click', () => {
                navbar.classList.toggle('expander');
                bodyEl.classList.toggle('body-pd');
                if (window.innerWidth <= 768 && navbar.classList.contains('expander')) {
                    bodyEl.classList.add('navbar-expanded-mobile');
                } else {
                    bodyEl.classList.remove('navbar-expanded-mobile');
                }
            });
        }
    };
    showMenu('nav-toggle', 'navbar', 'body');

    const setActiveLink = () => {
        const currentPage = window.location.pathname.split('/').pop();

        const navLinks = document.querySelectorAll('.nav__link, .collapse__sublink');

        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');

            if (linkPage === currentPage) {
                link.classList.add('active');
                const parentCollapse = link.closest('.collapse');
                if (parentCollapse) {
                    parentCollapse.classList.add('active');

                    const menu = parentCollapse.querySelector('.collapse__menu');
                    const chevron = parentCollapse.querySelector('.collapse__link');
                    if (menu) menu.classList.add('showCollapse');
                    if (chevron) chevron.classList.add('rotate');
                }
            }
        });
    };

    setActiveLink();

    const linkCollapse = document.querySelectorAll('.nav__link.collapse');
    linkCollapse.forEach(link => {
        const chevron = link.querySelector('.collapse__link');
        const menu = link.querySelector('.collapse__menu');
        if (chevron && menu) {
            link.addEventListener('click', function(e) {
                if (!menu.contains(e.target) && e.target !== chevron && !chevron.contains(e.target)) {
                }
                if (e.target === link || link.querySelector('.nav__name').contains(e.target) || link.querySelector('.nav__icon').contains(e.target) || e.target === chevron || chevron.contains(e.target)) {
                    menu.classList.toggle('showCollapse');
                    chevron.classList.toggle('rotate');
                }
            });
        }
    });

    const setupModal = () => {
        const searchTrigger = document.getElementById('searchTrigger');
        const searchModal = document.getElementById('searchModal');
        const modalOverlay = document.getElementById('modalOverlay');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const tabs = document.querySelectorAll('.modal .tab');
        const tabContents = document.querySelectorAll('.modal .tab-content');
        const indicator = document.getElementById('indicator');
        const bodyElement = document.body;

        if (!searchTrigger || !searchModal || !modalOverlay || !closeModalBtn || !indicator) {
            return;
        }

        const positionIndicator = (element) => {
            if (element && indicator) {
                indicator.style.width = `${element.offsetWidth}px`;
                indicator.style.left = `${element.offsetLeft}px`;
            } else if (indicator) {
                indicator.style.width = `0px`;
            }
        };

        const closeSearchModal = () => {
            searchModal.classList.remove('active');
            modalOverlay.classList.remove('active');
            bodyElement.classList.remove('modal-active-body-overflow-hidden');
        };

        const openSearchModal = () => {
            searchModal.classList.add('active');
            modalOverlay.classList.add('active');
            const activeTab = document.querySelector('.modal .tab.active');
            positionIndicator(activeTab);
            bodyElement.classList.add('modal-active-body-overflow-hidden');
        };

        searchTrigger.addEventListener('click', openSearchModal);
        searchTrigger.addEventListener('focus', openSearchModal);
        closeModalBtn.addEventListener('click', closeSearchModal);
        modalOverlay.addEventListener('click', closeSearchModal);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchModal.classList.contains('active')) {
                closeSearchModal();
            }
        });

        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                this.classList.add('active');
                const targetContentId = this.getAttribute('data-tab');
                const targetContent = document.getElementById(targetContentId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
                positionIndicator(this);
            });
        });
        const initialActiveTab = document.querySelector('.modal .tab.active');
        positionIndicator(initialActiveTab);
    };

    const setupAgendamentos = () => {
        const btnEditar = document.getElementById('btnEditar');
        const btnSalvar = document.getElementById('btnSalvar');
        const containerAgendamentos = document.getElementById('agendamentos');

        if (!btnEditar || !btnSalvar || !containerAgendamentos) {
            return;
        }

        let editMode = false;

        const entrarModoEdicao = () => {
            editMode = true;
            btnSalvar.style.display = 'block';
            btnEditar.style.display = 'none';
            const cards = containerAgendamentos.querySelectorAll('.card-agendamento');

            cards.forEach(card => {
                card.classList.remove('selecionado');
                const dataDiv = card.querySelector('.data-card');
                const textoDiv = card.querySelector('.texto-agenda');

                if (dataDiv && !card.querySelector('.data-input')) {
                    const dataInput = document.createElement('input');
                    dataInput.className = 'data-input';
                    dataInput.type = 'text';
                    dataInput.value = dataDiv.innerText.replace("\n", " ");
                    card.replaceChild(dataInput, dataDiv);
                }
                if (textoDiv && !card.querySelector('.texto-input')) {
                    const textoInput = document.createElement('textarea');
                    textoInput.className = 'texto-input';
                    textoInput.value = textoDiv.innerText;
                    card.replaceChild(textoInput, textoDiv);
                    textoInput.style.height = 'auto';
                    textoInput.style.height = (textoInput.scrollHeight) + 'px';
                    textoInput.addEventListener('input', () => {
                        textoInput.style.height = 'auto';
                        textoInput.style.height = (textoInput.scrollHeight) + 'px';
                    });
                }
            });
        };
        const salvarEdicoes = () => {
            editMode = false;
            const cards = containerAgendamentos.querySelectorAll('.card-agendamento');
            cards.forEach(card => {
                const dataInput = card.querySelector('.data-input');
                const textoInput = card.querySelector('.texto-input');
                if (dataInput) {
                    const dataDiv = document.createElement('div');
                    dataDiv.className = 'data-card';
                    dataDiv.innerHTML = dataInput.value.replace(/(\d+)\s*([a-zA-ZÀ-ú]+)/, '$1<br>$2');
                    card.replaceChild(dataDiv, dataInput);
                }
                if (textoInput) {
                    const textoDiv = document.createElement('div');
                    textoDiv.className = 'texto-agenda';
                    textoDiv.innerText = textoInput.value;
                    card.replaceChild(textoDiv, textoInput);
                }
            });
            btnSalvar.style.display = 'none';
            btnEditar.style.display = 'inline-block';
        };
        const setupCardsSelecao = () => {
            containerAgendamentos.addEventListener('click', function(event) {
                const card = event.target.closest('.card-agendamento');
                if (card && !editMode) {
                    card.classList.toggle('selecionado');
                }
            });
        };
        btnEditar.addEventListener('click', entrarModoEdicao);
        btnSalvar.addEventListener('click', salvarEdicoes);
        setupCardsSelecao();
    };

    function updateDateTime() {
        const now = new Date();
        const timeEl = document.getElementById('current-time');
        const dateEl = document.getElementById('current-date');

        if (timeEl) {
            timeEl.textContent = now.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });
        }
        if (dateEl) {
            const day = now.toLocaleDateString('pt-BR', {
                day: '2-digit'
            });
            const month = now.toLocaleDateString('pt-BR', {
                month: 'short'
            }).replace('.', '');
            const weekday = now.toLocaleDateString('pt-BR', {
                weekday: 'short'
            }).replace('.', '');
            dateEl.textContent = `${weekday}, ${day} de ${month}`;
        }
    }
    updateDateTime();
    setInterval(updateDateTime, 60000);

    setupModal();
    setupAgendamentos();
});