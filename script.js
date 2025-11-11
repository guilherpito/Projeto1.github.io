document.addEventListener('DOMContentLoaded', function() {
    // Sample quest data - would come from API in real app
    const quests = [
        {
            id: 1,
            title: "Visite a academia 3x esta semana",
            description: "Faça check-in na recepção 3 vezes esta semana para ganhar XP!",
            xp: 150,
            category: "check-in",
            completed: false
        },
        {
            id: 2,
            title: "Corra 5km na esteira",
            description: "Complete 5km em uma única sessão na esteira e envie foto do painel.",
            xp: 200,
            category: "cardio",
            completed: false
        },
        {
            id: 3,
            title: "Traga um amigo",
            description: "Convide um amigo para treinar com você e ganhe XP extra!",
            xp: 250,
            category: "social",
            completed: false
        },
        {
            id: 4,
            title: "Desafio de flexões",
            description: "Complete 3 séries de 15 flexões com boa forma.",
            xp: 180,
            category: "strength",
            completed: false
        },
        {
            id: 5,
            title: "Aula de grupo",
            description: "Participe de qualquer aula em grupo esta semana.",
            xp: 120,
            category: "group",
            completed: false
        },
        {
            id: 6,
            title: "Meta de hidratação",
            description: "Beba 2L de água durante seu treino por 3 dias seguidos.",
            xp: 175,
            category: "health",
            completed: false
        },
        {
            id: 7,
            title: "Desafio de agachamentos",
            description: "Complete 4 séries de 20 agachamentos com peso.",
            xp: 220,
            category: "strength",
            completed: false
        },
        {
            id: 8,
            title: "Natação contínua",
            description: "Nade por 30 minutos sem parar.",
            xp: 190,
            category: "cardio",
            completed: false
        },
        {
            id: 9,
            title: "Alongamento diário",
            description: "Alongue-se por 10 minutos todos os dias por uma semana.",
            xp: 160,
            category: "health",
            completed: false
        },
        {
            id: 10,
            title: "Desafio de prancha",
            description: "Mantenha a posição de prancha por 3 minutos.",
            xp: 140,
            category: "strength",
            completed: false
        },
        {
            id: 11,
            title: "Compartilhe seu progresso",
            description: "Poste uma foto do seu treino nas redes sociais.",
            xp: 100,
            category: "social",
            completed: false
        },
        {
            id: 12,
            title: "Treino matinal",
            description: "Acorde e treine antes das 7h por 3 dias seguidos.",
            xp: 210,
            category: "check-in",
            completed: false
        }
    ];
// User data
    let user = {
        xp: 0,
        level: 1,
        completedQuests: []
    };

    // DOM elements
    const questsContainer = document.getElementById('quests-container');
    const xpDisplay = document.getElementById('user-xp');
    const levelDisplay = document.getElementById('user-level');
    const xpBar = document.getElementById('xp-bar');
    const xpRemainingDisplay = document.getElementById('xp-remaining');

    // Render quests
    function renderQuests() {
        questsContainer.innerHTML = '';
        quests.forEach(quest => {
            const questCard = document.createElement('custom-quest-card');
            questCard.setAttribute('title', quest.title);
            questCard.setAttribute('description', quest.description);
            questCard.setAttribute('xp', quest.xp);
            questCard.setAttribute('category', quest.category);
            questCard.setAttribute('completed', quest.completed);
            questCard.setAttribute('id', quest.id);
            questsContainer.appendChild(questCard);
        });
    }

    // Calculate level based on XP
    function calculateLevel(xp) {
        return Math.floor(xp / 1000) + 1;
    }

    // Update XP bar
    function updateXPBar() {
        const currentLevelXP = user.xp % 1000;
        const percentage = (currentLevelXP / 1000) * 100;
        xpBar.style.width = `${percentage}%`;
        xpRemainingDisplay.textContent = 1000 - currentLevelXP;
    }

    // Update user stats display
    function updateUserStats() {
        xpDisplay.textContent = user.xp;
        levelDisplay.textContent = user.level;
        updateXPBar();
    }

    // Complete quest handler
    function completeQuest(questId) {
        const quest = quests.find(q => q.id === questId);
        if (quest && !quest.completed) {
            quest.completed = true;
            user.xp += quest.xp;
            user.level = calculateLevel(user.xp);
            user.completedQuests.push(questId);
            
            // In a real app, would send to server here
            updateUserStats();
            renderQuests();
            
            // Show level up animation if leveled up
            if (user.level > calculateLevel(user.xp - quest.xp)) {
                levelDisplay.classList.add('level-up');
                setTimeout(() => {
                    levelDisplay.classList.remove('level-up');
                }, 500);
            }
        }
    }

    // Event listener for quest completion
    document.addEventListener('questComplete', (e) => {
        completeQuest(parseInt(e.detail.questId));
    });

    // Initialize
    renderQuests();
    updateUserStats();
});