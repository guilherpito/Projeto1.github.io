class CustomQuestCard extends HTMLElement {
    connectedCallback() {
        const title = this.getAttribute('title') || 'Quest';
        const description = this.getAttribute('description') || 'Complete this quest to earn XP!';
        const xp = this.getAttribute('xp') || '100';
        const category = this.getAttribute('category') || 'general';
        const completed = this.getAttribute('completed') === 'true';
        const questId = this.getAttribute('id') || '0';

        const categoryColors = {
            'check-in': 'bg-blue-100 text-blue-800',
            'cardio': 'bg-green-100 text-green-800',
            'strength': 'bg-red-100 text-red-800',
            'social': 'bg-purple-100 text-purple-800',
            'group': 'bg-yellow-100 text-yellow-800',
            'health': 'bg-teal-100 text-teal-800',
            'general': 'bg-gray-100 text-gray-800'
        };

        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .quest-card {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                }
                
                .quest-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 4px;
                    height: 100%;
                    background: linear-gradient(to bottom, var(--primary), var(--secondary));
                }
                
                .quest-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
                }
                
                .complete-button {
                    transition: all 0.3s ease;
                    background: linear-gradient(90deg, var(--primary), var(--primary-dark));
                }
                
                .complete-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                }
                
                .xp-badge {
                    background: linear-gradient(90deg, var(--secondary), #f97316);
                    color: white;
                }
            </style>
            <div class="quest-card glass-card overflow-hidden ${completed ? 'quest-complete' : ''}">
<div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="text-lg font-bold text-gray-900">${title}</h3>
                        <span class="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">${xp} XP</span>
                    </div>
                    
                    <p class="text-gray-600 mb-4">${description}</p>
                    
                    <div class="flex justify-between items-center">
                        <span class="text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryColors[category]}">
                            ${category.replace('-', ' ')}
                        </span>
                        
                        ${completed ? `
                            <span class="flex items-center text-green-600 text-sm font-medium">
                                <i data-feather="check-circle" class="w-4 h-4 mr-1"></i>
                                Completa!
                            </span>
                        ` : `
                            <button class="complete-button bg-indigo-500 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center space-x-1">
                                <i data-feather="flag" class="w-4 h-4"></i>
                                <span>Completar</span>
                            </button>
                        `}
                    </div>
                </div>
            </div>
        `;

        if (!completed) {
            const button = this.shadowRoot.querySelector('button');
            button.addEventListener('click', () => {
                this.dispatchEvent(new CustomEvent('questComplete', {
                    detail: { questId },
                    bubbles: true,
                    composed: true
                }));
            });
        }
    }
}

customElements.define('custom-quest-card', CustomQuestCard);