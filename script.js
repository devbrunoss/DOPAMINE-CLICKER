// Elementos do DOM
const clickButton = document.querySelector('.click-button');
const scoreElement = document.querySelector('.score');
const xpProgress = document.querySelector('.xp-progress');
const messagesContainer = document.querySelector('.messages-container');
const effectsContainer = document.querySelector('.effects-container');
const coinSound = document.getElementById('coin-sound');

// Variáveis do jogo
let score = 0;
let xp = 0;
let comboCount = 0;
let lastClickTime = 0;
const comboThreshold = 300; // 300ms entre cliques para contar como combo

// Mensagens possíveis
const messages = [
    { text: "BOM!", emoji: "👍" },
    { text: "LEGAL!", emoji: "😊" },
    { text: "COMBO!", emoji: "🔥" },
    { text: "INSANO!", emoji: "🤯" },
    { text: "LEVEL UP!", emoji: "🚀" },
    { text: "INCÍVEL!", emoji: "🎉" },
    { text: "UAU!", emoji: "😲" },
    { text: "PERFEITO!", emoji: "👌" }
];

// Emojis para partículas
const emojis = ["💰", "🎯", "✨", "💎", "🌟", "💫", "🔥", "🚀", "🎊", "🏆"];

// Inicialização
function init() {
    // Configurar evento de clique
    clickButton.addEventListener('click', handleClick);
    
    // Atualizar a exibição inicial
    updateScore();
}

// Manipulador de clique
function handleClick() {
    const currentTime = Date.now();
    const timeSinceLastClick = currentTime - lastClickTime;
    
    // Aumentar pontuação
    score++;
    xp += 1;
    
    // Verificar combo (cliques rápidos)
    if (timeSinceLastClick < comboThreshold) {
        comboCount++;
        if (comboCount >= 3) {
            // Bônus por combo
            const comboBonus = Math.floor(comboCount / 3);
            score += comboBonus;
            xp += comboBonus;
            showMessage(`COMBO x${comboCount}!`, "🔥");
        }
    } else {
        comboCount = 1;
    }
    
    lastClickTime = currentTime;
    
    // Tocar som de moeda
    playCoinSound();
    
    // Criar efeitos visuais
    createParticles();
    showRandomMessage();
    
    // Verificar marcos (10, 25, 50 pontos)
    checkMilestones();
    
    // Atualizar a exibição
    updateScore();
    updateXP();
    
    // Efeito de clique no botão
    animateButton();
}

// Atualizar a exibição da pontuação
function updateScore() {
    scoreElement.textContent = score;
}

// Atualizar a barra de XP
function updateXP() {
    const xpPercentage = (xp % 100);
    xpProgress.style.width = `${xpPercentage}%`;
    
    // Se a barra de XP estiver cheia
    if (xpPercentage === 0 && xp > 0) {
        showMessage("LEVEL UP!", "🚀");
        createSpecialEffect();
    }
}

// Tocar som de moeda
function playCoinSound() {
    // Reiniciar o áudio se já estiver tocando
    coinSound.currentTime = 0;
    coinSound.play().catch(e => console.log("Autoplay bloqueado:", e));
}

// Mostrar mensagem aleatória
function showRandomMessage() {
    const randomIndex = Math.floor(Math.random() * messages.length);
    const message = messages[randomIndex];
    showMessage(message.text, message.emoji);
}

// Mostrar mensagem animada
function showMessage(text, emoji) {
    const messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.textContent = `${text} ${emoji}`;
    
    // Posição aleatória próxima ao centro
    const offsetX = (Math.random() * 100 - 50);
    messageElement.style.left = `calc(50% + ${offsetX}px)`;
    
    messagesContainer.appendChild(messageElement);
    
    // Remover após a animação
    setTimeout(() => {
        messageElement.remove();
    }, 1500);
}

// Criar partículas de confete
function createParticles() {
    const particleCount = 10 + Math.floor(Math.random() * 10);
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Emoji aleatório
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        particle.textContent = randomEmoji;
        
        // Posição aleatória ao redor do botão
        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        particle.style.left = `calc(50% + ${x}px)`;
        particle.style.top = `calc(50% + ${y}px)`;
        
        // Duração e atraso aleatórios para a animação
        const duration = 1 + Math.random() * 2;
        const delay = Math.random() * 0.5;
        
        particle.style.animation = `confettiFall ${duration}s linear ${delay}s forwards`;
        
        effectsContainer.appendChild(particle);
        
        // Remover após a animação
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }
}

// Verificar marcos (10, 25, 50 pontos)
function checkMilestones() {
    if (score === 10 || score === 25 || score === 50 || score % 100 === 0) {
        showMessage(`MARCO: ${score} PONTOS!`, "🎁");
        createSpecialEffect();
        
        // Efeito extra para marcos maiores
        if (score === 50 || score % 100 === 0) {
            setTimeout(() => {
                showMessage("INCRÍVEL!", "🤩");
                createSpecialEffect();
            }, 500);
        }
    }
}

// Criar efeito especial
function createSpecialEffect() {
    const effect = document.createElement('div');
    effect.className = 'special-effect';
    effect.style.animation = 'expand 0.5s forwards';
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 500);
}

// Animar botão
function animateButton() {
    clickButton.classList.add('clicked');
    setTimeout(() => {
        clickButton.classList.remove('clicked');
    }, 100);
}

// =============================================
// NOVAS FUNCIONALIDADES - MANTENDO CÓDIGO EXISTENTE
// =============================================

// 1. Contador de CPS (Cliques por Segundo)
let clickTimes = [];
let cps = 0;

function updateCPS() {
    // Remove cliques com mais de 1 segundo
    const now = Date.now();
    clickTimes = clickTimes.filter(time => now - time < 1000);
    
    // Atualiza o CPS
    cps = clickTimes.length;
    document.querySelector('.cps-value').textContent = cps;
    
    // Agenda próxima atualização
    setTimeout(updateCPS, 200);
}

// Modificar a função handleClick para registrar cliques e salvar progresso
const originalHandleClick = handleClick;
handleClick = function() {
    originalHandleClick.apply(this, arguments);
    clickTimes.push(Date.now());       // Para cálculo de CPS
    saveAllProgress();                 // Para salvar automaticamente
};


// Iniciar o contador CPS
updateCPS();

// 2. Sistema de conquistas simples
const achievements = {
    '100-clicks': { unlocked: false, title: '100 Cliques', icon: '🏆' },
    '500-clicks': { unlocked: false, title: '500 Cliques', icon: '🥇' },
    '1000-clicks': { unlocked: false, title: '1000 Cliques', icon: '🥇🥇' }
};

function checkAchievements() {
    for (const [key, achievement] of Object.entries(achievements)) {
        if (!achievement.unlocked) {
            if ((key === '100-clicks' && score >= 100) ||
                (key === '500-clicks' && score >= 500) ||
                (key === '1000-clicks' && score >= 1000)) {
                
                achievement.unlocked = true;
                showMessage(`CONQUISTA: ${achievement.title}`, achievement.icon);
                updateAchievementsDisplay();
                
                // Tocar som especial (comentado para referência)
                // const sound = document.getElementById('levelup-sound');
                // sound.currentTime = 0;
                // sound.play().catch(e => console.log("Autoplay bloqueado:", e));
            }
        }
    }
}

function updateAchievementsDisplay() {
    for (const [key, achievement] of Object.entries(achievements)) {
        const element = document.querySelector(`[data-achievement="${key}"]`);
        if (element) {
            if (achievement.unlocked) {
                element.classList.add('unlocked');
                element.querySelector('.achievement-status').textContent = 'Conquistado ✅';
            }
        }
    }
}

// 3. Sons variados por milestone
function checkMilestoneSounds() {
    if (score === 100) {
        // Tocar som de explosão (comentado para referência)
        // const sound = document.getElementById('explosion-sound');
        // sound.currentTime = 0;
        // sound.play().catch(e => console.log("Autoplay bloqueado:", e));
    } else if (score === 500) {
        // Tocar som de level up
        // const sound = document.getElementById('levelup-sound');
        // sound.currentTime = 0;
        // sound.play().catch(e => console.log("Autoplay bloqueado:", e));
    } else if (score === 1000) {
        // Tocar som de fanfarra
        // const sound = document.getElementById('fanfare-sound');
        // sound.currentTime = 0;
        // sound.play().catch(e => console.log("Autoplay bloqueado:", e));
    }
}

// 4. Modo FRENESI
let frenzyActive = false;
let frenzyTimeLeft = 0;
let frenzyCooldown = 0;
let frenzyMultiplier = 1;

function updateFrenzyButton() {
    const button = document.querySelector('.frenzy-button');
    const timer = document.querySelector('.frenzy-timer');
    const cooldown = document.querySelector('.frenzy-cooldown');
    
    if (score >= 50 && !frenzyActive && frenzyCooldown <= 0) {
        button.disabled = false;
    } else {
        button.disabled = true;
    }
    
    if (frenzyActive) {
        timer.textContent = `FRENESI: ${frenzyTimeLeft.toFixed(1)}s`;
        cooldown.textContent = '';
        document.querySelector('.click-button').classList.add('frenzy-active');
    } else if (frenzyCooldown > 0) {
        timer.textContent = '';
        cooldown.textContent = `Recarregando: ${frenzyCooldown.toFixed(1)}s`;
        document.querySelector('.click-button').classList.remove('frenzy-active');
    } else {
        timer.textContent = '';
        cooldown.textContent = '';
        document.querySelector('.click-button').classList.remove('frenzy-active');
    }
}

function activateFrenzy() {
    if (frenzyActive || frenzyCooldown > 0) return;
    
    frenzyActive = true;
    frenzyTimeLeft = 10;
    frenzyMultiplier = 2;
    
    // Efeito visual
    showMessage('MODO FRENESI ATIVADO!', '🔥');
    createSpecialEffect();
    
    // Atualizar botão
    updateFrenzyButton();
    
    // Iniciar contagem regressiva
    const frenzyInterval = setInterval(() => {
        frenzyTimeLeft -= 0.1;
        
        if (frenzyTimeLeft <= 0) {
            clearInterval(frenzyInterval);
            frenzyActive = false;
            frenzyCooldown = 30;
            frenzyMultiplier = 1;
            
            showMessage('FRENESI TERMINOU', '😴');
            
            // Iniciar cooldown
            const cooldownInterval = setInterval(() => {
                frenzyCooldown -= 0.1;
                
                if (frenzyCooldown <= 0) {
                    clearInterval(cooldownInterval);
                }
                
                updateFrenzyButton();
            }, 100);
        }
        
        updateFrenzyButton();
    }, 100);
}

// Adicionar evento ao botão Frenesi
document.querySelector('.frenzy-button').addEventListener('click', activateFrenzy);

// Modificar a função handleClick para considerar o multiplicador Frenesi
handleClick = function() {
    // Código original
    const currentTime = Date.now();
    const timeSinceLastClick = currentTime - lastClickTime;
    
    // Aumentar pontuação com multiplicador
    score += 1 * frenzyMultiplier;
    xp += 1 * frenzyMultiplier;
    
    // Restante do código original...
    clickTimes.push(Date.now());
    
    // Verificar combos, mostrar mensagens, etc...
    if (timeSinceLastClick < comboThreshold) {
        comboCount++;
        if (comboCount >= 3) {
            const comboBonus = Math.floor(comboCount / 3) * frenzyMultiplier;
            score += comboBonus;
            xp += comboBonus;
            showMessage(`COMBO x${comboCount}!`, "🔥");
        }
    } else {
        comboCount = 1;
    }
    
    lastClickTime = currentTime;
    
    playCoinSound();
    createParticles();
    showRandomMessage();
    checkMilestones();
    checkAchievements();
    checkMilestoneSounds();
    updateScore();
    updateXP();
    animateButton();
    updateFrenzyButton();
};

// =============================================
// MELHORIAS FINAIS - MANTENDO CÓDIGO EXISTENTE
// =============================================

// 1. Função para salvar todo o progresso
function saveAllProgress() {
    const progress = {
        score: score,
        xp: xp,
        shopItems: shopItems,
        achievements: achievements,
        vip: localStorage.getItem('dopamineClickerVIP') === 'true'
    };
    
    localStorage.setItem('dopamineClickerProgress', JSON.stringify(progress));
}

// 2. Função para carregar todo o progresso
function loadAllProgress() {
    const savedProgress = localStorage.getItem('dopamineClickerProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        
        // Carregar dados básicos
        score = progress.score || 0;
        xp = progress.xp || 0;
        
        // Carregar loja
        if (progress.shopItems) {
            for (const key in progress.shopItems) {
                if (shopItems[key]) {
                    shopItems[key] = progress.shopItems[key];
                }
            }
            updateShopDisplay();
            
            // Aplicar skin ativa
            const activeSkin = Object.keys(shopItems).find(key => shopItems[key].active);
            if (activeSkin) {
                applySkin(activeSkin);
            }
        }
        
        // Carregar conquistas
        if (progress.achievements) {
            for (const key in progress.achievements) {
                if (achievements[key]) {
                    achievements[key].unlocked = progress.achievements[key].unlocked || false;
                }
            }
            updateAchievementsDisplay();
        }
        
        // Carregar VIP
        if (progress.vip) {
            activateVIP(true);
        }
        
        // Atualizar exibições
        updateScore();
        updateXP();
        updateFrenzyButton();
    }
}

// 3. Função para resetar todo o progresso
function resetAllProgress() {
    if (confirm('Tem certeza que deseja resetar TODO o seu progresso?\nIsso não pode ser desfeito!')) {
        // Resetar variáveis
        score = 0;
        xp = 0;
        
        // Resetar loja
        for (const key in shopItems) {
            shopItems[key] = {
                price: shopItems[key].price,
                bought: false,
                active: false,
                name: shopItems[key].name
            };
        }
        
        // Resetar conquistas
        for (const key in achievements) {
            achievements[key].unlocked = false;
        }
        
        // Resetar VIP
        localStorage.removeItem('dopamineClickerVIP');
        document.querySelector('.vip-status').textContent = '';
        document.querySelector('.vip-effect')?.remove();
        
        // Resetar localStorage
        localStorage.removeItem('dopamineClickerProgress');
        localStorage.removeItem('dopamineClickerShop');
        localStorage.removeItem('dopamineClickerAchievements');
        
        // Aplicar reset visual
        updateScore();
        updateXP();
        updateShopDisplay();
        updateAchievementsDisplay();
        updateFrenzyButton();
        applySkin('default'); // Voltar para skin padrão
        
        showMessage('PROGRESSO RESETADO!', '🔄');
    }
}

// Modificar funções de compra para salvar
const originalBuyItem = buyItem;
buyItem = function(itemKey) {
    originalBuyItem.apply(this, arguments);
    saveAllProgress();
};

// Modificar função VIP para salvar
const originalActivateVIP = activateVIP;
activateVIP = function(silent = false) {
    originalActivateVIP.apply(this, arguments);
    saveAllProgress();
};

// 5. Adicionar evento ao botão de reset
document.querySelector('.reset-button').addEventListener('click', resetAllProgress);

// 6. Carregar progresso ao iniciar
window.addEventListener('load', function() {
    loadAllProgress();
    
    // Verificar conquistas no caso de já ter pontos suficientes
    checkAchievements();
    
    // Forçar exibição correta do botão Frenesi
    updateFrenzyButton();
});

// 7. Salvar progresso também quando a página for fechada
window.addEventListener('beforeunload', function() {
    saveAllProgress();
});

// 5. Loja fake com upgrades visuais
const shopItems = {
    gold: { price: 500, bought: false, active: false, name: 'Skin Dourada' },
    rainbow: { price: 1000, bought: false, active: false, name: 'Skin Arco-íris' }
};

function loadShopProgress() {
    const savedShop = localStorage.getItem('dopamineClickerShop');
    if (savedShop) {
        const parsed = JSON.parse(savedShop);
        for (const key in parsed) {
            if (shopItems[key]) {
                shopItems[key] = parsed[key];
            }
        }
    }
    updateShopDisplay();
}

function saveShopProgress() {
    localStorage.setItem('dopamineClickerShop', JSON.stringify(shopItems));
}

function updateShopDisplay() {
    for (const [key, item] of Object.entries(shopItems)) {
        const element = document.querySelector(`[data-item="${key}"]`);
        if (element) {
            const buyButton = element.querySelector('.item-buy');
            const statusElement = element.querySelector('.item-status');
            
            if (item.bought) {
                buyButton.textContent = item.active ? 'Ativo' : 'Ativar';
                buyButton.disabled = item.active;
                statusElement.textContent = item.active ? 'Ativo' : 'Comprado';
            } else {
                buyButton.textContent = 'Comprar';
                buyButton.disabled = score < item.price;
                statusElement.textContent = 'Não comprado';
            }
        }
    }
}

function buyItem(itemKey) {
    const item = shopItems[itemKey];
    if (!item.bought && score >= item.price) {
        score -= item.price;
        item.bought = true;
        item.active = true;
        
        // Desativar outras skins
        for (const key in shopItems) {
            if (key !== itemKey) {
                shopItems[key].active = false;
            }
        }
        
        updateScore();
        updateShopDisplay();
        saveShopProgress();
        applySkin(itemKey);
        showMessage(`${item.name} ATIVADA!`, '🎨');
    } else if (item.bought && !item.active) {
        item.active = true;
        
        // Desativar outras skins
        for (const key in shopItems) {
            if (key !== itemKey) {
                shopItems[key].active = false;
            }
        }
        
        updateShopDisplay();
        saveShopProgress();
        applySkin(itemKey);
    }
}

function applySkin(skin) {
    const button = document.querySelector('.click-button');
    button.className = 'click-button'; // Reset classes
    
    if (skin === 'gold') {
        button.classList.add('gold-skin');
    } else if (skin === 'rainbow') {
        button.classList.add('rainbow-skin');
    }
    
    // Aplicar skin salva ao carregar
    const activeSkin = Object.keys(shopItems).find(key => shopItems[key].active);
    if (activeSkin) {
        applySkin(activeSkin);
    }
}

// Adicionar eventos aos botões da loja
document.querySelectorAll('.item-buy').forEach(button => {
    button.addEventListener('click', function() {
        const itemKey = this.closest('.shop-item').dataset.item;
        buyItem(itemKey);
    });
});

// 6. Sistema avançado de conquistas
function setupAchievements() {
    const savedAchievements = localStorage.getItem('dopamineClickerAchievements');
    if (savedAchievements) {
        const parsed = JSON.parse(savedAchievements);
        for (const key in parsed) {
            if (achievements[key]) {
                achievements[key].unlocked = parsed[key];
            }
        }
    }
    updateAchievementsDisplay();
}

function saveAchievements() {
    const toSave = {};
    for (const key in achievements) {
        toSave[key] = achievements[key].unlocked;
    }
    localStorage.setItem('dopamineClickerAchievements', JSON.stringify(toSave));
}

// Modificar checkAchievements para salvar no localStorage
const originalCheckAchievements = checkAchievements;
checkAchievements = function() {
    originalCheckAchievements.apply(this, arguments);
    saveAchievements();
};

// 7. Sistema VIP
function checkVIP() {
    const savedVIP = localStorage.getItem('dopamineClickerVIP');
    if (savedVIP === 'true') {
        activateVIP(true);
    }
}

function activateVIP(silent = false) {
    // Liberar todas as skins
    for (const key in shopItems) {
        shopItems[key].bought = true;
        shopItems[key].active = key === 'rainbow'; // Ativar a melhor skin
    }
    
    // Aplicar skin
    applySkin('rainbow');
    
    // Mostrar efeito VIP
    if (!silent) {
        showMessage('VIP ATIVADO!', '🌟');
        // Tocar som VIP (comentado para referência)
        // const sound = document.getElementById('vip-sound');
        // sound.currentTime = 0;
        // sound.play().catch(e => console.log("Autoplay bloqueado:", e));
        
        // Adicionar efeito visual permanente
        const vipEffect = document.createElement('div');
        vipEffect.className = 'vip-effect';
        document.body.appendChild(vipEffect);
    }
    
    // Salvar status VIP
    localStorage.setItem('dopamineClickerVIP', 'true');
    
    // Atualizar UI
    updateShopDisplay();
    document.querySelector('.vip-status').textContent = 'VIP ATIVADO!';
}

// Adicionar evento ao botão VIP
document.querySelector('.vip-button').addEventListener('click', function() {
    const code = document.querySelector('.vip-code').value;
    if (code === 'VIP2025') {
        activateVIP();
    } else {
        document.querySelector('.vip-status').textContent = 'Código inválido!';
    }
});

// Botões para mostrar/ocultar loja e conquistas
const toggleButtonsHTML = `
<div class="toggle-buttons">
    <button class="toggle-button" data-target="shop">Loja</button>
    <button class="toggle-button" data-target="achievements">Conquistas</button>
    <button class="toggle-button" data-target="vip">VIP</button>
</div>
`;
document.querySelector('.container').insertAdjacentHTML('beforeend', toggleButtonsHTML);

document.querySelectorAll('.toggle-button').forEach(button => {
    button.addEventListener('click', function() {
        const target = this.dataset.target;
        
        // Esconder todos os containers
        document.querySelector('.shop-container').style.display = 'none';
        document.querySelector('.achievements-container').style.display = 'none';
        document.querySelector('.vip-container').style.display = 'none';
        
        // Remover classe active de todos os botões
        document.querySelectorAll('.toggle-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Mostrar o target selecionado
        if (target === 'shop') {
            document.querySelector('.shop-container').style.display = 'block';
            this.classList.add('active');
        } else if (target === 'achievements') {
            document.querySelector('.achievements-container').style.display = 'block';
            this.classList.add('active');
        } else if (target === 'vip') {
            document.querySelector('.vip-container').style.display = 'block';
            this.classList.add('active');
        }
    });
});

// Inicialização das novas funcionalidades
loadShopProgress();
setupAchievements();
checkVIP();

// Modificar a função checkMilestones para incluir verificação de conquistas
const originalCheckMilestones = checkMilestones;
checkMilestones = function() {
    originalCheckMilestones.apply(this, arguments);
    checkAchievements();
    checkMilestoneSounds();
    updateFrenzyButton();
    updateShopDisplay();
};


// Iniciar o jogo
init();