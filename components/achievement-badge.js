class AchievementBadge extends HTMLElement {
    connectedCallback() {
        const type = this.getAttribute('type') || 'default';
        const title = this.getAttribute('title') || 'Achievement';
        const description = this.getAttribute('description') || 'Earned this achievement';
        
        const typeColors = {
            'gold': 'bg-gradient-to-br from-yellow-400 to-yellow-600',
            'silver': 'bg-gradient-to-br from-gray-300 to-gray-400',
            'bronze': 'bg-gradient-to-br from-amber-600 to-amber-800',
            'default': 'bg-gradient-to-br from-indigo-500 to-purple-600'
        };

        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .badge {
                    transition: all 0.3s ease;
                    transform-style: preserve-3d;
                }
                
                .badge:hover {
                    transform: translateY(-5px) rotateX(10deg);
                }
                
                .badge-inner {
                    transform: translateZ(20px);
                }
            </style>
            <div class="badge ${typeColors[type]} rounded-xl p-4 text-white shadow-lg cursor-pointer">
                <div class="badge-inner">
                    <div class="flex items-center mb-2">
                        <i data-feather="award" class="w-5 h-5 mr-2"></i>
                        <h3 class="font-bold">${title}</h3>
                    </div>
                    <p class="text-sm opacity-90">${description}</p>
                </div>
            </div>
        `;
    }
}

customElements.define('achievement-badge', AchievementBadge);