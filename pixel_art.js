// pixel_art.js - High-detail Pixel Art Sprites, Avatars, and Battle Scene Renderers

const PIXEL_DATA = {
    // Heroine Battle Sprite (175cm French Blonde Paladin with Fleur-de-lis & Holy Blade)
    heroSprite: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <!-- Holy Aura Glow -->
        <rect x="20" y="4" width="24" height="26" fill="#fef08a" opacity="0.3"/>
        <rect x="22" y="2" width="20" height="30" fill="#fef08a" opacity="0.4"/>
        <rect x="24" y="0" width="16" height="34" fill="#ffffff" opacity="0.5"/>

        <!-- Blonde Hair (Braided Ponytail & Flowing Gold Locks) -->
        <rect x="26" y="8" width="12" height="4" fill="#eab308"/>
        <rect x="24" y="10" width="16" height="12" fill="#facc15"/>
        <rect x="22" y="12" width="4" height="12" fill="#ca8a04"/>
        <rect x="38" y="12" width="4" height="14" fill="#ca8a04"/>
        <rect x="20" y="16" width="3" height="14" fill="#eab308"/>
        <!-- Braided Ponytail down back -->
        <rect x="18" y="20" width="4" height="6" fill="#ca8a04"/>
        <rect x="16" y="25" width="4" height="6" fill="#eab308"/>
        <rect x="18" y="30" width="3" height="5" fill="#a16207"/>

        <!-- Face & Pale European Tone -->
        <rect x="26" y="12" width="12" height="10" fill="#fed7aa"/>
        <rect x="28" y="14" width="2" height="3" fill="#0284c7"/> <!-- Piercing Blue Eyes -->
        <rect x="34" y="14" width="2" height="3" fill="#0284c7"/>
        <rect x="30" y="19" width="4" height="2" fill="#f43f5e"/> <!-- Lip -->

        <!-- Silver Chainmail Coif & Neck Guard -->
        <rect x="24" y="22" width="16" height="4" fill="#94a3b8"/>
        <rect x="26" y="23" width="12" height="2" fill="#cbd5e1"/>

        <!-- Torso: Silver Breastplate with French Blue Tabard & Golden Fleur-de-lis -->
        <rect x="20" y="26" width="24" height="18" fill="#1e3a8a"/> <!-- French Royal Blue -->
        <rect x="22" y="26" width="20" height="16" fill="#2563eb"/>
        <!-- Fleur-de-lis Cross in Center -->
        <rect x="31" y="28" width="2" height="12" fill="#fbbf24"/>
        <rect x="27" y="32" width="10" height="2" fill="#fbbf24"/>
        <rect x="29" y="30" width="6" height="2" fill="#fef08a"/>
        <rect x="30" y="36" width="4" height="2" fill="#fef08a"/>

        <!-- Steel Pauldrons (Shoulder Guards) -->
        <rect x="16" y="26" width="5" height="7" fill="#cbd5e1"/>
        <rect x="15" y="27" width="2" height="5" fill="#64748b"/>
        <rect x="43" y="26" width="5" height="7" fill="#cbd5e1"/>
        <rect x="47" y="27" width="2" height="5" fill="#64748b"/>

        <!-- Left Arm: Holy Crusader Shield (Kite Shield with Red Cross & Fleur-de-lis) -->
        <rect x="10" y="28" width="10" height="18" fill="#e2e8f0"/>
        <rect x="12" y="30" width="6" height="14" fill="#ffffff"/>
        <rect x="14" y="30" width="2" height="14" fill="#dc2626"/> <!-- Cross -->
        <rect x="11" y="35" width="8" height="2" fill="#dc2626"/>
        <rect x="11" y="46" width="8" height="4" fill="#cbd5e1"/>
        <rect x="13" y="50" width="4" height="3" fill="#94a3b8"/>

        <!-- Right Arm: Radiant Greatsword "Clarent de Lumière" -->
        <rect x="44" y="32" width="4" height="8" fill="#cbd5e1"/>
        <rect x="47" y="37" width="3" height="3" fill="#78350f"/> <!-- Hilt -->
        <rect x="45" y="35" width="8" height="2" fill="#fbbf24"/> <!-- Guard -->
        <rect x="48" y="10" width="3" height="25" fill="#f8fafc"/> <!-- Blade -->
        <rect x="49" y="8" width="1" height="27" fill="#38bdf8"/>  <!-- Holy core glow -->
        <rect x="49" y="6" width="1" height="3" fill="#ffffff"/>   <!-- Tip shine -->

        <!-- Steel Faulds, Greaves & Sabatons (Legs - 175cm tall proportion) -->
        <rect x="22" y="44" width="20" height="4" fill="#64748b"/>
        <!-- Left Leg -->
        <rect x="24" y="48" width="6" height="12" fill="#94a3b8"/>
        <rect x="25" y="49" width="3" height="10" fill="#e2e8f0"/>
        <rect x="23" y="60" width="8" height="4" fill="#475569"/> <!-- Sabaton -->
        <!-- Right Leg -->
        <rect x="34" y="48" width="6" height="12" fill="#94a3b8"/>
        <rect x="36" y="49" width="3" height="10" fill="#e2e8f0"/>
        <rect x="33" y="60" width="8" height="4" fill="#475569"/>
    </svg>`,

    // Enemy 1: 撒拉遜游騎兵 (Saracen Skirmisher)
    saracenSprite: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <!-- Desert Turban & Veil (Emerald Green & Gold) -->
        <rect x="24" y="6" width="16" height="6" fill="#047857"/>
        <rect x="22" y="10" width="20" height="5" fill="#10b981"/>
        <rect x="28" y="4" width="8" height="4" fill="#fbbf24"/> <!-- Golden crest -->
        <rect x="22" y="15" width="20" height="10" fill="#065f46"/> <!-- Face veil covering mouth -->
        
        <!-- Fierce Eyes -->
        <rect x="26" y="14" width="12" height="3" fill="#d97706"/> <!-- Olive skin -->
        <rect x="28" y="14" width="3" height="2" fill="#1c1917"/> <!-- Sharp eyes -->
        <rect x="35" y="14" width="3" height="2" fill="#1c1917"/>

        <!-- Tunic & Bronze Ringmail Armor -->
        <rect x="20" y="24" width="24" height="20" fill="#b45309"/> <!-- Ochre tunic -->
        <rect x="24" y="25" width="16" height="16" fill="#d97706"/>
        <rect x="26" y="27" width="12" height="12" fill="#78350f"/> <!-- Mail texture -->
        <rect x="22" y="40" width="20" height="4" fill="#047857"/>  <!-- Sash belt -->

        <!-- Left Arm: Damascus Scimitar (Curved Blade) -->
        <rect x="8" y="26" width="10" height="4" fill="#b45309"/>
        <rect x="8" y="30" width="3" height="3" fill="#fbbf24"/>   <!-- Hilt -->
        <!-- Curved Blade -->
        <rect x="6" y="18" width="3" height="12" fill="#cbd5e1"/>
        <rect x="4" y="14" width="4" height="6" fill="#e2e8f0"/>
        <rect x="3" y="10" width="3" height="6" fill="#f8fafc"/>
        <rect x="5" y="7" width="2" height="4" fill="#38bdf8"/>   <!-- Sharp glint -->

        <!-- Right Arm: Round Buckler Shield -->
        <rect x="44" y="28" width="12" height="12" fill="#b45309"/>
        <rect x="46" y="30" width="8" height="8" fill="#fbbf24"/>
        <rect x="49" y="33" width="2" height="2" fill="#1e293b"/> <!-- Center boss -->

        <!-- Legs: Desert Trousers & Soft Leather Boots -->
        <rect x="24" y="44" width="6" height="14" fill="#78350f"/>
        <rect x="34" y="44" width="6" height="14" fill="#78350f"/>
        <rect x="23" y="58" width="8" height="4" fill="#451a03"/>
        <rect x="33" y="58" width="8" height="4" fill="#451a03"/>
    </svg>`,

    // Enemy 2: 貝都因暗影神射手 (Bedouin Nomad Archer)
    archerSprite: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <!-- Desert Keffiyeh Scarf with Agal Rope -->
        <rect x="24" y="6" width="16" height="3" fill="#18181b"/> <!-- Black Agal band -->
        <rect x="22" y="9" width="20" height="8" fill="#fef3c7"/> <!-- Flowing sand keffiyeh -->
        <rect x="20" y="17" width="24" height="8" fill="#d97706"/> <!-- Face mask -->

        <!-- Desert Falcon Eyes -->
        <rect x="25" y="14" width="4" height="2" fill="#451a03"/>
        <rect x="35" y="14" width="4" height="2" fill="#451a03"/>

        <!-- Archer Leather Vest & Quiver on back -->
        <rect x="22" y="25" width="20" height="18" fill="#92400e"/>
        <rect x="18" y="20" width="5" height="16" fill="#78350f"/> <!-- Quiver -->
        <rect x="17" y="16" width="2" height="4" fill="#f1f5f9"/> <!-- Arrow Feathers -->
        <rect x="19" y="14" width="2" height="6" fill="#f1f5f9"/>
        <rect x="21" y="17" width="2" height="3" fill="#dc2626"/>

        <!-- Composite Recurve Horn Bow -->
        <rect x="46" y="12" width="3" height="6" fill="#451a03"/>
        <rect x="49" y="18" width="3" height="14" fill="#78350f"/>
        <rect x="49" y="32" width="3" height="14" fill="#78350f"/>
        <rect x="46" y="46" width="3" height="6" fill="#451a03"/>
        <!-- Bowstring -->
        <rect x="44" y="14" width="1" height="36" fill="#e2e8f0"/>
        <!-- Nocked Arrow with Flame Tip -->
        <rect x="30" y="31" width="16" height="2" fill="#94a3b8"/>
        <rect x="26" y="30" width="4" height="4" fill="#f97316"/> <!-- Burning Arrow -->

        <!-- Agile Desert Boots -->
        <rect x="24" y="43" width="6" height="15" fill="#b45309"/>
        <rect x="34" y="43" width="6" height="15" fill="#b45309"/>
        <rect x="22" y="58" width="8" height="4" fill="#292524"/>
        <rect x="34" y="58" width="8" height="4" fill="#292524"/>
    </svg>`,

    // Enemy 3: 馬穆魯克精銳巨盾鐵衛 (Mamluk Heavy Guard)
    mamlukSprite: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <!-- Conical Steel Spired Turban Helmet -->
        <rect x="30" y="2" width="4" height="5" fill="#fbbf24"/> <!-- Golden spike tip -->
        <rect x="26" y="7" width="12" height="6" fill="#64748b"/>
        <rect x="24" y="13" width="16" height="4" fill="#475569"/>
        <!-- Mail Ventail (Facial Iron Veil) -->
        <rect x="24" y="17" width="16" height="8" fill="#334155"/>
        <rect x="27" y="18" width="3" height="2" fill="#facc15"/> <!-- Glowing defiant eye -->
        <rect x="34" y="18" width="3" height="2" fill="#facc15"/>

        <!-- Massive Iron Plate Torso & Crimson Tabard -->
        <rect x="18" y="25" width="28" height="20" fill="#dc2626"/> <!-- Crimson coat -->
        <rect x="22" y="26" width="20" height="16" fill="#475569"/> <!-- Steel plate -->
        <rect x="26" y="28" width="12" height="10" fill="#fbbf24"/> <!-- Royal Islamic Crest -->

        <!-- Huge Damascus Tower Shield (Front Defense) -->
        <rect x="4" y="22" width="18" height="26" fill="#1e293b"/>
        <rect x="6" y="24" width="14" height="22" fill="#b45309"/>
        <rect x="8" y="26" width="10" height="18" fill="#fbbf24"/>
        <rect x="11" y="32" width="4" height="6" fill="#dc2626"/> <!-- Emir crest -->

        <!-- Heavy Crescent Battle Axe / Scimitar -->
        <rect x="46" y="10" width="3" height="38" fill="#78350f"/> <!-- Shaft -->
        <rect x="49" y="8" width="10" height="14" fill="#94a3b8"/> <!-- Heavy iron axe blade -->
        <rect x="55" y="10" width="3" height="10" fill="#e2e8f0"/>
        <rect x="48" y="6" width="4" height="3" fill="#fbbf24"/>

        <!-- Armored Leg Greaves -->
        <rect x="22" y="45" width="8" height="15" fill="#334155"/>
        <rect x="34" y="45" width="8" height="15" fill="#334155"/>
        <rect x="20" y="60" width="11" height="4" fill="#0f172a"/>
        <rect x="33" y="60" width="11" height="4" fill="#0f172a"/>
    </svg>`,

    // Enemy 4: 荒漠苦行僧·火焰術士 (Desert Dervish / Sorcerer)
    dervishSprite: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <!-- High Whirling Dervish Hat (Sikke) -->
        <rect x="27" y="2" width="10" height="12" fill="#78350f"/>
        <rect x="26" y="14" width="12" height="4" fill="#b45309"/>
        <!-- Mystic Face & White Flowing Beard -->
        <rect x="26" y="18" width="12" height="6" fill="#d97706"/>
        <rect x="28" y="19" width="2" height="2" fill="#38bdf8"/> <!-- Mystic blue eyes -->
        <rect x="34" y="19" width="2" height="2" fill="#38bdf8"/>
        <rect x="25" y="23" width="14" height="8" fill="#f8fafc"/> <!-- Long beard -->

        <!-- Whirling Silk Robes with Mystic Arabesque Glyphs -->
        <rect x="20" y="30" width="24" height="18" fill="#0f766e"/> <!-- Teal silk -->
        <rect x="14" y="44" width="36" height="16" fill="#134e4a"/> <!-- Flaring skirt -->
        <rect x="18" y="46" width="28" height="3" fill="#fbbf24"/>  <!-- Golden runes -->

        <!-- Mystic Staff of Solitude with Burning Solar Gem -->
        <rect x="48" y="8" width="3" height="45" fill="#451a03"/>
        <rect x="46" y="4" width="7" height="7" fill="#f59e0b"/>
        <rect x="47" y="5" width="5" height="5" fill="#ef4444"/> <!-- Fiery Core -->
        <rect x="48" y="2" width="3" height="2" fill="#fef08a"/>

        <!-- Whirling Desert Dust Storm at base -->
        <rect x="10" y="56" width="44" height="6" fill="#d97706" opacity="0.6"/>
        <rect x="6" y="58" width="52" height="4" fill="#fde68a" opacity="0.4"/>
    </svg>`,

    // Enemy 5 (BOSS): 傳奇埃米爾·「黃金之獅」阿爾-馬里克 (Grand Emir Al-Malik)
    bossSprite: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <!-- Golden Regal Aura -->
        <rect x="14" y="0" width="36" height="36" fill="#fbbf24" opacity="0.25"/>

        <!-- Royal Turban with Ruby Jewel & Egret Feather -->
        <rect x="28" y="2" width="2" height="6" fill="#f8fafc"/> <!-- White feather plume -->
        <rect x="23" y="6" width="18" height="7" fill="#fbbf24"/> <!-- Gold Turban -->
        <rect x="30" y="8" width="4" height="4" fill="#dc2626"/>  <!-- Royal Ruby Gem -->
        <rect x="22" y="13" width="20" height="4" fill="#b45309"/>

        <!-- Noble Battle Face & Trimmed Beard -->
        <rect x="24" y="17" width="16" height="8" fill="#d97706"/>
        <rect x="27" y="18" width="3" height="2" fill="#fbbf24"/> <!-- Golden Fierce Eyes -->
        <rect x="34" y="18" width="3" height="2" fill="#fbbf24"/>
        <rect x="24" y="23" width="16" height="5" fill="#1c1917"/> <!-- Black groomed beard -->

        <!-- Luxurious Golden Scale Armor & Royal Purple Cape -->
        <rect x="12" y="26" width="8" height="24" fill="#581c87"/> <!-- Royal Purple Robe -->
        <rect x="44" y="26" width="8" height="24" fill="#581c87"/>
        <rect x="20" y="27" width="24" height="18" fill="#f59e0b"/> <!-- Gold Mail -->
        <!-- Lion Heraldry on Breastplate -->
        <rect x="28" y="30" width="8" height="8" fill="#78350f"/>
        <rect x="30" y="32" width="4" height="4" fill="#fef08a"/>

        <!-- Left Hand: Golden Scimitar "Sunfang" -->
        <rect x="6" y="16" width="4" height="16" fill="#fbbf24"/>
        <rect x="4" y="12" width="4" height="6" fill="#fef08a"/>
        <rect x="2" y="8" width="4" height="6" fill="#ffffff"/>
        <rect x="8" y="30" width="3" height="4" fill="#dc2626"/>

        <!-- Right Hand: Damascus Blade "Duskwing" -->
        <rect x="52" y="16" width="4" height="16" fill="#38bdf8"/>
        <rect x="54" y="12" width="4" height="6" fill="#bae6fd"/>
        <rect x="56" y="8" width="4" height="6" fill="#ffffff"/>
        <rect x="51" y="30" width="3" height="4" fill="#0284c7"/>

        <!-- Royal Sabatons & Gilded Leg Armor -->
        <rect x="22" y="45" width="8" height="14" fill="#b45309"/>
        <rect x="34" y="45" width="8" height="14" fill="#b45309"/>
        <rect x="20" y="59" width="11" height="5" fill="#f59e0b"/>
        <rect x="33" y="59" width="11" height="5" fill="#f59e0b"/>
    </svg>`
};

// Canvas Background Renderers
const BACKGROUND_RENDERERS = {
    // 關卡 1: 安提阿前哨 (Crusader Outpost near Antioch)
    drawAntioch(ctx, w, h) {
        // Sky gradient
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#1e1b4b');
        sky.addColorStop(0.4, '#4338ca');
        sky.addColorStop(0.7, '#d97706');
        sky.addColorStop(1, '#fde68a');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Distant Syrian Mountains
        ctx.fillStyle = '#312e81';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.55);
        ctx.lineTo(w * 0.25, h * 0.4);
        ctx.lineTo(w * 0.5, h * 0.52);
        ctx.lineTo(w * 0.75, h * 0.38);
        ctx.lineTo(w, h * 0.5);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();

        // Stone Fortress Wall & Battlements
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, h * 0.65, w, h * 0.35);
        
        // Merlons (Fortress crenellations)
        const merlonWidth = w / 16;
        for (let i = 0; i < 16; i += 2) {
            ctx.fillStyle = '#334155';
            ctx.fillRect(i * merlonWidth, h * 0.6, merlonWidth, h * 0.06);
            ctx.fillStyle = '#64748b';
            ctx.fillRect(i * merlonWidth + 2, h * 0.6 + 2, merlonWidth - 4, h * 0.05);
        }

        // French Fleur-de-lis and Crusader Banners
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(w * 0.12, h * 0.52, w * 0.05, h * 0.18);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(w * 0.13, h * 0.55, w * 0.03, h * 0.03); // Fleur-de-lis motif

        // Ground stone tiles
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, h * 0.75, w, h * 0.25);
        ctx.fillStyle = '#334155';
        for (let y = h * 0.75; y < h; y += 18) {
            ctx.fillRect(0, y, w, 2);
        }
    },

    // 關卡 2: 死海荒漠綠洲 (Dead Sea Desert Oasis)
    drawOasis(ctx, w, h) {
        // Desert Sun & Hazy Sky
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#f59e0b');
        sky.addColorStop(0.5, '#fed7aa');
        sky.addColorStop(1, '#ffedd5');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Blazing Holy Land Sun
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(w * 0.8, h * 0.25, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(w * 0.8, h * 0.25, 48, 0, Math.PI * 2);
        ctx.globalAlpha = 0.25;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Sand Dunes (Layer 1)
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.6);
        ctx.quadraticCurveTo(w * 0.35, h * 0.48, w * 0.7, h * 0.58);
        ctx.quadraticCurveTo(w * 0.88, h * 0.62, w, h * 0.54);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();

        // Palm Trees silhouettes
        ctx.fillStyle = '#065f46';
        const drawPalm = (px, py, scale) => {
            ctx.fillStyle = '#78350f';
            ctx.fillRect(px, py, 6 * scale, 45 * scale);
            ctx.fillStyle = '#047857';
            ctx.beginPath();
            ctx.arc(px + 3 * scale, py, 22 * scale, Math.PI * 0.8, Math.PI * 2.2);
            ctx.fill();
        };
        drawPalm(w * 0.2, h * 0.45, 1.2);
        drawPalm(w * 0.26, h * 0.48, 0.9);

        // Foreground Desert Sand
        ctx.fillStyle = '#b45309';
        ctx.fillRect(0, h * 0.75, w, h * 0.25);
        ctx.fillStyle = '#92400e';
        for (let i = 0; i < 30; i++) {
            ctx.fillRect((i * 37) % w, h * 0.76 + (i * 11) % (h * 0.2), 6, 2);
        }
    },

    // 關卡 3: 大馬士革城門外圍 (Gates of Damascus)
    drawDamascus(ctx, w, h) {
        // Sunset Sky
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#701a75');
        sky.addColorStop(0.4, '#c026d3');
        sky.addColorStop(0.7, '#ea580c');
        sky.addColorStop(1, '#fed7aa');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // City Walls & Minarets
        ctx.fillStyle = '#78350f';
        // Minaret Left
        ctx.fillRect(w * 0.15, h * 0.25, w * 0.08, h * 0.45);
        ctx.beginPath();
        ctx.arc(w * 0.19, h * 0.25, w * 0.04, Math.PI, 0);
        ctx.fill();

        // City Wall Sandstone
        ctx.fillStyle = '#92400e';
        ctx.fillRect(0, h * 0.5, w, h * 0.25);

        // Huge Horseshoe Arch Gate
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.65, w * 0.14, Math.PI, 0);
        ctx.lineTo(w * 0.64, h * 0.75);
        ctx.lineTo(w * 0.36, h * 0.75);
        ctx.fill();

        // Dusty Battleground
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, h * 0.75, w, h * 0.25);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(0, h * 0.75, w, 4);
    },

    // 關卡 4: 蘇丹金帳要塞 (Citadel of the Emir)
    drawCitadel(ctx, w, h) {
        // Deep Arabian Night with Stars
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#09090b');
        sky.addColorStop(0.6, '#1e1b4b');
        sky.addColorStop(1, '#312e81');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Stars
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 40; i++) {
            ctx.fillRect((i * 47) % w, (i * 29) % (h * 0.5), 2, 2);
        }

        // Golden Crescent Moon
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(w * 0.85, h * 0.2, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.arc(w * 0.82, h * 0.18, 19, 0, Math.PI * 2);
        ctx.fill();

        // Palace Arches with Gold Inlay
        ctx.fillStyle = '#18181b';
        ctx.fillRect(0, h * 0.45, w, h * 0.3);

        ctx.fillStyle = '#d97706';
        ctx.fillRect(w * 0.1, h * 0.42, w * 0.8, 6);

        // Torch fires
        const drawTorch = (tx, ty) => {
            ctx.fillStyle = '#78350f';
            ctx.fillRect(tx - 4, ty, 8, 20);
            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.arc(tx, ty - 6, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(tx, ty - 6, 4, 0, Math.PI * 2);
            ctx.fill();
        };
        drawTorch(w * 0.2, h * 0.55);
        drawTorch(w * 0.8, h * 0.55);

        // Royal Persian Silk Carpet
        ctx.fillStyle = '#831843'; // Deep crimson
        ctx.fillRect(0, h * 0.72, w, h * 0.28);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(w * 0.25, h * 0.72, w * 0.5, h * 0.28);
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(w * 0.28, h * 0.74, w * 0.44, h * 0.24);
    }
};

window.PIXEL_DATA = PIXEL_DATA;
window.BACKGROUND_RENDERERS = BACKGROUND_RENDERERS;
