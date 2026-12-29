// game.js - Oath of Radiance: Crusade in the Sands (聖光之誓：沙海遠征)
// Full Turn-based Pixel RPG Engine

class RPGGame {
    constructor() {
        this.player = {
            name: "希維爾·德·蒙米拉伊",
            title: "法蘭西王國聖殿女聖騎士 (Paladin of France)",
            origin: "法蘭西王國 (Kingdom of France)",
            gender: "女性 (Female)",
            height: "175 cm",
            hair: "燦爛金髮 (編織戰鬥長辮)",
            level: 1,
            exp: 0,
            maxExp: 100,
            gold: 150,
            hp: 260,
            maxHp: 260,
            faith: 100,
            maxFaith: 100,
            atk: 42,
            def: 26,
            holyPower: 35,
            critRate: 0.16,
            buffs: {
                shieldRounds: 0,
                atkBuffRounds: 0
            },
            skills: [
                {
                    id: "strike",
                    name: "光芒重斬 (Broadsword Strike)",
                    cost: 0,
                    faithGain: 15,
                    desc: "以法蘭西佩劍沉穩斬擊，獲得15點聖能。",
                    cooldown: 0,
                    currentCd: 0
                },
                {
                    id: "smite",
                    name: "十字神聖制裁 (Crusader Smite)",
                    cost: 25,
                    faithGain: 0,
                    desc: "將聖光凝聚於劍尖突刺，造成神聖破甲重創。",
                    cooldown: 1,
                    currentCd: 0
                },
                {
                    id: "aegis",
                    name: "鳶尾聖盾庇護 (Aegis of Faith)",
                    cost: 20,
                    faithGain: 0,
                    desc: "舉起鳶尾盾，獲得40%減傷與神聖反彈，持續2回合。",
                    cooldown: 3,
                    currentCd: 0
                },
                {
                    id: "prayer",
                    name: "法蘭西聖禱 (Prayer of Grace)",
                    cost: 35,
                    faithGain: 0,
                    desc: "祈求天主恩典，治癒40%最大生命值並淨化狀態。",
                    cooldown: 2,
                    currentCd: 0
                },
                {
                    id: "judgment",
                    name: "終極奧義·天罰 (Divine Judgment)",
                    cost: 70,
                    faithGain: 0,
                    desc: "呼喚金色天界巨劍貫穿大地，毀滅性範圍打擊！",
                    cooldown: 4,
                    currentCd: 0
                }
            ],
            items: [
                { id: "potion_hp", name: "耶路撒冷聖水", count: 4, type: "heal", value: 120, desc: "受祝福的聖水，恢復 120 點生命值。" },
                { id: "potion_faith", name: "先知聖油瓶", count: 3, type: "faith", value: 60, desc: "凝聚神聖信仰的香油，恢復 60 點聖能。" },
                { id: "spice_powder", name: "大馬士革火藥粉", count: 2, type: "bomb", value: 100, desc: "投擲西亞煉金火藥，對敵方造成 100 點火焰傷害。" }
            ],
            equipment: {
                weapon: "法蘭西王家佩劍「光輝之誓」 (+18 攻擊)",
                shield: "金鳶尾聖十字盾 (+12 防禦)",
                armor: "受祝福的聖殿白銀板甲 (+80 生命)",
                relic: "阿奎丹的埃莉諾王后十字聖牌 (+10% 聖光加成)"
            }
        };

        this.stages = [
            {
                id: 1,
                name: "第一關：安提阿荒原前哨",
                subName: "Outpost of Antioch - 1147 A.D.",
                bgKey: "drawAntioch",
                enemyKey: "saracenSprite",
                enemy: {
                    name: "撒拉遜游騎兵·阿卜杜勒",
                    title: "沙海輕刃巡邏手",
                    faction: "阿拉伯派系 (Saracen Nomad Skirmisher)",
                    hp: 190,
                    maxHp: 190,
                    atk: 26,
                    def: 12,
                    expReward: 60,
                    goldReward: 50,
                    spriteKey: "saracenSprite",
                    skills: ["大馬士革彎刀連斬", "揚沙遮目", "迅捷刺擊"]
                },
                introDialogue: "「法蘭西的異鄉騎士，這裡是大馬士革與安提阿的邊陲。把你們的十字旗收起來，這片沙漠不歡迎入侵者！」"
            },
            {
                id: 2,
                name: "第二關：死海荒漠古綠洲",
                subName: "Dead Sea Desert Oasis",
                bgKey: "drawOasis",
                enemyKey: "archerSprite",
                enemy: {
                    name: "貝都因暗影神射手·塔里克",
                    title: "熱風之鷹 (Hawk of Khamsin)",
                    faction: "阿拉伯派系 (Bedouin Nomad Sniper)",
                    hp: 260,
                    maxHp: 260,
                    atk: 36,
                    def: 16,
                    expReward: 90,
                    goldReward: 80,
                    spriteKey: "archerSprite",
                    skills: ["燃火角弓連射", "沙丘幻影步", "淬毒羽箭"]
                },
                introDialogue: "「烈日之下，重甲只會成為你們的鐵棺材。我的箭矢早已將綠洲的水源染成警戒之色！」"
            },
            {
                id: 3,
                name: "第三關：大馬士革巨石城門",
                subName: "Gates of Damascus - The Great Siege",
                bgKey: "drawDamascus",
                enemyKey: "mamlukSprite",
                enemy: {
                    name: "馬穆魯克禁衛巨刃長·法魯克",
                    title: "蘇丹的鐵壁金剛",
                    faction: "阿拉伯派系 (Mamluk Heavy Cataphract)",
                    hp: 440,
                    maxHp: 440,
                    atk: 45,
                    def: 28,
                    expReward: 150,
                    goldReward: 140,
                    spriteKey: "mamlukSprite",
                    skills: ["重盾震地猛擊", "大馬士革破甲斬", "蘇丹誓約鐵壁"]
                },
                introDialogue: "「我乃侍奉真主與大馬士革的馬穆魯克勇士！女聖騎士，展現妳所謂的法蘭西騎士道吧！」"
            },
            {
                id: 4,
                name: "第四關：荒漠金帳神秘聖所",
                subName: "Sanctuary of the Dervish",
                bgKey: "drawDamascus",
                enemyKey: "dervishSprite",
                enemy: {
                    name: "沙海苦行長老·哈基姆",
                    title: "蘇菲烈焰秘術宗師",
                    faction: "阿拉伯派系 (Desert Flame Sorcerer)",
                    hp: 400,
                    maxHp: 400,
                    atk: 54,
                    def: 20,
                    expReward: 200,
                    goldReward: 180,
                    spriteKey: "dervishSprite",
                    skills: ["狂砂熱浪風暴 (Khamsin)", "旋轉火炎輪", "沙漠靈魂之咒"]
                },
                introDialogue: "「十字軍的鐵蹄在流沙中只會消散。聆聽熱風的呢喃吧，聖殿的利刃也無法斬斷荒漠的真理！」"
            },
            {
                id: 5,
                name: "最終決戰：蘇丹金帳天命之殿",
                subName: "Citadel of the Golden Lion",
                bgKey: "drawCitadel",
                enemyKey: "bossSprite",
                enemy: {
                    name: "傳奇埃米爾·「黃金之獅」阿爾-馬里克",
                    title: "大馬士革統帥 / 塞爾柱蘇丹先鋒",
                    faction: "阿拉伯派系領袖 (Grand Emir)",
                    hp: 850,
                    maxHp: 850,
                    atk: 68,
                    def: 36,
                    expReward: 500,
                    goldReward: 600,
                    spriteKey: "bossSprite",
                    skills: ["雙月旋風斬 (Twin Crescent)", "黃金雄獅震吼", "大馬士革炎陽天誅", "蘇丹榮耀守護"]
                },
                introDialogue: "「金髮的法蘭西女騎士希維爾，我聽聞了妳沿途拯救平民與恪守榮譽的傳聞。這並非為了仇恨，而是為兩國戰士的尊嚴而戰！出劍吧！」"
            }
        ];

        this.currentStageIndex = 0;
        this.currentEnemy = null;
        this.isPlayerTurn = true;
        this.battleActive = false;
        this.particles = [];
        this.floatingTexts = [];
        this.canvas = null;
        this.ctx = null;
        this.animFrameId = null;

        this.init();
    }

    init() {
        this.setupDOM();
        this.setupCanvas();
        this.startStage(0);
        this.renderAll();
        this.animate();
        this.log("戰役啟動！第二次十字軍東征 (1147 A.D.)，法蘭西女聖騎士希維爾踏入黎凡特荒原。", "system");
    }

    setupDOM() {
        // Bind UI Buttons
        document.getElementById("btn-audio-toggle")?.addEventListener("click", () => {
            const isMuted = window.retroAudio.toggleMute();
            const btn = document.getElementById("btn-audio-toggle");
            btn.innerHTML = isMuted ? "🔇 音效關閉" : "🔊 復古音樂中";
            btn.classList.toggle("muted", isMuted);
        });

        document.getElementById("btn-crt-toggle")?.addEventListener("click", () => {
            document.body.classList.toggle("crt-effect");
            const btn = document.getElementById("btn-crt-toggle");
            btn.classList.toggle("active");
            btn.innerHTML = document.body.classList.contains("crt-effect") ? "📺 CRT: 開啟" : "📺 CRT: 關閉";
        });

        // Stage Selection / Map Modal
        document.getElementById("btn-map-toggle")?.addEventListener("click", () => {
            this.toggleMapModal(true);
        });
        document.getElementById("btn-close-map")?.addEventListener("click", () => {
            this.toggleMapModal(false);
        });

        // Hero Profile / Equipment Modal
        document.getElementById("btn-hero-modal")?.addEventListener("click", () => {
            this.toggleHeroModal(true);
        });
        document.getElementById("btn-close-hero")?.addEventListener("click", () => {
            this.toggleHeroModal(false);
        });

        // Action Buttons
        this.renderSkillButtons();
        this.renderItemButtons();

        // Dialogue Box Proceed
        document.getElementById("dialogue-proceed")?.addEventListener("click", () => {
            document.getElementById("dialogue-overlay").style.display = "none";
            window.retroAudio.startBGM();
        });
    }

    setupCanvas() {
        this.canvas = document.getElementById("battle-canvas");
        if (this.canvas) {
            this.ctx = this.canvas.getContext("2d");
            this.resizeCanvas();
            window.addEventListener("resize", () => this.resizeCanvas());
        }
    }

    resizeCanvas() {
        if (!this.canvas) return;
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width || 800;
        this.canvas.height = rect.height || 420;
    }

    startStage(index) {
        if (index >= this.stages.length) {
            index = 0;
        }
        this.currentStageIndex = index;
        const stage = this.stages[index];

        // Clone enemy object to avoid mutating template
        this.currentEnemy = JSON.parse(JSON.stringify(stage.enemy));
        this.isPlayerTurn = true;
        this.battleActive = true;
        this.player.buffs.shieldRounds = 0;
        this.player.buffs.atkBuffRounds = 0;

        // Reset skill cooldowns
        this.player.skills.forEach(s => s.currentCd = 0);

        // Update Stage UI
        document.getElementById("stage-title").innerText = stage.name;
        document.getElementById("stage-subtitle").innerText = stage.subName;

        // Render Enemy Sprite in Battle Arena
        const enemySpriteContainer = document.getElementById("enemy-sprite-container");
        if (enemySpriteContainer && window.PIXEL_DATA[stage.enemy.spriteKey]) {
            enemySpriteContainer.innerHTML = window.PIXEL_DATA[stage.enemy.spriteKey];
        }

        // Render Hero Sprite
        const heroSpriteContainer = document.getElementById("hero-sprite-container");
        if (heroSpriteContainer && window.PIXEL_DATA.heroSprite) {
            heroSpriteContainer.innerHTML = window.PIXEL_DATA.heroSprite;
        }

        // Show Dialogue
        this.showDialogue(stage.enemy.name, stage.introDialogue);

        this.renderAll();
        this.log(`進入關卡【${stage.name}】，遭遇阿拉伯強敵【${this.currentEnemy.name}】！`, "warning");
    }

    showDialogue(speaker, text) {
        const overlay = document.getElementById("dialogue-overlay");
        const speakerEl = document.getElementById("dialogue-speaker");
        const textEl = document.getElementById("dialogue-text");
        if (overlay && speakerEl && textEl) {
            speakerEl.innerText = speaker;
            textEl.innerText = text;
            overlay.style.display = "flex";
        }
    }

    renderAll() {
        this.renderPlayerStats();
        this.renderEnemyStats();
        this.renderSkillButtons();
        this.renderItemButtons();
        this.renderMapList();
    }

    renderPlayerStats() {
        document.getElementById("hero-name").innerText = this.player.name;
        document.getElementById("hero-title").innerText = this.player.title;
        document.getElementById("hero-lvl").innerText = `LV.${this.player.level}`;
        document.getElementById("hero-gold").innerText = `${this.player.gold} 第納爾金幣`;

        // HP Bar
        const hpPercent = Math.max(0, Math.min(100, (this.player.hp / this.player.maxHp) * 100));
        document.getElementById("hero-hp-bar").style.width = `${hpPercent}%`;
        document.getElementById("hero-hp-text").innerText = `${this.player.hp} / ${this.player.maxHp}`;

        // Faith (FP) Bar
        const faithPercent = Math.max(0, Math.min(100, (this.player.faith / this.player.maxFaith) * 100));
        document.getElementById("hero-faith-bar").style.width = `${faithPercent}%`;
        document.getElementById("hero-faith-text").innerText = `${this.player.faith} / ${this.player.maxFaith}`;

        // EXP Bar
        const expPercent = Math.max(0, Math.min(100, (this.player.exp / this.player.maxExp) * 100));
        document.getElementById("hero-exp-bar").style.width = `${expPercent}%`;
        document.getElementById("hero-exp-text").innerText = `EXP: ${this.player.exp} / ${this.player.maxExp}`;

        // Buff Indicators
        const buffContainer = document.getElementById("hero-buffs");
        if (buffContainer) {
            buffContainer.innerHTML = "";
            if (this.player.buffs.shieldRounds > 0) {
                buffContainer.innerHTML += `<span class="buff-badge holy">🛡️ 鳶尾聖盾 (${this.player.buffs.shieldRounds}回)</span>`;
            }
            if (this.player.hp <= this.player.maxHp * 0.3) {
                buffContainer.innerHTML += `<span class="buff-badge fire">⚔️ 聖戰決意 (+50% 暴擊)</span>`;
            }
        }
    }

    renderEnemyStats() {
        if (!this.currentEnemy) return;
        document.getElementById("enemy-name").innerText = this.currentEnemy.name;
        document.getElementById("enemy-title").innerText = this.currentEnemy.title;
        document.getElementById("enemy-faction").innerText = this.currentEnemy.faction;

        const hpPercent = Math.max(0, Math.min(100, (this.currentEnemy.hp / this.currentEnemy.maxHp) * 100));
        document.getElementById("enemy-hp-bar").style.width = `${hpPercent}%`;
        document.getElementById("enemy-hp-text").innerText = `${this.currentEnemy.hp} / ${this.currentEnemy.maxHp}`;
    }

    renderSkillButtons() {
        const container = document.getElementById("skills-container");
        if (!container) return;
        container.innerHTML = "";

        this.player.skills.forEach(skill => {
            const btn = document.createElement("button");
            btn.className = "action-btn skill-btn";
            const canAfford = this.player.faith >= skill.cost;
            const isReady = skill.currentCd === 0;

            if (!canAfford || !isReady || !this.isPlayerTurn || !this.battleActive) {
                btn.disabled = true;
            }

            let badgeHtml = skill.cost > 0 ? `<span class="cost-tag">${skill.cost} FP</span>` : `<span class="gain-tag">+${skill.faithGain} FP</span>`;
            let cdHtml = skill.currentCd > 0 ? `<span class="cd-tag">冷卻 ${skill.currentCd} 回</span>` : "";

            btn.innerHTML = `
                <div class="skill-head">
                    <span class="skill-name">${skill.name}</span>
                    ${badgeHtml}
                </div>
                <div class="skill-desc">${skill.desc}</div>
                ${cdHtml}
            `;

            btn.addEventListener("click", () => {
                this.executePlayerSkill(skill);
            });

            container.appendChild(btn);
        });
    }

    renderItemButtons() {
        const container = document.getElementById("items-container");
        if (!container) return;
        container.innerHTML = "";

        this.player.items.forEach(item => {
            const btn = document.createElement("button");
            btn.className = "action-btn item-btn";
            if (item.count <= 0 || !this.isPlayerTurn || !this.battleActive) {
                btn.disabled = true;
            }

            btn.innerHTML = `
                <div class="item-head">
                    <span class="item-name">${item.name}</span>
                    <span class="item-count">x${item.count}</span>
                </div>
                <div class="item-desc">${item.desc}</div>
            `;

            btn.addEventListener("click", () => {
                this.useItem(item);
            });

            container.appendChild(btn);
        });
    }

    renderMapList() {
        const list = document.getElementById("map-stage-list");
        if (!list) return;
        list.innerHTML = "";

        this.stages.forEach((stg, idx) => {
            const card = document.createElement("div");
            card.className = `stage-card ${idx === this.currentStageIndex ? "active" : ""}`;
            card.innerHTML = `
                <div class="stage-card-title">${stg.name}</div>
                <div class="stage-card-enemy">敵軍領兵：${stg.enemy.name} (${stg.enemy.title})</div>
                <button class="stage-select-btn">${idx === this.currentStageIndex ? "戰鬥進行中" : "出征挑戰"}</button>
            `;

            card.querySelector(".stage-select-btn").addEventListener("click", () => {
                this.startStage(idx);
                this.toggleMapModal(false);
            });

            list.appendChild(card);
        });
    }

    toggleMapModal(show) {
        const modal = document.getElementById("map-modal");
        if (modal) modal.style.display = show ? "flex" : "none";
    }

    toggleHeroModal(show) {
        const modal = document.getElementById("hero-modal");
        if (!modal) return;
        modal.style.display = show ? "flex" : "none";
        if (show) {
            document.getElementById("modal-hero-lvl").innerText = this.player.level;
            document.getElementById("modal-hero-hp").innerText = `${this.player.maxHp}`;
            document.getElementById("modal-hero-faith").innerText = `${this.player.maxFaith}`;
            document.getElementById("modal-hero-atk").innerText = `${this.player.atk}`;
            document.getElementById("modal-hero-def").innerText = `${this.player.def}`;
            document.getElementById("modal-hero-holy").innerText = `${this.player.holyPower}`;
            document.getElementById("modal-hero-crit").innerText = `${Math.round(this.player.critRate * 100)}%`;

            document.getElementById("modal-weapon").innerText = this.player.equipment.weapon;
            document.getElementById("modal-shield").innerText = this.player.equipment.shield;
            document.getElementById("modal-armor").innerText = this.player.equipment.armor;
            document.getElementById("modal-relic").innerText = this.player.equipment.relic;
        }
    }

    // Player Actions
    executePlayerSkill(skill) {
        if (!this.isPlayerTurn || !this.battleActive) return;

        // Deduct cost and apply CD
        this.player.faith -= skill.cost;
        if (skill.faithGain > 0) {
            this.player.faith = Math.min(this.player.maxFaith, this.player.faith + skill.faithGain);
        }
        skill.currentCd = skill.cooldown;

        // Animations & Sound
        const heroElem = document.getElementById("hero-sprite-container");
        heroElem.classList.add("anim-attack-right");
        setTimeout(() => heroElem.classList.remove("anim-attack-right"), 400);

        let isCrit = Math.random() < (this.player.hp <= this.player.maxHp * 0.3 ? this.player.critRate + 0.35 : this.player.critRate);
        let critMultiplier = isCrit ? 1.75 : 1.0;

        if (skill.id === "strike") {
            window.retroAudio.playSlash();
            let baseDamage = Math.floor((this.player.atk * 1.05 - this.currentEnemy.def * 0.4) * critMultiplier);
            baseDamage = Math.max(15, baseDamage);
            this.dealDamageToEnemy(baseDamage, isCrit ? "CRIT!" : "SLASH!");
            this.createSlashParticles(false);
            this.log(`希維爾揮動法蘭西雙手佩劍，對【${this.currentEnemy.name}】造成 ${baseDamage} 點斬擊傷害！${isCrit ? "（暴擊！）" : ""}`);
        } 
        else if (skill.id === "smite") {
            window.retroAudio.playHolySmite();
            let holyBonus = this.player.holyPower * 1.5;
            let baseDamage = Math.floor((this.player.atk * 1.5 + holyBonus - this.currentEnemy.def * 0.2) * critMultiplier);
            baseDamage = Math.max(30, baseDamage);
            this.dealDamageToEnemy(baseDamage, isCrit ? "HOLY CRIT!" : "HOLY SMITE!");
            this.createHolyBurstParticles();
            this.triggerScreenShake();
            this.log(`✨ 希維爾喚起聖光制裁，純白耀光直刺敵陣，對【${this.currentEnemy.name}】造成 ${baseDamage} 點神聖破甲重創！`);
        }
        else if (skill.id === "aegis") {
            window.retroAudio.playShield();
            this.player.buffs.shieldRounds = 3;
            this.createShieldParticles();
            this.addFloatingText(this.canvas.width * 0.25, this.canvas.height * 0.45, "AEGIS OF FAITH!", "#38bdf8");
            this.log(`🛡️ 希維爾舉起金鳶尾聖盾！獲得 40% 減傷護盾與神聖威壓，持續 2 回合。`);
        }
        else if (skill.id === "prayer") {
            window.retroAudio.playHeal();
            let healAmt = Math.floor(this.player.maxHp * 0.42);
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmt);
            this.createHealParticles();
            this.addFloatingText(this.canvas.width * 0.25, this.canvas.height * 0.45, `+${healAmt} HP`, "#4ade80");
            this.log(`🌿 希維爾低誦法蘭西神聖禱言，天界金光沐浴周身，恢復了 ${healAmt} 點生命值！`);
        }
        else if (skill.id === "judgment") {
            window.retroAudio.playJudgment();
            let baseDamage = Math.floor((this.player.atk * 2.6 + this.player.holyPower * 2.8) * critMultiplier);
            this.dealDamageToEnemy(baseDamage, "DIVINE JUDGMENT!!");
            this.createUltimateParticles();
            this.triggerScreenShake(true);
            this.log(`⚡【天罰降臨】空中浮現巨大的金色巨劍虛影，帶著天堂號角直擊大地！對【${this.currentEnemy.name}】造成毀滅性的 ${baseDamage} 點極限神聖爆發！`);
        }

        this.renderAll();

        // Check enemy death
        if (this.currentEnemy.hp <= 0) {
            this.handleVictory();
            return;
        }

        // Pass to Enemy Turn
        this.endPlayerTurn();
    }

    useItem(item) {
        if (!this.isPlayerTurn || !this.battleActive || item.count <= 0) return;
        item.count--;

        if (item.type === "heal") {
            window.retroAudio.playHeal();
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + item.value);
            this.addFloatingText(this.canvas.width * 0.25, this.canvas.height * 0.45, `+${item.value} HP`, "#4ade80");
            this.createHealParticles();
            this.log(`希維爾飲下【${item.name}】，精神振奮，恢復 ${item.value} 點生命值！`);
        } else if (item.type === "faith") {
            window.retroAudio.playShield();
            this.player.faith = Math.min(this.player.maxFaith, this.player.faith + item.value);
            this.addFloatingText(this.canvas.width * 0.25, this.canvas.height * 0.45, `+${item.value} FP`, "#38bdf8");
            this.log(`希維爾塗抹【${item.name}】，聖殿信仰重燃，恢復 ${item.value} 點聖能！`);
        } else if (item.type === "bomb") {
            window.retroAudio.playEnemyAttack();
            this.dealDamageToEnemy(item.value, "EXPLOSION!");
            this.createFireParticles();
            this.triggerScreenShake();
            this.log(`希維爾投擲出東方煉金【${item.name}】，劇烈爆炸對【${this.currentEnemy.name}】造成 ${item.value} 點烈火灼傷！`);
        }

        this.renderAll();

        if (this.currentEnemy.hp <= 0) {
            this.handleVictory();
            return;
        }

        this.endPlayerTurn();
    }

    dealDamageToEnemy(amount, label) {
        this.currentEnemy.hp = Math.max(0, this.currentEnemy.hp - amount);
        const enemyElem = document.getElementById("enemy-sprite-container");
        enemyElem.classList.add("anim-hit");
        setTimeout(() => enemyElem.classList.remove("anim-hit"), 350);

        this.addFloatingText(this.canvas.width * 0.75, this.canvas.height * 0.4, `-${amount} ${label}`, "#f87171");
    }

    endPlayerTurn() {
        this.isPlayerTurn = false;
        this.renderAll();

        // Reduce cooldowns
        this.player.skills.forEach(s => {
            if (s.currentCd > 0) s.currentCd--;
        });

        // Enemy turn delayed for rhythm
        setTimeout(() => {
            if (this.battleActive && this.currentEnemy.hp > 0) {
                this.executeEnemyTurn();
            }
        }, 900);
    }

    executeEnemyTurn() {
        if (!this.battleActive) return;

        const enemyElem = document.getElementById("enemy-sprite-container");
        enemyElem.classList.add("anim-attack-left");
        setTimeout(() => enemyElem.classList.remove("anim-attack-left"), 400);

        // Pick random skill
        const skillList = this.currentEnemy.skills;
        const chosenSkill = skillList[Math.floor(Math.random() * skillList.length)];

        window.retroAudio.playEnemyAttack();

        let baseDamage = Math.floor(this.currentEnemy.atk * (0.9 + Math.random() * 0.35) - this.player.def * 0.35);
        baseDamage = Math.max(12, baseDamage);

        // Check player shield buff
        if (this.player.buffs.shieldRounds > 0) {
            baseDamage = Math.floor(baseDamage * 0.55);
            this.player.buffs.shieldRounds--;
            this.addFloatingText(this.canvas.width * 0.25, this.canvas.height * 0.4, "BLOCKED -45%!", "#38bdf8");
            this.log(`🛡️ 鳶尾聖盾化解了大量衝擊！`);
        }

        this.player.hp = Math.max(0, this.player.hp - baseDamage);

        const heroElem = document.getElementById("hero-sprite-container");
        heroElem.classList.add("anim-hit");
        setTimeout(() => heroElem.classList.remove("anim-hit"), 350);

        this.triggerScreenShake();
        this.addFloatingText(this.canvas.width * 0.25, this.canvas.height * 0.4, `-${baseDamage}`, "#fb7185");
        this.log(`【${this.currentEnemy.name}】施展【${chosenSkill}】，對希維爾造成 ${baseDamage} 點沙漠武技傷害！`, "enemy");

        this.renderAll();

        // Check player death
        if (this.player.hp <= 0) {
            this.handleDefeat();
            return;
        }

        // Return turn to player
        this.isPlayerTurn = true;
        this.renderAll();
    }

    handleVictory() {
        this.battleActive = false;
        window.retroAudio.playVictory();
        this.triggerScreenShake();

        const expGained = this.currentEnemy.expReward;
        const goldGained = this.currentEnemy.goldReward;
        this.player.exp += expGained;
        this.player.gold += goldGained;

        this.log(`🏆 勝利！擊潰了【${this.currentEnemy.name}】！獲得 ${expGained} 經驗值與 ${goldGained} 第納爾金幣！`, "success");

        // Check Level Up
        if (this.player.exp >= this.player.maxExp) {
            this.levelUp();
        }

        // Show Victory Overlay
        const overlay = document.getElementById("dialogue-overlay");
        const speakerEl = document.getElementById("dialogue-speaker");
        const textEl = document.getElementById("dialogue-text");
        if (overlay && speakerEl && textEl) {
            speakerEl.innerText = "戰役大捷 (Crusade Triumph)";
            textEl.innerText = `法蘭西女聖騎士希維爾以高超的劍術與信仰贏得了這場交鋒！敵軍將領向妳的騎士道致敬退去。\n獲得：${expGained} 經驗、${goldGained} 金幣。\n點擊確認進入下一處征程！`;
            overlay.style.display = "flex";

            // Next button triggers next stage
            const proceedBtn = document.getElementById("dialogue-proceed");
            const nextStageHandler = () => {
                proceedBtn.removeEventListener("click", nextStageHandler);
                overlay.style.display = "none";
                let nextIdx = (this.currentStageIndex + 1) % this.stages.length;
                this.startStage(nextIdx);
            };
            proceedBtn.addEventListener("click", nextStageHandler, { once: true });
        }
    }

    levelUp() {
        this.player.level++;
        this.player.exp -= this.player.maxExp;
        this.player.maxExp = Math.floor(this.player.maxExp * 1.5);
        this.player.maxHp += 35;
        this.player.hp = this.player.maxHp;
        this.player.maxFaith += 15;
        this.player.faith = this.player.maxFaith;
        this.player.atk += 7;
        this.player.def += 5;
        this.player.holyPower += 6;

        this.addFloatingText(this.canvas.width * 0.5, this.canvas.height * 0.3, "LEVEL UP! LV." + this.player.level, "#fbbf24");
        this.log(`🌟 聖光照耀！希維爾晉升為 LV.${this.player.level}！生命值、聖能與各項戰鬥屬性大幅提升！`, "success");
    }

    handleDefeat() {
        this.battleActive = false;
        window.retroAudio.playDefeat();
        this.log(`希維爾受傷倒在荒漠之中... 法蘭西聖殿護衛隊及時將妳救回營地。`, "system");

        const overlay = document.getElementById("dialogue-overlay");
        const speakerEl = document.getElementById("dialogue-speaker");
        const textEl = document.getElementById("dialogue-text");
        if (overlay && speakerEl && textEl) {
            speakerEl.innerText = "十字軍營帳救援 (Camp Sanctuary)";
            textEl.innerText = `妳在沙漠的激戰中耗盡體力，法蘭西戰友將妳救回後方。飲用聖泉後，妳重拾「光輝之誓」佩劍準備再度挑戰！`;
            overlay.style.display = "flex";

            const proceedBtn = document.getElementById("dialogue-proceed");
            const reviveHandler = () => {
                proceedBtn.removeEventListener("click", reviveHandler);
                overlay.style.display = "none";
                this.player.hp = this.player.maxHp;
                this.player.faith = this.player.maxFaith;
                this.startStage(this.currentStageIndex);
            };
            proceedBtn.addEventListener("click", reviveHandler, { once: true });
        }
    }

    // Canvas Particles & Floating Combat Text Animation Loop
    addFloatingText(x, y, text, color) {
        this.floatingTexts.push({
            x: x + (Math.random() * 30 - 15),
            y: y,
            text: text,
            color: color || "#ffffff",
            life: 1.0,
            vy: -1.4
        });
    }

    createSlashParticles(isEnemy) {
        const cx = isEnemy ? this.canvas.width * 0.25 : this.canvas.width * 0.75;
        const cy = this.canvas.height * 0.45;
        for (let i = 0; i < 18; i++) {
            this.particles.push({
                x: cx,
                y: cy,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                color: '#e2e8f0',
                size: 3 + Math.random() * 3,
                life: 1.0
            });
        }
    }

    createHolyBurstParticles() {
        const cx = this.canvas.width * 0.75;
        const cy = this.canvas.height * 0.45;
        for (let i = 0; i < 35; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 7;
            this.particles.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color: Math.random() > 0.5 ? '#fde047' : '#ffffff',
                size: 3 + Math.random() * 4,
                life: 1.0
            });
        }
    }

    createShieldParticles() {
        const cx = this.canvas.width * 0.25;
        const cy = this.canvas.height * 0.45;
        for (let i = 0; i < 24; i++) {
            this.particles.push({
                x: cx + (Math.random() - 0.5) * 40,
                y: cy + (Math.random() - 0.5) * 60,
                vx: (Math.random() - 0.5) * 2,
                vy: -Math.random() * 3,
                color: '#38bdf8',
                size: 3,
                life: 1.0
            });
        }
    }

    createHealParticles() {
        const cx = this.canvas.width * 0.25;
        const cy = this.canvas.height * 0.45;
        for (let i = 0; i < 28; i++) {
            this.particles.push({
                x: cx + (Math.random() - 0.5) * 40,
                y: cy + (Math.random() - 0.5) * 50,
                vx: (Math.random() - 0.5) * 2,
                vy: -2 - Math.random() * 3,
                color: '#4ade80',
                size: 3 + Math.random() * 2,
                life: 1.0
            });
        }
    }

    createFireParticles() {
        const cx = this.canvas.width * 0.75;
        const cy = this.canvas.height * 0.45;
        for (let i = 0; i < 30; i++) {
            this.particles.push({
                x: cx,
                y: cy,
                vx: (Math.random() - 0.5) * 6,
                vy: -Math.random() * 6,
                color: Math.random() > 0.5 ? '#f97316' : '#ef4444',
                size: 4 + Math.random() * 3,
                life: 1.0
            });
        }
    }

    createUltimateParticles() {
        for (let i = 0; i < 60; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: 0,
                vx: (Math.random() - 0.5) * 3,
                vy: 5 + Math.random() * 9,
                color: '#facc15',
                size: 4,
                life: 1.2
            });
        }
    }

    triggerScreenShake(isHeavy = false) {
        const arena = document.getElementById("battle-arena");
        if (!arena) return;
        arena.classList.add(isHeavy ? "shake-heavy" : "shake-light");
        setTimeout(() => {
            arena.classList.remove("shake-heavy", "shake-light");
        }, 400);
    }

    animate() {
        if (this.ctx && this.canvas) {
            const w = this.canvas.width;
            const h = this.canvas.height;

            // Draw Background based on current stage
            const stage = this.stages[this.currentStageIndex];
            if (stage && window.BACKGROUND_RENDERERS[stage.bgKey]) {
                window.BACKGROUND_RENDERERS[stage.bgKey](this.ctx, w, h);
            } else {
                this.ctx.fillStyle = "#1e293b";
                this.ctx.fillRect(0, 0, w, h);
            }

            // Update & Draw Particles
            for (let i = this.particles.length - 1; i >= 0; i--) {
                const p = this.particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.025;

                if (p.life <= 0) {
                    this.particles.splice(i, 1);
                    continue;
                }

                this.ctx.fillStyle = p.color;
                this.ctx.globalAlpha = p.life;
                this.ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
            }
            this.ctx.globalAlpha = 1.0;

            // Update & Draw Floating Texts
            for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
                const ft = this.floatingTexts[i];
                ft.y += ft.vy;
                ft.life -= 0.02;

                if (ft.life <= 0) {
                    this.floatingTexts.splice(i, 1);
                    continue;
                }

                this.ctx.font = "bold 16px 'Press Start 2P', monospace, sans-serif";
                this.ctx.fillStyle = "#000000";
                this.ctx.globalAlpha = ft.life;
                this.ctx.fillText(ft.text, ft.x + 2, ft.y + 2);
                this.ctx.fillStyle = ft.color;
                this.ctx.fillText(ft.text, ft.x, ft.y);
            }
            this.ctx.globalAlpha = 1.0;
        }

        this.animFrameId = requestAnimationFrame(() => this.animate());
    }

    log(msg, type = "normal") {
        const logBox = document.getElementById("battle-logs");
        if (!logBox) return;
        const entry = document.createElement("div");
        entry.className = `log-line log-${type}`;
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        entry.innerHTML = `<span class="log-time">[${time}]</span> ${msg}`;
        logBox.appendChild(entry);
        logBox.scrollTop = logBox.scrollHeight;
    }
}

// Start Game on Page Load
window.addEventListener("DOMContentLoaded", () => {
    window.game = new RPGGame();
});
