// ===================================================================
// GAME STATE
// ===================================================================

const gameState = {
    currentRealm: 1,
    playerHP: 100,
    playerMaxHP: 100,
    medkits: 3,
    currentWeapon: {
        name: "Starter Sword",
        damage: 10
    },
    unlockedWeapons: ["Starter Sword"],
    playerX: 0,
    playerY: 0,
    playerSpeed: 3,
    velocityX: 0,
    velocityY: 0,
    acceleration: 0.5,
    friction: 0.85,
    maxSpeed: 4,
    cameraX: 0,
    cameraY: 0,
    correctStreak: 0,
    hasShield: false,
    shieldEndTime: 0,
    inventoryOpen: false,
    enemies: [],
    chests: [],
    weaponShrine: null,
    boss: null,
    bossDefeated: false,
    portal: null,
    keys: {},
    selectedAnswer: null,
    currentQuestion: null,
    lastAttackTime: 0,
    attackCooldown: 500,
    dodgeActive: false,
    dodgeEndTime: 0,
    dodgeCooldown: 2000,
    lastDodgeTime: 0,
    gameLoop: null,
    canInteract: false,
    nearestInteractable: null,
    bossPhase: 1,
    bossQuestionAnswered: false
};

// ===================================================================
// JOYSTICK STATE
// ===================================================================

const joystickState = {
    active: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    deltaX: 0,
    deltaY: 0
};

// ===================================================================
// QUESTION BANK
// ===================================================================

const questionBank = [
    // REALM 1 - Weapon
    {
        id: 1,
        realm: 1,
        category: "Hematology",
        type: "weapon",
        question: "A 65-year-old vegetarian presents with macrocytic anemia and peripheral neuropathy. After receiving folate supplementation, her anemia improved slightly but neurological symptoms worsened. What explains this progression?",
        options: [
            "Folate deficiency causes irreversible neurological damage",
            "Folate masks B12 deficiency anemia while B12-related demyelination continues",
            "Combined folate and iron deficiency",
            "Folate toxicity causing nerve damage"
        ],
        correctAnswer: 1,
        explanation: "Folate supplementation can mask the anemia of B12 deficiency by improving red blood cell production, but it does not prevent the progressive neurological damage from B12 deficiency (subacute combined degeneration). This is why B12 must be ruled out before giving folate alone."
    },

    // REALM 1 - Chests
    {
        id: 2,
        realm: 1,
        category: "Pharmacology",
        type: "chest",
        question: "A patient on warfarin presents with INR of 8.5 and minor gum bleeding. What is the most appropriate management?",
        options: [
            "Fresh frozen plasma immediately",
            "Vitamin K oral administration",
            "Continue warfarin and monitor",
            "Protamine sulfate"
        ],
        correctAnswer: 1,
        explanation: "For elevated INR with minor bleeding, oral vitamin K is appropriate. FFP is reserved for major bleeding or emergency surgery. Protamine reverses heparin, not warfarin."
    },
    {
        id: 3,
        realm: 1,
        category: "Pediatrics",
        type: "chest",
        question: "A 4-year-old presents with episodic abdominal pain, palpable purpura on lower extremities, and hematuria. Most likely diagnosis?",
        options: [
            "Idiopathic thrombocytopenic purpura",
            "Henoch-Schönlein purpura (IgA vasculitis)",
            "Hemolytic uremic syndrome",
            "Acute post-streptococcal glomerulonephritis"
        ],
        correctAnswer: 1,
        explanation: "HSP (IgA vasculitis) classically presents with palpable purpura, abdominal pain, arthritis, and renal involvement in children, usually following an upper respiratory infection."
    },

    // REALM 2 - Weapon
    {
        id: 4,
        realm: 2,
        category: "Surgery",
        type: "weapon",
        question: "Post-thyroidectomy, a patient develops hoarseness and vocal cord paralysis on laryngoscopy. The cricothyroid muscle function is preserved. Which nerve was most likely injured?",
        options: [
            "External branch of superior laryngeal nerve",
            "Recurrent laryngeal nerve",
            "Internal branch of superior laryngeal nerve",
            "Hypoglossal nerve"
        ],
        correctAnswer: 1,
        explanation: "The recurrent laryngeal nerve innervates all intrinsic laryngeal muscles except the cricothyroid (which is innervated by the external branch of the superior laryngeal nerve). Injury causes vocal cord paralysis and hoarseness."
    },

    // REALM 2 - Chests
    {
        id: 5,
        realm: 2,
        category: "Gastroenterology",
        type: "chest",
        question: "A 55-year-old alcoholic presents with hematemesis. Endoscopy shows esophageal varices. What is the first-line pharmacological treatment?",
        options: [
            "Propranolol",
            "Octreotide",
            "Vasopressin",
            "Nitroglycerin"
        ],
        correctAnswer: 1,
        explanation: "Octreotide (somatostatin analog) is first-line for acute variceal bleeding, reducing splanchnic blood flow. Propranolol is for prophylaxis."
    },
    {
        id: 6,
        realm: 2,
        category: "Neurology",
        type: "chest",
        question: "A patient presents with sudden severe headache, 'worst of my life,' with neck stiffness. CT head is normal. Next best step?",
        options: [
            "MRI brain",
            "Lumbar puncture",
            "Discharge with analgesics",
            "Cerebral angiography"
        ],
        correctAnswer: 1,
        explanation: "Suspected subarachnoid hemorrhage with negative CT requires LP to look for xanthochromia and RBCs. CT misses 5% of SAH in first 12 hours."
    },

    // REALM 3 - Weapon
    {
        id: 7,
        realm: 3,
        category: "Cardiology",
        type: "weapon",
        question: "A patient with atrial fibrillation presents with hypotension (BP 80/50) and altered mental status. What is the immediate management?",
        options: [
            "IV diltiazem for rate control",
            "IV amiodarone",
            "Immediate synchronized cardioversion",
            "Heparin anticoagulation"
        ],
        correctAnswer: 2,
        explanation: "Unstable atrial fibrillation (hypotension, altered mental status, chest pain, heart failure) requires immediate synchronized cardioversion. Medical management is for stable patients only."
    },

    // REALM 3 - Boss Question
    {
        id: 8,
        realm: 3,
        category: "Cardiology",
        type: "boss",
        question: "During the fight, you notice the dragon's rhythm shows wide-complex tachycardia with AV dissociation. What is this rhythm?",
        options: [
            "Supraventricular tachycardia with aberrancy",
            "Atrial fibrillation with rapid ventricular response",
            "Ventricular tachycardia",
            "Atrial flutter with variable block"
        ],
        correctAnswer: 2,
        explanation: "Wide-complex tachycardia with AV dissociation is diagnostic of ventricular tachycardia. This is a critical diagnosis requiring immediate treatment."
    },

    // REALM 3 - Chests
    {
        id: 9,
        realm: 3,
        category: "Pulmonology",
        type: "chest",
        question: "A patient with COPD presents with acute dyspnea. ABG shows pH 7.25, PaCO2 70, HCO3 32. What is the acid-base disturbance?",
        options: [
            "Acute respiratory acidosis",
            "Chronic respiratory acidosis with acute exacerbation",
            "Metabolic acidosis",
            "Mixed respiratory and metabolic acidosis"
        ],
        correctAnswer: 1,
        explanation: "Elevated HCO3 (32) indicates chronic compensation, but pH 7.25 shows acute worsening. This is acute-on-chronic respiratory acidosis typical of COPD exacerbation."
    },

    // REALM 4 - Weapon
    {
        id: 10,
        realm: 4,
        category: "Endocrinology",
        type: "weapon",
        question: "A patient on propylthiouracil (PTU) for Graves' disease develops high fever, severe sore throat, and lab shows WBC 1.2. What is the diagnosis and management?",
        options: [
            "Thyroid storm - give beta blockers",
            "Viral pharyngitis - supportive care",
            "Agranulocytosis - stop PTU immediately, start antibiotics and G-CSF",
            "Allergic reaction - give antihistamines"
        ],
        correctAnswer: 2,
        explanation: "PTU can cause agranulocytosis (severe neutropenia). With fever and sore throat, this is life-threatening. Immediately stop PTU, start broad-spectrum antibiotics, and consider G-CSF."
    },

    // REALM 4 - Chests
    {
        id: 11,
        realm: 4,
        category: "Emergency Medicine",
        type: "chest",
        question: "A patient in septic shock has BP 70/40 despite 4L fluid resuscitation. Next step?",
        options: [
            "Continue fluid boluses",
            "Start norepinephrine",
            "Start dopamine",
            "Stat echocardiogram"
        ],
        correctAnswer: 1,
        explanation: "After adequate fluid resuscitation (30mL/kg), persistent hypotension in septic shock requires vasopressors. Norepinephrine is first-line vasopressor for septic shock."
    },
    {
        id: 12,
        realm: 4,
        category: "Infectious Disease",
        type: "chest",
        question: "A patient with neutropenic fever (ANC <500) remains febrile after 4 days of broad-spectrum antibiotics. Next step?",
        options: [
            "Continue current antibiotics",
            "Add antifungal coverage",
            "Switch to different antibiotic class",
            "Stop antibiotics and observe"
        ],
        correctAnswer: 1,
        explanation: "Persistent fever after 4-7 days of antibiotics in neutropenic patients suggests fungal infection. Empiric antifungal (like caspofungin) should be added."
    },

    // REALM 5 - Final Vault Questions
    {
        id: 13,
        realm: 5,
        category: "Emergency Medicine",
        type: "chest",
        question: "A patient presents with acute anaphylaxis with bronchospasm and hypotension. What is the first-line treatment?",
        options: [
            "IV diphenhydramine",
            "IM epinephrine 1:1000",
            "IV methylprednisolone",
            "Nebulized albuterol"
        ],
        correctAnswer: 1,
        explanation: "IM epinephrine (0.3-0.5mg of 1:1000) to the anterolateral thigh is the first-line treatment for anaphylaxis. Antihistamines and steroids are adjuncts."
    },
    {
        id: 14,
        realm: 5,
        category: "Oncology",
        type: "chest",
        question: "What is the most sensitive tumor marker for hepatocellular carcinoma?",
        options: [
            "CEA (carcinoembryonic antigen)",
            "CA 19-9",
            "AFP (alpha-fetoprotein)",
            "CA 125"
        ],
        correctAnswer: 2,
        explanation: "AFP (alpha-fetoprotein) is the primary tumor marker for HCC. Elevated in 70% of cases. Used for screening high-risk patients and monitoring treatment."
    },
    {
        id: 15,
        realm: 5,
        category: "Gastroenterology",
        type: "chest",
        question: "What is the most common cause of acute pancreatitis in developed countries?",
        options: [
            "Alcohol",
            "Gallstones",
            "Hypertriglyceridemia",
            "Medications"
        ],
        correctAnswer: 1,
        explanation: "Gallstones are the most common cause of acute pancreatitis (40-70%), followed by alcohol (25-35%). The mnemonic is 'GET SMASHED' for causes."
    },
    {
        id: 16,
        realm: 5,
        category: "Endocrinology",
        type: "chest",
        question: "What antibody is most specific for Graves' disease?",
        options: [
            "Anti-thyroid peroxidase (anti-TPO)",
            "Anti-thyroglobulin",
            "TSH receptor antibody (TRAb)",
            "Anti-microsomal antibody"
        ],
        correctAnswer: 2,
        explanation: "TSH receptor antibodies (TRAb or TSI) are pathognomonic for Graves' disease. They stimulate the TSH receptor causing hyperthyroidism."
    },

    // Additional questions for variety
    {
        id: 17,
        realm: 1,
        category: "Cardiology",
        type: "chest",
        question: "A patient with chest pain has ST elevation in leads II, III, and aVF. Which coronary artery is most likely occluded?",
        options: [
            "Left anterior descending",
            "Left circumflex",
            "Right coronary artery",
            "Left main coronary artery"
        ],
        correctAnswer: 2,
        explanation: "Inferior STEMI (leads II, III, aVF) indicates right coronary artery occlusion in 80% of cases. The RCA supplies the inferior wall of the left ventricle."
    },
    {
        id: 18,
        realm: 2,
        category: "Rheumatology",
        type: "chest",
        question: "A young woman presents with malar rash, oral ulcers, and arthritis. Anti-dsDNA and anti-Smith antibodies are positive. Diagnosis?",
        options: [
            "Rheumatoid arthritis",
            "Systemic lupus erythematosus",
            "Dermatomyositis",
            "Scleroderma"
        ],
        correctAnswer: 1,
        explanation: "This meets SLE criteria: malar rash, oral ulcers, arthritis, plus highly specific antibodies (anti-Smith is most specific, anti-dsDNA correlates with disease activity)."
    },
    {
        id: 19,
        realm: 3,
        category: "Nephrology",
        type: "chest",
        question: "A diabetic patient has creatinine 2.5, potassium 6.8, with peaked T waves on ECG. First step in management?",
        options: [
            "IV calcium gluconate",
            "Insulin and glucose",
            "Sodium polystyrene sulfonate (Kayexalate)",
            "Emergency hemodialysis"
        ],
        correctAnswer: 0,
        explanation: "Hyperkalemia with ECG changes (peaked T waves) is a cardiac emergency. IV calcium gluconate immediately stabilizes the cardiac membrane, then shift K+ intracellularly with insulin/glucose."
    },
    {
        id: 20,
        realm: 4,
        category: "Obstetrics",
        type: "chest",
        question: "A pregnant woman at 32 weeks has BP 160/110 and proteinuria. She develops a seizure. What is the diagnosis and treatment?",
        options: [
            "Preeclampsia - give labetalol",
            "Eclampsia - give magnesium sulfate",
            "Gestational hypertension - observe",
            "HELLP syndrome - immediate delivery"
        ],
        correctAnswer: 1,
        explanation: "Seizure in setting of preeclampsia = eclampsia. Magnesium sulfate is the treatment of choice to prevent further seizures. Then control BP and prepare for delivery."
    }
];

// ===================================================================
// REALMS CONFIGURATION
// ===================================================================

const realms = [
    {
        id: 1,
        name: "Meadow of Foundations",
        bgColor: "#2d5016",
        enemyTypes: ["Fever Wolf", "Pathogen Sprite"],
        enemyCount: 8,
        bossName: "Boar of Bruises",
        weaponReward: {
            name: "Scalpel of Precision",
            damage: 18
        }
    },
    {
        id: 2,
        name: "Labyrinth of Diagnosis",
        bgColor: "#3d3d5c",
        enemyTypes: ["Symptom Shapeshifter", "Bandit"],
        enemyCount: 10,
        bossName: "Phantom Surgeon",
        weaponReward: {
            name: "Anatomy Reaper Blade",
            damage: 25
        }
    },
    {
        id: 3,
        name: "Cathedral of Cardiology",
        bgColor: "#1a1a2e",
        enemyTypes: ["Arrhythmia Knight", "Ischemic Wraith"],
        enemyCount: 12,
        bossName: "Ventricular Dragon",
        weaponReward: {
            name: "Hammer of Ventricles",
            damage: 35
        }
    },
    {
        id: 4,
        name: "Sepsis Underworld",
        bgColor: "#0f0f1e",
        enemyTypes: ["Shock Titan", "Necrotizing Fiend"],
        enemyCount: 14,
        bossName: "Sepsis Rex",
        weaponReward: {
            name: "Excalibur of Emergency",
            damage: 45
        }
    },
    {
        id: 5,
        name: "Castle of Specialists",
        bgColor: "#2d1b3d",
        enemyTypes: ["Oncology Warlock", "Neuro Demon", "Endocrine Titan"],
        enemyCount: 16,
        bossName: "The Grand Consultant",
        weaponReward: null
    }
];

// ===================================================================
// CANVAS AND CONTEXT
// ===================================================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// ===================================================================
// RESIZE CANVAS
// ===================================================================

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ===================================================================
// SCREENS
// ===================================================================

const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const victoryScreen = document.getElementById('victoryScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalVictoryScreen = document.getElementById('finalVictoryScreen');

// ===================================================================
// BUTTONS
// ===================================================================

document.getElementById('newGameBtn').addEventListener('click', startNewGame);
document.getElementById('continueGameBtn').addEventListener('click', continueGame);
document.getElementById('nextRealmBtn').addEventListener('click', nextRealm);
document.getElementById('restartBtn').addEventListener('click', restartGame);
document.getElementById('mainMenuBtn').addEventListener('click', goToMainMenu);
document.getElementById('playAgainBtn').addEventListener('click', startNewGame);

// ===================================================================
// SAVE/LOAD SYSTEM
// ===================================================================

function saveGame() {
    const saveData = {
        currentRealm: gameState.currentRealm,
        playerMaxHP: gameState.playerMaxHP,
        medkits: gameState.medkits,
        unlockedWeapons: gameState.unlockedWeapons,
        currentWeapon: gameState.currentWeapon
    };
    localStorage.setItem('medQuestSave', JSON.stringify(saveData));
}

function loadGame() {
    const saveData = localStorage.getItem('medQuestSave');
    if (saveData) {
        return JSON.parse(saveData);
    }
    return null;
}

function checkSaveExists() {
    const saveData = loadGame();
    if (saveData) {
        document.getElementById('continueGameBtn').style.display = 'block';
    }
}

// ===================================================================
// GAME INITIALIZATION
// ===================================================================

function startNewGame() {
    localStorage.removeItem('medQuestSave');
    gameState.currentRealm = 1;
    gameState.playerHP = 100;
    gameState.playerMaxHP = 100;
    gameState.medkits = 3;
    gameState.currentWeapon = { name: "Starter Sword", damage: 10 };
    gameState.unlockedWeapons = ["Starter Sword"];
    gameState.correctStreak = 0;
    gameState.hasShield = false;
    
    startScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    
    initializeRealm();
    startGameLoop();
}

function continueGame() {
    const saveData = loadGame();
    if (saveData) {
        gameState.currentRealm = saveData.currentRealm;
        gameState.playerMaxHP = saveData.playerMaxHP;
        gameState.playerHP = saveData.playerMaxHP;
        gameState.medkits = saveData.medkits;
        gameState.unlockedWeapons = saveData.unlockedWeapons;
        gameState.currentWeapon = saveData.currentWeapon;
    }
    
    startScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    
    initializeRealm();
    startGameLoop();
}

function initializeRealm() {
    const realm = realms[gameState.currentRealm - 1];
    
    gameState.enemies = [];
    gameState.chests = [];
    gameState.weaponShrine = null;
    gameState.boss = null;
    gameState.bossDefeated = false;
    gameState.portal = null;
    gameState.bossPhase = 1;
    gameState.bossQuestionAnswered = false;
    gameState.velocityX = 0;
    gameState.velocityY = 0;
    
    const worldWidth = canvas.width * 2;
    const worldHeight = canvas.height * 2;
    
    gameState.playerX = worldWidth / 2;
    gameState.playerY = worldHeight / 2;
    gameState.cameraX = gameState.playerX - canvas.width / 2;
    gameState.cameraY = gameState.playerY - canvas.height / 2;
    
    if (!gameState.unlockedWeapons.includes(realm.weaponReward?.name)) {
        gameState.weaponShrine = {
            x: Math.random() * (worldWidth - 200) + 100,
            y: Math.random() * (worldHeight - 300) + 150,
            width: 40,
            height: 40,
            weapon: realm.weaponReward
        };
    }
    
    const chestCount = 4;
    for (let i = 0; i < chestCount; i++) {
        gameState.chests.push({
            x: Math.random() * (worldWidth - 200) + 100,
            y: Math.random() * (worldHeight - 300) + 150,
            width: 35,
            height: 35,
            opened: false,
            rarity: Math.random() > 0.7 ? 'rare' : 'common'
        });
    }
    
    for (let i = 0; i < realm.enemyCount; i++) {
        const enemyType = realm.enemyTypes[Math.floor(Math.random() * realm.enemyTypes.length)];
        gameState.enemies.push({
            x: Math.random() * worldWidth,
            y: Math.random() * worldHeight,
            width: 30,
            height: 30,
            hp: 30 + (gameState.currentRealm * 10),
            maxHp: 30 + (gameState.currentRealm * 10),
            speed: 1.5 + (gameState.currentRealm * 0.3),
            damage: 8 + (gameState.currentRealm * 2),
            type: enemyType,
            lastAttackTime: 0,
            color: getEnemyColor(enemyType)
        });
    }
    
    gameState.boss = {
        x: worldWidth / 2,
        y: 150,
        width: 80,
        height: 80,
        hp: 150 + (gameState.currentRealm * 50),
        maxHp: 150 + (gameState.currentRealm * 50),
        speed: 1,
        damage: 25 + (gameState.currentRealm * 5),
        name: realm.bossName,
        lastAttackTime: 0,
        color: '#8b0000'
    };
    
    updateHUD();
}

function getEnemyColor(type) {
    const colors = {
        "Fever Wolf": "#ff6b6b",
        "Pathogen Sprite": "#95e1d3",
        "Symptom Shapeshifter": "#a29bfe",
        "Bandit": "#6c5ce7",
        "Arrhythmia Knight": "#fd79a8",
        "Ischemic Wraith": "#636e72",
        "Shock Titan": "#ff7675",
        "Necrotizing Fiend": "#2d3436",
        "Oncology Warlock": "#6c5ce7",
        "Neuro Demon": "#fd79a8",
        "Endocrine Titan": "#fdcb6e"
    };
    return colors[type] || "#ff0000";
}

// ===================================================================
// GAME LOOP
// ===================================================================

function startGameLoop() {
    if (gameState.gameLoop) {
        cancelAnimationFrame(gameState.gameLoop);
    }
    gameLoop();
}

function gameLoop() {
    update();
    render();
    gameState.gameLoop = requestAnimationFrame(gameLoop);
}

// ===================================================================
// UPDATE
// ===================================================================

function update() {
    const currentTime = Date.now();
    
    if (gameState.dodgeActive && currentTime > gameState.dodgeEndTime) {
        gameState.dodgeActive = false;
    }
    
    if (gameState.hasShield && currentTime > gameState.shieldEndTime) {
        gameState.hasShield = false;
    }
    
    let inputX = 0;
    let inputY = 0;
    
    if (gameState.keys['w'] || gameState.keys['ArrowUp']) inputY -= 1;
    if (gameState.keys['s'] || gameState.keys['ArrowDown']) inputY += 1;
    if (gameState.keys['a'] || gameState.keys['ArrowLeft']) inputX -= 1;
    if (gameState.keys['d'] || gameState.keys['ArrowRight']) inputX += 1;
    
    if (joystickState.active) {
        inputX += joystickState.deltaX;
        inputY += joystickState.deltaY;
    }
    
    if (inputX !== 0 && inputY !== 0) {
        inputX *= 0.707;
        inputY *= 0.707;
    }
    
    if (inputX !== 0 || inputY !== 0) {
        gameState.velocityX += inputX * gameState.acceleration;
        gameState.velocityY += inputY * gameState.acceleration;
    }
    
    gameState.velocityX *= gameState.friction;
    gameState.velocityY *= gameState.friction;
    
    const currentSpeed = Math.sqrt(gameState.velocityX ** 2 + gameState.velocityY ** 2);
    if (currentSpeed > gameState.maxSpeed) {
        gameState.velocityX = (gameState.velocityX / currentSpeed) * gameState.maxSpeed;
        gameState.velocityY = (gameState.velocityY / currentSpeed) * gameState.maxSpeed;
    }
    
    const speedMultiplier = gameState.dodgeActive ? 2 : 1;
    gameState.playerX += gameState.velocityX * speedMultiplier;
    gameState.playerY += gameState.velocityY * speedMultiplier;
    
    const worldWidth = canvas.width * 2;
    const worldHeight = canvas.height * 2;
    gameState.playerX = Math.max(20, Math.min(worldWidth - 20, gameState.playerX));
    gameState.playerY = Math.max(100, Math.min(worldHeight - 20, gameState.playerY));
    
    const cameraSmoothing = 0.1;
    gameState.cameraX += (gameState.playerX - canvas.width / 2 - gameState.cameraX) * cameraSmoothing;
    gameState.cameraY += (gameState.playerY - canvas.height / 2 - gameState.cameraY) * cameraSmoothing;
    
    gameState.cameraX = Math.max(0, Math.min(worldWidth - canvas.width, gameState.cameraX));
    gameState.cameraY = Math.max(0, Math.min(worldHeight - canvas.height, gameState.cameraY));
    
    gameState.enemies = gameState.enemies.filter(enemy => {
        const dx = gameState.playerX - enemy.x;
        const dy = gameState.playerY - enemy.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 50) {
            enemy.x += (dx / dist) * enemy.speed;
            enemy.y += (dy / dist) * enemy.speed;
        }
        
        if (dist < 40 && currentTime - enemy.lastAttackTime > 1000) {
            if (!gameState.dodgeActive && !gameState.hasShield) {
                gameState.playerHP -= enemy.damage;
                updateHUD();
                if (gameState.playerHP <= 0) {
                    endGame(false);
                }
            }
            enemy.lastAttackTime = currentTime;
        }
        
        return enemy.hp > 0;
    });
    
    if (gameState.boss && !gameState.bossDefeated) {
        const dx = gameState.playerX - gameState.boss.x;
        const dy = gameState.playerY - gameState.boss.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 100) {
            gameState.boss.x += (dx / dist) * gameState.boss.speed;
            gameState.boss.y += (dy / dist) * gameState.boss.speed;
        }
        
        if (dist < 80 && currentTime - gameState.boss.lastAttackTime > 1500) {
            if (!gameState.dodgeActive && !gameState.hasShield) {
                gameState.playerHP -= gameState.boss.damage;
                updateHUD();
                if (gameState.playerHP <= 0) {
                    endGame(false);
                }
            }
            gameState.boss.lastAttackTime = currentTime;
        }
        
        if (gameState.currentRealm === 3 && gameState.boss.hp < gameState.boss.maxHp / 2 && !gameState.bossQuestionAnswered) {
            showBossQuestion();
        }
    }
    
    checkInteractables();
}

// ===================================================================
// RENDER
// ===================================================================

function render() {
    const realm = realms[gameState.currentRealm - 1];
    
    ctx.fillStyle = realm.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.save();
    ctx.translate(-gameState.cameraX, -gameState.cameraY);
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width * 2; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height * 2);
        ctx.stroke();
    }
    for (let y = 0; y < canvas.height * 2; y += 100) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width * 2, y);
        ctx.stroke();
    }
    
    gameState.chests.forEach(chest => {
        if (!chest.opened) {
            ctx.fillStyle = chest.rarity === 'rare' ? '#ffd700' : '#daa520';
            ctx.fillRect(chest.x, chest.y, chest.width, chest.height);
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.strokeRect(chest.x, chest.y, chest.width, chest.height);
            
            ctx.fillStyle = '#000';
            ctx.fillRect(chest.x + 12, chest.y + 15, 10, 12);
            ctx.beginPath();
            ctx.arc(chest.x + 17, chest.y + 15, 5, Math.PI, 0, true);
            ctx.stroke();
        }
    });
    
    if (gameState.weaponShrine) {
        ctx.fillStyle = '#00ffff';
        ctx.fillRect(gameState.weaponShrine.x, gameState.weaponShrine.y, gameState.weaponShrine.width, gameState.weaponShrine.height);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.strokeRect(gameState.weaponShrine.x, gameState.weaponShrine.y, gameState.weaponShrine.width, gameState.weaponShrine.height);
        
        ctx.fillStyle = '#fff';
        ctx.fillRect(gameState.weaponShrine.x + 15, gameState.weaponShrine.y + 10, 10, 20);
        ctx.fillRect(gameState.weaponShrine.x + 12, gameState.weaponShrine.y + 28, 16, 4);
    }
    
    if (gameState.portal) {
        ctx.fillStyle = '#9d00ff';
        ctx.beginPath();
        ctx.arc(gameState.portal.x, gameState.portal.y, 40, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PORTAL', gameState.portal.x, gameState.portal.y + 5);
    }
    
    gameState.enemies.forEach(enemy => {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x - enemy.width/2, enemy.y - enemy.height/2, enemy.width, enemy.height);
        
        const hpBarWidth = 30;
        const hpBarHeight = 4;
        const hpPercent = enemy.hp / enemy.maxHp;
        
        ctx.fillStyle = '#000';
        ctx.fillRect(enemy.x - hpBarWidth/2, enemy.y - enemy.height/2 - 10, hpBarWidth, hpBarHeight);
        ctx.fillStyle = '#0f0';
        ctx.fillRect(enemy.x - hpBarWidth/2, enemy.y - enemy.height/2 - 10, hpBarWidth * hpPercent, hpBarHeight);
    });
    
    if (gameState.boss && !gameState.bossDefeated) {
        ctx.fillStyle = gameState.boss.color;
        ctx.fillRect(gameState.boss.x - gameState.boss.width/2, gameState.boss.y - gameState.boss.height/2, gameState.boss.width, gameState.boss.height);
        
        const bossHpBarWidth = 100;
        const bossHpBarHeight = 8;
        const bossHpPercent = gameState.boss.hp / gameState.boss.maxHp;
        
        ctx.fillStyle = '#000';
        ctx.fillRect(gameState.boss.x - bossHpBarWidth/2, gameState.boss.y - gameState.boss.height/2 - 20, bossHpBarWidth, bossHpBarHeight);
        ctx.fillStyle = '#f00';
        ctx.fillRect(gameState.boss.x - bossHpBarWidth/2, gameState.boss.y - gameState.boss.height/2 - 20, bossHpBarWidth * bossHpPercent, bossHpBarHeight);
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(gameState.boss.name, gameState.boss.x, gameState.boss.y - gameState.boss.height/2 - 30);
    }
    
    ctx.fillStyle = gameState.dodgeActive ? '#00ffff' : (gameState.hasShield ? '#ffd700' : '#4169e1');
    ctx.fillRect(gameState.playerX - 15, gameState.playerY - 15, 30, 30);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(gameState.playerX - 15, gameState.playerY - 15, 30, 30);
    
    if (gameState.hasShield) {
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(gameState.playerX, gameState.playerY, 25, 0, Math.PI * 2);
        ctx.stroke();
    }
    
    ctx.restore();
    
    if (gameState.canInteract && gameState.nearestInteractable) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Press E to interact', canvas.width / 2, canvas.height - 50);
    }
    
    if (gameState.correctStreak > 0) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(canvas.width - 200, 80, 180, 50);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`🔥 Streak: ${gameState.correctStreak}`, canvas.width - 190, 110);
    }
}

// ===================================================================
// COMBAT
// ===================================================================

function playerAttack() {
    const currentTime = Date.now();
    if (currentTime - gameState.lastAttackTime < gameState.attackCooldown) {
        return;
    }
    
    gameState.lastAttackTime = currentTime;
    
    const attackRange = 60;
    
    gameState.enemies.forEach(enemy => {
        const dx = enemy.x - gameState.playerX;
        const dy = enemy.y - gameState.playerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < attackRange) {
            enemy.hp -= gameState.currentWeapon.damage;
        }
    });
    
    if (gameState.boss && !gameState.bossDefeated) {
        const dx = gameState.boss.x - gameState.playerX;
        const dy = gameState.boss.y - gameState.playerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < attackRange) {
            gameState.boss.hp -= gameState.currentWeapon.damage;
            
            if (gameState.boss.hp <= 0) {
                gameState.bossDefeated = true;
                
                gameState.portal = {
                    x: gameState.boss.x,
                    y: gameState.boss.y
                };
                
                showVictory();
            }
        }
    }
}

function playerDodge() {
    const currentTime = Date.now();
    if (currentTime - gameState.lastDodgeTime < gameState.dodgeCooldown) {
        return;
    }
    
    gameState.dodgeActive = true;
    gameState.dodgeEndTime = currentTime + 300;
    gameState.lastDodgeTime = currentTime;
}

// ===================================================================
// INTERACTABLES
// ===================================================================

function checkInteractables() {
    gameState.canInteract = false;
    gameState.nearestInteractable = null;
    
    const interactRange = 50;
    
    if (gameState.weaponShrine) {
        const dx = gameState.weaponShrine.x + gameState.weaponShrine.width/2 - gameState.playerX;
        const dy = gameState.weaponShrine.y + gameState.weaponShrine.height/2 - gameState.playerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < interactRange) {
            gameState.canInteract = true;
            gameState.nearestInteractable = { type: 'shrine', data: gameState.weaponShrine };
        }
    }
    
    gameState.chests.forEach(chest => {
        if (!chest.opened) {
            const dx = chest.x + chest.width/2 - gameState.playerX;
            const dy = chest.y + chest.height/2 - gameState.playerY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < interactRange) {
                gameState.canInteract = true;
                gameState.nearestInteractable = { type: 'chest', data: chest };
            }
        }
    });
    
    if (gameState.portal) {
        const dx = gameState.portal.x - gameState.playerX;
        const dy = gameState.portal.y - gameState.playerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 60) {
            gameState.canInteract = true;
            gameState.nearestInteractable = { type: 'portal', data: gameState.portal };
        }
    }
}

function interact() {
    if (!gameState.canInteract || !gameState.nearestInteractable) {
        return;
    }
    
    const interactable = gameState.nearestInteractable;
    
    if (interactable.type === 'shrine') {
        openWeaponShrine();
    } else if (interactable.type === 'chest') {
        openChest(interactable.data);
    } else if (interactable.type === 'portal') {
        enterPortal();
    }
}

function openWeaponShrine() {
    const weaponQuestion = questionBank.find(q => q.realm === gameState.currentRealm && q.type === 'weapon');
    if (weaponQuestion) {
        showQuestion(weaponQuestion, 'shrine');
    }
}

function openChest(chest) {
    const chestQuestions = questionBank.filter(q => q.realm === gameState.currentRealm && q.type === 'chest');
    const numQuestions = chest.rarity === 'rare' ? 2 : 1;
    const selectedQuestions = [];
    
    for (let i = 0; i < numQuestions && chestQuestions.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * chestQuestions.length);
        selectedQuestions.push(chestQuestions[randomIndex]);
        chestQuestions.splice(randomIndex, 1);
    }
    
    if (selectedQuestions.length > 0) {
        gameState.currentChest = chest;
        gameState.chestQuestions = selectedQuestions;
        gameState.chestQuestionIndex = 0;
        showQuestion(selectedQuestions[0], 'chest');
    }
}

function enterPortal() {
    if (gameState.currentRealm < 5) {
        nextRealm();
    } else {
        showFinalVictory();
    }
}

// ===================================================================
// QUESTION MODAL
// ===================================================================

function showQuestion(question, source) {
    gameState.currentQuestion = question;
    gameState.questionSource = source;
    gameState.selectedAnswer = null;
    
    const modal = document.getElementById('questionModal');
    const questionTitle = document.getElementById('questionTitle');
    const questionType = document.getElementById('questionType');
    const questionText = document.getElementById('questionText');
    const questionOptions = document.getElementById('questionOptions');
    const questionFeedback = document.getElementById('questionFeedback');
    const submitBtn = document.getElementById('submitAnswerBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    
    questionTitle.textContent = source === 'shrine' ? '⚔️ Weapon Shrine Challenge' : '🎁 Treasure Chest Challenge';
    questionType.textContent = question.category;
    questionText.textContent = question.question;
    
    questionOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.addEventListener('click', () => selectAnswer(index));
        questionOptions.appendChild(btn);
    });
    
    questionFeedback.style.display = 'none';
    submitBtn.style.display = 'block';
    closeBtn.style.display = 'none';
    
    modal.style.display = 'flex';
}

function selectAnswer(index) {
    gameState.selectedAnswer = index;
    
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, i) => {
        btn.classList.remove('selected');
        if (i === index) {
            btn.classList.add('selected');
        }
    });
}

document.getElementById('submitAnswerBtn').addEventListener('click', submitAnswer);

function submitAnswer() {
    if (gameState.selectedAnswer === null) {
        return;
    }
    
    const question = gameState.currentQuestion;
    const isCorrect = gameState.selectedAnswer === question.correctAnswer;
    
    const questionFeedback = document.getElementById('questionFeedback');
    const submitBtn = document.getElementById('submitAnswerBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const optionBtns = document.querySelectorAll('.option-btn');
    
    optionBtns.forEach((btn, i) => {
        btn.disabled = true;
        if (i === question.correctAnswer) {
            btn.classList.add('correct');
        } else if (i === gameState.selectedAnswer && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    questionFeedback.className = 'question-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    questionFeedback.innerHTML = `
        <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong><br>
        ${question.explanation}
    `;
    questionFeedback.style.display = 'block';
    
    submitBtn.style.display = 'none';
    closeBtn.style.display = 'block';
    
    if (isCorrect) {
        handleCorrectAnswer();
    } else {
        gameState.correctStreak = 0;
        gameState.playerHP = Math.max(1, gameState.playerHP - 10);
        updateHUD();
    }
}

document.getElementById('closeModalBtn').addEventListener('click', closeQuestionModal);

function closeQuestionModal() {
    const modal = document.getElementById('questionModal');
    modal.style.display = 'none';
    
    if (gameState.questionSource === 'chest' && gameState.chestQuestions && gameState.chestQuestionIndex < gameState.chestQuestions.length - 1) {
        gameState.chestQuestionIndex++;
        setTimeout(() => {
            showQuestion(gameState.chestQuestions[gameState.chestQuestionIndex], 'chest');
        }, 500);
    }
}

function handleCorrectAnswer() {
    gameState.correctStreak++;
    
    if (gameState.correctStreak === 3) {
        gameState.medkits = Math.min(3, gameState.medkits + 1);
        showStreakBonus('🎁 3-Streak Bonus: Free Medkit!');
    } else if (gameState.correctStreak === 5) {
        gameState.hasShield = true;
        gameState.shieldEndTime = Date.now() + 15000;
        showStreakBonus('🛡️ 5-Streak Bonus: Temporary Shield!');
        gameState.correctStreak = 0;
    }
    
    if (gameState.questionSource === 'shrine') {
        const weapon = gameState.weaponShrine.weapon;
        gameState.currentWeapon = weapon;
        gameState.unlockedWeapons.push(weapon.name);
        gameState.weaponShrine = null;
        updateHUD();
        saveGame();
    } else if (gameState.questionSource === 'chest') {
        if (!gameState.chestQuestions || gameState.chestQuestionIndex >= gameState.chestQuestions.length - 1) {
            const chest = gameState.currentChest;
            chest.opened = true;
            
            const reward = Math.random();
            if (reward < 0.5) {
                gameState.medkits = Math.min(3, gameState.medkits + 1);
            } else if (reward < 0.8) {
                gameState.playerMaxHP += 10;
                gameState.playerHP += 10;
            } else {
                gameState.medkits = Math.min(3, gameState.medkits + 2);
            }
            
            updateHUD();
            saveGame();
        }
    }
}

function showStreakBonus(message) {
    const bonusDiv = document.createElement('div');
    bonusDiv.style.position = 'fixed';
    bonusDiv.style.top = '50%';
    bonusDiv.style.left = '50%';
    bonusDiv.style.transform = 'translate(-50%, -50%)';
    bonusDiv.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    bonusDiv.style.color = '#fff';
    bonusDiv.style.padding = '20px 40px';
    bonusDiv.style.borderRadius = '15px';
    bonusDiv.style.fontSize = '24px';
    bonusDiv.style.fontWeight = 'bold';
    bonusDiv.style.zIndex = '9999';
    bonusDiv.style.boxShadow = '0 10px 40px rgba(0,0,0,0.5)';
    bonusDiv.textContent = message;
    document.body.appendChild(bonusDiv);
    
    setTimeout(() => {
        bonusDiv.remove();
    }, 3000);
}

// ===================================================================
// BOSS QUESTION (REALM 3)
// ===================================================================

function showBossQuestion() {
    const bossQuestion = questionBank.find(q => q.realm === 3 && q.type === 'boss');
    if (!bossQuestion) return;
    
    gameState.bossQuestionAnswered = true;
    
    const modal = document.getElementById('bossQuestionModal');
    const questionText = document.getElementById('bossQuestionText');
    const questionOptions = document.getElementById('bossQuestionOptions');
    const questionFeedback = document.getElementById('bossQuestionFeedback');
    
    questionText.textContent = bossQuestion.question;
    
    questionOptions.innerHTML = '';
    bossQuestion.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.addEventListener('click', () => selectBossAnswer(index));
        questionOptions.appendChild(btn);
    });
    
    questionFeedback.style.display = 'none';
    gameState.selectedBossAnswer = null;
    gameState.currentBossQuestion = bossQuestion;
    
    modal.style.display = 'flex';
}

function selectBossAnswer(index) {
    gameState.selectedBossAnswer = index;
    
    const optionBtns = document.querySelectorAll('#bossQuestionOptions .option-btn');
    optionBtns.forEach((btn, i) => {
        btn.classList.remove('selected');
        if (i === index) {
            btn.classList.add('selected');
        }
    });
}

document.getElementById('submitBossAnswerBtn').addEventListener('click', submitBossAnswer);

function submitBossAnswer() {
    if (gameState.selectedBossAnswer === null) return;
    
    const question = gameState.currentBossQuestion;
    const isCorrect = gameState.selectedBossAnswer === question.correctAnswer;
    
    const questionFeedback = document.getElementById('bossQuestionFeedback');
    const submitBtn = document.getElementById('submitBossAnswerBtn');
    const optionBtns = document.querySelectorAll('#bossQuestionOptions .option-btn');
    
    optionBtns.forEach((btn, i) => {
        btn.disabled = true;
        if (i === question.correctAnswer) {
            btn.classList.add('correct');
        } else if (i === gameState.selectedBossAnswer && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    questionFeedback.className = 'question-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    questionFeedback.innerHTML = `
        <strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</strong><br>
        ${question.explanation}
    `;
    questionFeedback.style.display = 'block';
    
    submitBtn.textContent = 'Continue';
    submitBtn.onclick = closeBossQuestionModal;
    
    if (isCorrect) {
        gameState.boss.hp -= 50;
    } else {
        gameState.playerHP = Math.max(1, gameState.playerHP - 15);
        updateHUD();
    }
}

function closeBossQuestionModal() {
    const modal = document.getElementById('bossQuestionModal');
    modal.style.display = 'none';
}

// ===================================================================
// VICTORY / GAME OVER
// ===================================================================

function showVictory() {
    setTimeout(() => {
        const victoryMessage = document.getElementById('victoryMessage');
        victoryMessage.textContent = `You defeated ${gameState.boss.name}!`;
        victoryScreen.style.display = 'flex';
    }, 1000);
}

function nextRealm() {
    victoryScreen.style.display = 'none';
    gameState.currentRealm++;
    
    if (gameState.currentRealm > 5) {
        showFinalVictory();
    } else {
        saveGame();
        initializeRealm();
    }
}

function showFinalVictory() {
    if (gameState.gameLoop) {
        cancelAnimationFrame(gameState.gameLoop);
    }
    
    gameScreen.style.display = 'none';
    victoryScreen.style.display = 'none';
    finalVictoryScreen.style.display = 'flex';
}

function endGame(victory) {
    if (gameState.gameLoop) {
        cancelAnimationFrame(gameState.gameLoop);
    }
    
    if (!victory) {
        gameScreen.style.display = 'none';
        gameOverScreen.style.display = 'flex';
    }
}

function restartGame() {
    gameOverScreen.style.display = 'none';
    gameState.playerHP = gameState.playerMaxHP;
    gameState.medkits = Math.min(3, gameState.medkits + 1);
    gameScreen.style.display = 'block';
    initializeRealm();
    startGameLoop();
}

function goToMainMenu() {
    gameOverScreen.style.display = 'none';
    startScreen.style.display = 'flex';
    checkSaveExists();
}

// ===================================================================
// HUD UPDATE
// ===================================================================

function updateHUD() {
    const healthBar = document.getElementById('healthBar');
    const healthText = document.getElementById('healthText');
    const weaponName = document.getElementById('weaponName');
    const medkitDisplay = document.getElementById('medkitDisplay');
    const realmName = document.getElementById('realmName');
    
    const healthPercent = (gameState.playerHP / gameState.playerMaxHP) * 100;
    healthBar.style.width = healthPercent + '%';
    healthText.textContent = `${Math.max(0, Math.floor(gameState.playerHP))}/${gameState.playerMaxHP}`;
    
    weaponName.textContent = `${gameState.currentWeapon.name} (${gameState.currentWeapon.damage} dmg)`;
    
    let medkitStr = '';
    for (let i = 0; i < gameState.medkits; i++) {
        medkitStr += '🩹';
    }
    medkitDisplay.textContent = medkitStr || 'None';
    
    const realm = realms[gameState.currentRealm - 1];
    realmName.textContent = realm.name;
}

// ===================================================================
// INPUT HANDLING
// ===================================================================

document.addEventListener('keydown', (e) => {
    gameState.keys[e.key] = true;
    
    if (e.key === ' ') {
        e.preventDefault();
        playerAttack();
    }
    if (e.key === 'Shift') {
        e.preventDefault();
        playerDodge();
    }
    if (e.key === 'e' || e.key === 'E') {
        interact();
    }
    if (e.key === 'h' || e.key === 'H') {
        useMedkit();
    }
    if (e.key === 'i' || e.key === 'I') {
        toggleInventory();
    }
});

document.addEventListener('keyup', (e) => {
    gameState.keys[e.key] = false;
});

function useMedkit() {
    if (gameState.medkits > 0 && gameState.playerHP < gameState.playerMaxHP) {
        gameState.medkits--;
        gameState.playerHP = Math.min(gameState.playerMaxHP, gameState.playerHP + 30);
        updateHUD();
    }
}

// ===================================================================
// MOBILE CONTROLS
// ===================================================================

const joystick = document.getElementById('joystick');
const joystickKnob = document.getElementById('joystickKnob');

joystick.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = joystick.getBoundingClientRect();
    joystickState.active = true;
    joystickState.startX = rect.left + rect.width / 2;
    joystickState.startY = rect.top + rect.height / 2;
});

joystick.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (!joystickState.active) return;
    
    const touch = e.touches[0];
    const dx = touch.clientX - joystickState.startX;
    const dy = touch.clientY - joystickState.startY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const maxDistance = 35;
    
    if (distance > maxDistance) {
        joystickState.currentX = (dx / distance) * maxDistance;
        joystickState.currentY = (dy / distance) * maxDistance;
    } else {
        joystickState.currentX = dx;
        joystickState.currentY = dy;
    }
    
    joystickKnob.style.transform = `translate(calc(-50% + ${joystickState.currentX}px), calc(-50% + ${joystickState.currentY}px))`;
    
    joystickState.deltaX = joystickState.currentX / maxDistance;
    joystickState.deltaY = joystickState.currentY / maxDistance;
});

joystick.addEventListener('touchend', (e) => {
    e.preventDefault();
    joystickState.active = false;
    joystickState.deltaX = 0;
    joystickState.deltaY = 0;
    joystickKnob.style.transform = 'translate(-50%, -50%)';
});

document.getElementById('attackBtn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    playerAttack();
});

document.getElementById('dodgeBtn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    playerDodge();
});

document.getElementById('interactBtn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    interact();
});

// ===================================================================
// INVENTORY SYSTEM
// ===================================================================

function toggleInventory() {
    gameState.inventoryOpen = !gameState.inventoryOpen;
    const inventoryUI = document.getElementById('inventoryUI');
    
    if (gameState.inventoryOpen) {
        showInventory();
    } else {
        if (inventoryUI) inventoryUI.remove();
    }
}

function showInventory() {
    let inventoryUI = document.getElementById('inventoryUI');
    if (inventoryUI) inventoryUI.remove();
    
    inventoryUI = document.createElement('div');
    inventoryUI.id = 'inventoryUI';
    inventoryUI.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.95);
        padding: 30px;
        border-radius: 15px;
        z-index: 9999;
        min-width: 400px;
        max-width: 90%;
        box-shadow: 0 10px 40px rgba(0,0,0,0.8);
        border: 3px solid #667eea;
    `;
    
    const title = document.createElement('h2');
    title.textContent = '⚔️ Weapon Inventory';
    title.style.cssText = 'color: #ffd700; margin-bottom: 20px; text-align: center;';
    inventoryUI.appendChild(title);
    
    const weaponList = document.createElement('div');
    weaponList.style.cssText = 'display: flex; flex-direction: column; gap: 10px;';
    
    const weapons = [
        { name: "Starter Sword", damage: 10 },
        { name: "Scalpel of Precision", damage: 18 },
        { name: "Anatomy Reaper Blade", damage: 25 },
        { name: "Hammer of Ventricles", damage: 35 },
        { name: "Excalibur of Emergency", damage: 45 }
    ];
    
    weapons.forEach(weapon => {
        if (gameState.unlockedWeapons.includes(weapon.name)) {
            const weaponBtn = document.createElement('button');
            weaponBtn.textContent = `${weapon.name} (${weapon.damage} dmg)`;
            weaponBtn.style.cssText = `
                padding: 15px;
                background: ${gameState.currentWeapon.name === weapon.name ? '#4caf50' : '#667eea'};
                color: #fff;
                border: 2px solid #fff;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
                transition: all 0.2s;
            `;
            
            weaponBtn.onmouseover = () => {
                if (gameState.currentWeapon.name !== weapon.name) {
                    weaponBtn.style.background = '#764ba2';
                }
            };
            weaponBtn.onmouseout = () => {
                if (gameState.currentWeapon.name !== weapon.name) {
                    weaponBtn.style.background = '#667eea';
                }
            };
            
            weaponBtn.onclick = () => {
                gameState.currentWeapon = weapon;
                updateHUD();
                saveGame();
                toggleInventory();
            };
            
            weaponList.appendChild(weaponBtn);
        }
    });
    
    inventoryUI.appendChild(weaponList);
    
    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close (Press I)';
    closeBtn.style.cssText = `
        margin-top: 20px;
        padding: 10px 20px;
        background: #888;
        color: #fff;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        width: 100%;
    `;
    closeBtn.onclick = toggleInventory;
    inventoryUI.appendChild(closeBtn);
    
    document.body.appendChild(inventoryUI);
}

// ===================================================================
// INITIALIZE
// ===================================================================

checkSaveExists();