class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: rgba(15, 23, 42, 0.8);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                .nav-link {
                    position: relative;
                    transition: all 0.3s ease;
                }
                
                .nav-link:hover {
                    color: var(--secondary);
                }
                
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: var(--secondary);
                    transition: width 0.3s ease;
                }
                
                .nav-link:hover::after {
                    width: 100%;
                }
                
                .profile-btn {
                    transition: all 0.3s ease;
                    background: linear-gradient(90deg, var(--primary), var(--primary-dark));
                }
                
                .profile-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                }
                
                @media (max-width: 768px) {
                    .nav-menu {
                        display: none;
                    }
                    
                    .mobile-menu-button {
                        display: block;
                    }
                }
            </style>
            <nav class="text-white px-6 py-4">
<div class="container mx-auto flex justify-between items-center">
                    <div class="flex items-center space-x-2">
                        <i data-feather="award" class="w-6 h-6"></i>
                        <a href="index.html" class="text-xl font-bold">FitQuest</a>
</div>
                    
                    <div class="hidden md:flex space-x-6 nav-menu">
                        <a href="index.html" class="nav-link px-3 py-2 rounded-md text-sm font-medium">Minhas Quests</a>
                        <a href="index.html#progress" class="nav-link px-3 py-2 rounded-md text-sm font-medium">Progresso</a>
                        <a href="index.html#achievements" class="nav-link px-3 py-2 rounded-md text-sm font-medium">Ranking</a>
                        <a href="login.html" class="bg-white text-indigo-600 px-4 py-2 rounded-md text-sm font-medium flex items-center space-x-1">
<i data-feather="user" class="w-4 h-4"></i>
                            <span>Perfil</span>
                        </a>
                    </div>
                    
                    <button class="md:hidden mobile-menu-button p-2 focus:outline-none">
                        <i data-feather="menu" class="w-6 h-6"></i>
                    </button>
                </div>
            </nav>
        `;
    }
}

customElements.define('custom-navbar', CustomNavbar);