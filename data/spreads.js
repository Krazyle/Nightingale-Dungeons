// Modular two-page book spreads for the Nightingale Dungeon Field Journal.
// Add a new object to this array to automatically create a new edge tab, page-turn link, and search entries.

window.HANDBOOK_SPREADS = [
  {
    id: "start",
    tabLabel: "I. Descent",
    title: "First Descent & The Run",
    folioLeft: "i",
    folioRight: "ii",
    keywords: "starter kit tutorial essence bag skills button colours bank golden amulet basic amulet forfeit path pay 67 250",
    leftHtml: `
      <div class="kicker">Chapter I · Day One Essentials</div>
      <h2 class="chapter-title">The Descent &amp; The Bag</h2>
      <div class="taper-rule"></div>

      <p class="lead-para">
        Every expedition begins in Discord with <span class="cmd">/dungeon</span>. You begin with a starter kit of <strong>12 Essence</strong>, <strong>5 Basic Amulets</strong>, a <strong>Pickaxe</strong>, your choice of a <strong>Tier 1 Sword or Bow</strong>, <strong>30 Wood</strong>, and <strong>10 Stone</strong>. New adventurers can press <span class="cmd">📘 Tutorial</span> in Town for a five-minute guided run that also awards a Golden Amulet.
      </p>

      <div class="codex-box">
        <div class="codex-box-title">Your First Run in Five Steps</div>
        <ol class="codex-list">
          <li>Open Town with <span class="cmd">/dungeon</span>.</li>
          <li>Press <span class="cmd">➕ Create a party</span> (later <span class="cmd">Parties</span>) and pick three cards to wake a Pact and Tally Gift.</li>
          <li>Press <span class="cmd">▶️ Start run</span> (costs <strong>1 Essence</strong>) and choose Sword or Bow.</li>
          <li>On each floor, pick a door and settle the room: fight, flee, work veins, or pass traps.</li>
          <li>On Floor 10, press <span class="cmd">🏁 Bank the run</span> to claim your bag and spend it in <span class="cmd">🏠 Town</span>.</li>
        </ol>
      </div>

      <h3 class="section-head">Core Laws of the Dungeon</h3>
      <p><strong>Town is sealed mid-run.</strong> Once inside, you cannot craft, forge, or swap party cards until the run ends. <strong>HP only goes down</strong>—nothing heals you inside.</p>
      <p><strong>The Bag (<span class="cmd">🎒 Bag</span>)</strong> has three tabs: <span class="cmd">💼 Loot</span>, <span class="cmd">📜 Skills</span> (listing Relics → Workshop &amp; Altar → Party → Pact &amp; Tally Gift), and <span class="cmd">🧳 Gear</span>.</p>

      <div class="marginalia">
        <strong>Margin Note — Active Party Forfeit:</strong> Never trade, list, sell, or burn any card in your active party while a run is going. The run forfeits immediately and nothing is kept.
      </div>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Companion Sheet</div>
      <h2 class="chapter-title">Endings, Amulets &amp; UI</h2>
      <div class="taper-rule"></div>

      <p>
        There is no <em>Give Up</em> button. Every path holds <strong>67 to 250 Bloodstones</strong> across its rooms, plus <strong>67 Bloodstones</strong> of path pay on banking (Merchant sales are extra). Select an outcome below:
      </p>

      <div id="outcome-tabs" class="ledger-tabs"></div>
      <div id="outcome-box" class="codex-box"></div>

      <h3 class="section-head">Discord Button Colours</h3>
      <table class="codex-table">
        <tbody>
          <tr><td style="width:26%;"><strong>Green</strong></td><td>Advances the run: doors, <span class="cmd">👣 Move on</span>, <span class="cmd">Continue</span>, <span class="cmd">Skip</span>, <span class="cmd">▶️ Start run</span>.</td></tr>
          <tr><td><strong>Blue</strong></td><td>Room choices: <span class="cmd">⚔️ Fight</span>, <span class="cmd">🏃 Flee</span>, <span class="cmd">🧺 Harvest</span>, <span class="cmd">🎲 Gamble</span>, <span class="cmd">💥 Reckless</span>, traps, <span class="cmd">Open</span>.</td></tr>
          <tr><td><strong>Grey</strong></td><td>Navigation: <span class="cmd">🎒 Bag</span>, <span class="cmd">🏠 Town</span>, <span class="cmd">Back</span>, and tabs.</td></tr>
          <tr><td><strong>Red</strong></td><td>Risky or irreversible, such as <span class="cmd">💀 Accept the death</span>.</td></tr>
        </tbody>
      </table>

      <details class="footnote">
        <summary>Button Safety &amp; Later Amulet Milestones</summary>
        <p style="margin-top:6px;">
          Every button acts once—double-taps never double-charge. Big spends, Moonstone spends, and destructive free actions always confirm first.<br />
          <strong>Lv 7:</strong> Basic Amulets cost half Blood Core. <strong>Lv 14:</strong> Basic Amulet keeps 50–85% of bag. <strong>Lv 19 (Bench 2):</strong> Material-only Golden Amulet recipe.
        </p>
      </details>
    `
  },

  {
    id: "floors",
    tabLabel: "II. Floors",
    title: "Floors, Traps & Veins",
    folioLeft: "iii",
    folioRight: "iv",
    keywords: "quiet corridor something waits trap abandoned chest sealed reliquary lockpick forgotten altar merchant step around force through hammer disarm pickaxe axe cracked wall crystal seam harvest gamble reckless",
    leftHtml: `
      <div class="kicker">Chapter II · Navigation</div>
      <h2 class="chapter-title">Floors &amp; Room Types</h2>
      <div class="taper-rule"></div>

      <p class="lead-para">
        Floor 1 is always a Quiet Corridor. On Floors 2 through 9 you choose from up to three doors (<span class="cmd">⬅️ Left</span>, <span class="cmd">⬆️ Middle</span>, <span class="cmd">➡️ Right</span>), which stay plain unless revealed by a Pact or Mastery unlock. Floor 10 is either the exit or the Monarch's Court.
      </p>

      <p>Every room screen reads top to bottom: your <strong>HP bar</strong> → what happened → what you got → the room → <em>(divider)</em> → veins. You must settle the current room before taking the next door.</p>

      <h3 class="section-head">The Seven Room Encounters</h3>
      <table class="codex-table">
        <tbody>
          <tr><td style="width:36%;"><strong>Quiet Corridor</strong></td><td>Safe; often holds 1–2 veins.</td></tr>
          <tr><td><strong>Something Waits</strong></td><td>A monster (<span class="cmd">⚔️ Fight</span> or <span class="cmd">🏃 Flee</span>). Veins here unlock <strong>only after a kill</strong>.</td></tr>
          <tr><td><strong>A Trap</strong></td><td>Hits for <strong>8%–20% of max HP</strong> (exact damage shown first).</td></tr>
          <tr><td><strong>Abandoned Chest</strong></td><td>Free loot via <span class="cmd">Open it</span>.</td></tr>
          <tr><td><strong>Sealed Reliquary</strong></td><td>Rare loot behind <span class="cmd">🔑 Use a Lockpick</span>; stays shut without one.</td></tr>
          <tr><td><strong>Forgotten Altar</strong></td><td>~40% of runs; craft Event &amp; Shiny tickets (see Spread VI).</td></tr>
          <tr><td><strong>The Merchant</strong></td><td>May wait at room start, max once per run (see Spread VI).</td></tr>
        </tbody>
      </table>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Hazards &amp; Mining</div>
      <h2 class="chapter-title">Traps, Veins &amp; Tools</h2>
      <div class="taper-rule"></div>

      <h3 class="section-head" style="margin-top:4px;">Trap Resolution</h3>
      <table class="codex-table">
        <thead><tr><th>Choice</th><th>Damage Risk</th><th>Payout</th></tr></thead>
        <tbody id="traps-tbody"></tbody>
      </table>

      <div class="ornament-break">✦ ✦ ✦</div>

      <h3 class="section-head">Veins &amp; The Three Tools</h3>
      <p>
        Veins supply most materials. Each vein displays its kind, required tool, and minimum tier badge; picking a vein automatically selects the right tool.
      </p>

      <div class="codex-box">
        <div class="codex-box-title">Tool Requirements &amp; Room Uses</div>
        <p style="margin-bottom:5px;"><strong>Three Tools:</strong> Pickaxe (starter), Axe (Mastery), Hammer (Mastery).</p>
        <p style="margin-bottom:5px;"><strong>Special Veins:</strong> <em>Cracked Wall</em> accepts Hammer <strong>or</strong> Pickaxe. <em>Crystal Seam</em> requires a <strong>Tempered (Tier 2) Pickaxe</strong>.</p>
        <p style="margin-bottom:0;"><strong>Uses per Room:</strong> Tier 1 = 1 · Tier 2 (Lv 24) = 2 · Tier 3 (Lv 44) = 3. Higher tiers also yield more per vein.</p>
      </div>

      <h3 class="section-head">Vein Actions</h3>
      <p>
        <span class="cmd">🧺 Harvest</span> is safe with a small yield · <span class="cmd">🎲 Gamble</span> takes more and may cost HP · <span class="cmd">💥 Reckless</span> pays big or gives way.
      </p>
    `
  },

  {
    id: "combat",
    tabLabel: "III. Combat",
    title: "Combat, Stances & Monarch",
    folioLeft: "v",
    folioRight: "vi",
    keywords: "deterministic stances aggressive balanced guarded glow slime spiny thistle wailing shade misty lurker swamp mutant weak weapons field notes battle arts 18 sword bow staff dagger mace spear thistle monarch pale monarch thorn wall bloom wilt relic round 20",
    leftHtml: `
      <div class="kicker">Chapter III · Martial Codex</div>
      <h2 class="chapter-title">Deterministic Combat</h2>
      <div class="taper-rule"></div>

      <p class="lead-para">
        Combat uses <strong>no dice</strong>. Identical weapon and stance choices against the same monster always produce the exact same result. The sole hidden variable is where the monster begins its repeating <strong>4-move pattern</strong>. Party cards never affect combat.
      </p>

      <p>You always strike first. A fight that reaches <strong>Round 20</strong> forces a break-away: you take one more hit, receive no drops, and continue the run (not a death). Choosing <span class="cmd">🏃 Flee</span> costs one monster hit and yields no drops, XP, or room pay.</p>

      <h3 class="section-head">Stances &amp; Battle Arts (18 Total)</h3>
      <p>Each of the <strong>6 weapons</strong> (Sword, Bow, Staff, Dagger, Mace, Spear) holds 3 hidden Battle Arts—one per stance. Arts stay hidden until triggered (<span class="cmd">⚜️ New Battle Art</span>); some directly counter monster tricks.</p>
      <table class="codex-table">
        <thead><tr><th>Stance</th><th>Effect</th><th>Art Wakes</th></tr></thead>
        <tbody id="stances-tbody"></tbody>
      </table>

      <h3 class="section-head">Weak Weapons &amp; Shifting</h3>
      <p>
        Weak weapons deal bonus damage and are <strong>identical for every player</strong>. Field Notes record <strong>✅</strong> (struck true) and <strong>❌</strong> (no opening; no trap penalty). Periodically as you level, weak weapons shift silently and old marks turn to <strong>❔</strong> to signal re-testing.
      </p>
    `,
    rightHtml: `
      <div class="kicker">Bestiary · Floor 10 Sovereign</div>
      <h2 class="chapter-title">Monsters &amp; The Monarch</h2>
      <div class="taper-rule"></div>

      <h3 class="section-head" style="margin-top:4px;">Known Monster Tricks</h3>
      <table class="codex-table">
        <tbody id="monsters-tbody"></tbody>
      </table>

      <div class="ornament-break">✦ ✦ ✦</div>

      <h3 class="section-head">The Thistle Monarch (Floor 10)</h3>
      <p>
        Waits on Floor 10 on some runs with whatever HP Floors 1–9 left you. You bring <strong>one weapon</strong> for the entire fight and pre-select <strong>one stance for each of its 3 phases</strong>: <em>Thorn Wall</em> → <em>Bloom</em> → <em>Wilt</em> (each restarts its own 4-move loop).
      </p>

      <div class="codex-box">
        <div class="codex-box-title">Pale Monarch &amp; Relics</div>
        <p style="margin-bottom:5px;"><strong>Pale Monarch:</strong> Early Monarchs are always the colourless Pale variant. Later, Floor 1 warns <span class="cmd">A pale light waits below</span> on Pale runs so you can conserve HP.</p>
        <p style="margin-bottom:5px;"><strong>Monarch's Relics (5 total):</strong> First kill in each new level bracket drops a small permanent Relic.</p>
        <p style="margin-bottom:0;"><strong>Encounter Rate:</strong> Raised by the <strong>Lv 53 Mastery</strong> unlock. Weak weapons also shift as you level.</p>
      </div>
    `
  },

  {
    id: "pacts",
    tabLabel: "IV. Pacts",
    title: "Party: 19 Pacts & 5 Tally Gifts",
    folioLeft: "vii",
    folioRight: "viii",
    keywords: "party pacts tally gifts settling 1 hour rich veins prospector woodcutter trophy hunter reliquary key ticket scent altar call trader trail merchant favour champion gate battle lore chronicler lure repel light feet safe passage danger sense keen eye hindsight monarch purse spare stub cinder pouch forager bundle quartermaster crate golden vial hunter mark",
    leftHtml: `
      <div class="kicker">Chapter IV · Party Covenants</div>
      <h2 class="chapter-title">The Nineteen Pacts</h2>
      <div class="taper-rule"></div>

      <p>
        Pick three cards in <span class="cmd">Parties</span>. Their rarity mix wakes a <strong>Pact</strong> (never adding combat stats). Slots grow from <strong>1 → 3 (Town 5) → 5 (Town 10)</strong>.
      </p>

      <div id="pact-filter-tabs" class="ledger-tabs">
        <button class="ledger-btn active" onclick="App.filterPacts('all', this)">All (19)</button>
        <button class="ledger-btn" onclick="App.filterPacts('veins', this)">Veins &amp; Loot</button>
        <button class="ledger-btn" onclick="App.filterPacts('tickets', this)">Tickets</button>
        <button class="ledger-btn" onclick="App.filterPacts('xp', this)">XP</button>
        <button class="ledger-btn" onclick="App.filterPacts('rooms', this)">Rooms</button>
        <button class="ledger-btn" onclick="App.filterPacts('boss', this)">Boss/Shop</button>
        <button class="ledger-btn" onclick="App.filterPacts('info', this)">Info</button>
      </div>

      <table class="codex-table">
        <thead><tr><th style="width:36%;">Pact</th><th>Effect</th></tr></thead>
        <tbody id="pacts-tbody"></tbody>
      </table>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Print Tally</div>
      <h2 class="chapter-title">Tally Gifts &amp; Party Rules</h2>
      <div class="taper-rule"></div>

      <p>
        Your <strong>Tally</strong> is the sum of your three cards' print numbers. It grants one of five bonus bundles whenever the run banks:
      </p>

      <table class="codex-table">
        <thead><tr><th style="width:38%;">Tally Gift</th><th>Bonus on Bank</th></tr></thead>
        <tbody id="gifts-tbody"></tbody>
      </table>

      <div class="ornament-break">✦ ✦ ✦</div>

      <div class="codex-box">
        <div class="codex-box-title">Party &amp; Run Preparation Rules</div>
        <p style="margin-bottom:6px;"><strong>1-Hour Settling Rule:</strong> A card only contributes to your Pact and Tally after <strong>1 hour</strong> in your possession. The clock restarts on every pull, trade, market buy, or admin move.</p>
        <p style="margin-bottom:6px;"><strong>Daily/Weekly Caps:</strong> When exhausted, the line reads <em>"Nothing more to find today"</em>—swap to another party until reset.</p>
        <p style="margin-bottom:6px;"><strong>Run Toggles (<span class="cmd">▶️ Start run</span>):</strong> Switch <strong>Golden Vial</strong> and <strong>Hunter's Mark</strong> (max 1/run; doubles the first monster kill's drops) before entering.</p>
        <p style="margin-bottom:0;"><strong>Weapon Rack:</strong> Carries all forged weapons up to rack capacity; pick loadouts on <span class="cmd">▶️ Start run</span> or save defaults at the War Table (<span class="cmd">🗡️ Weapon Rack</span>).</p>
      </div>
    `
  },

  {
    id: "progression",
    tabLabel: "V. Town",
    title: "Gear, Forge, Town & Bounties",
    folioLeft: "ix",
    folioRight: "x",
    keywords: "forge iron tempered obsidian tier up workshop bonus catch-up discount refinery crafting bench town hall town works notice board bounties cull weapon trial prospect clean hands curious trapper crown hunt full rack town orders great bounty lessons 10",
    leftHtml: `
      <div class="kicker">Chapter V · Settlement &amp; Craft</div>
      <h2 class="chapter-title">Gear, Forge &amp; Town</h2>
      <div class="taper-rule"></div>

      <p class="lead-para">
        Every weapon, armor set, and tool climbs <strong>3 Tiers × 10 Levels</strong>: Tier 1 <strong>Iron</strong>, Tier 2 <strong>Tempered</strong>, Tier 3 <strong>Obsidian</strong>. Level up (<span class="cmd">🆙 Level up</span>) through gems 1–10, then <span class="cmd">⭐ Tier up</span>—tiering up never lowers stats and wakes the next Battle Art.
      </p>

      <p>
        Upgrading gear and stations increases your <strong>Workshop Bonus</strong> (paid on every banked run) and Monarch payouts. Gear far behind your player level automatically receives a <strong>catch-up discount</strong>.
      </p>

      <h3 class="section-head">Town Unlocks (Town 1–10)</h3>
      <p style="font-size:12.5px; color:var(--ink-soft);">Upgrade via <span class="cmd">🏛️ Town Hall</span>. From Town 8, each level comes in 3 stages (S1–S3).</p>
      <table class="codex-table">
        <thead><tr><th style="width:28%;">Town</th><th>Unlocks</th></tr></thead>
        <tbody id="town-tbody"></tbody>
      </table>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Tasks &amp; Study</div>
      <h2 class="chapter-title">Notice Board &amp; Lessons</h2>
      <div class="taper-rule"></div>

      <p>From Town 2, <span class="cmd">📋 Notice Board</span> offers daily <strong>Bounties</strong> (free re-rolls from Town 8), plus <strong>Town Orders</strong> and the weekly <strong>Great Bounty</strong> from Town 5. <strong>Only banked runs count.</strong></p>

      <h3 class="section-head">The Eight Bounty Types</h3>
      <table class="codex-table">
        <tbody id="bounties-tbody"></tbody>
      </table>

      <p style="font-size:12.5px;"><strong>Town Orders:</strong> Deliver materials (Mixed/Refined at Town 7; Hunt/Rush at Town 9, Rush pays Refinery goods). Always pay materials or Starter tickets—<strong>never Bloodstones</strong>.</p>

      <h3 class="section-head">The Ten Lessons (Mastery)</h3>
      <p style="font-size:12.5px;">Each pays <strong>1,000 / 1,500 / 2,500 Bloodstones</strong> + <strong>300 XP</strong> and records a rule. Survived runs only (amulet revives &amp; Monarch flees count; deaths do not).</p>
      <div id="lessons-grid" class="outcome-grid" style="margin-top:6px;"></div>
    `
  },

  {
    id: "mastery",
    tabLabel: "VI. Mastery",
    title: "Mastery & Milestones",
    folioLeft: "xi",
    folioRight: "xii",
    keywords: "mastery 42 unlocks lv 1 lv 58 milestones banked runs monarch kills golden amulet bloodstones",
    leftHtml: `
      <div class="kicker">Chapter VI · Advancement</div>
      <h2 class="chapter-title">Mastery Breakpoints</h2>
      <div class="taper-rule"></div>

      <p>
        Mastery consists of <strong>42 automatic unlocks</strong> from <strong>Lv 1 to Lv 58</strong> (Lv 1–10: 10 · Lv 11–20: 10 · Lv 21–30: 8 · Lv 31–40: 6 · Lv 41–50: 5 · Lv 51–60: 3). Nothing is spent and no unlock gives raw combat power; station unlocks still require <span class="cmd">🏗️ Build</span> in Town.
      </p>

      <table class="codex-table">
        <thead><tr><th style="width:20%;">Level</th><th>Key Unlock</th></tr></thead>
        <tbody id="mastery-tbody"></tbody>
      </table>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Lifetime Honors</div>
      <h2 class="chapter-title">Milestones</h2>
      <div class="taper-rule"></div>

      <p>
        One-time rewards paid automatically on the run that reaches each threshold. <strong>Milestone Bloodstones go straight to your main balance</strong>, not the run bag.
      </p>

      <h3 class="section-head">Banked Runs (45 Golden Amulets Total)</h3>
      <table class="codex-table">
        <thead><tr><th style="width:40%;">Banked Runs</th><th>One-Time Reward</th></tr></thead>
        <tbody id="ms-banked-tbody"></tbody>
      </table>

      <h3 class="section-head">Monarch Kills (305,000 Bloodstones + 1 Amulet)</h3>
      <table class="codex-table">
        <thead><tr><th style="width:40%;">Monarch Kills</th><th>One-Time Reward</th></tr></thead>
        <tbody id="ms-monarch-tbody"></tbody>
      </table>

      <div class="marginalia">
        <strong>Margin Note:</strong> Both Golden Amulet escapes and Basic Amulet revives against the Monarch count toward <em>Banked Runs</em>—but a revive against the Monarch is never a <em>Monarch Kill</em>.
      </div>
    `
  },

  {
    id: "economy",
    tabLabel: "VII. Economy",
    title: "Essence, Merchant, Tickets & Resets",
    folioLeft: "xiii",
    folioRight: "xiv",
    keywords: "essence regen cap 12 18 24 moonstones bloodstones daily reset 08:00 weekly reset monday merchant cart tickets starter regular event shiny forgotten altar gacha scent gone cold",
    leftHtml: `
      <div class="kicker">Chapter VII · Provisioning &amp; Trade</div>
      <h2 class="chapter-title">Essence, Merchant &amp; Resets</h2>
      <div class="taper-rule"></div>

      <h3 class="section-head" style="margin-top:4px;">Essence Economy</h3>
      <p>
        Each run costs <strong>1 Essence</strong>. Free Essence regenerates <strong>1 per hour</strong> up to your cap (<strong>12 → 18 → 24</strong> as Crafting Bench grows). Buy <span class="cmd">×1</span>, <span class="cmd">×5</span>, or <span class="cmd">×10</span> at the Crafting Bench up to <strong>12/day with Moonstones</strong> and <strong>4/day with Bloodstones</strong>; prices escalate per purchase. Every banked run pays <strong>full XP with no daily limit</strong>.
      </p>

      <div class="marginalia">
        <strong>Margin Note — Expiration:</strong> Unused bought Essence vanishes at the 08:00 daily reset. Runs on bought Essence pay the exact same rewards as free runs.
      </div>

      <h3 class="section-head">The Merchant</h3>
      <p>
        Appears at the start of a room <strong>at most once per run</strong>, listing up to 5 wanted materials with individual limits. One trade per visit (<span class="cmd">➕ Add 1</span>, <span class="cmd">➕ Fill slot</span>, <span class="cmd">➖ Remove 1</span>, then <span class="cmd">Confirm Trade</span>). Sale Bloodstones go into your <strong>run bag</strong> (lost on fall). Selling alone falls behind upgrading—sell only true spares.
      </p>

      <h3 class="section-head">Daily &amp; Weekly Resets</h3>
      <p style="font-size:12.5px;">A run crossing a reset counts on the day it <strong>started</strong>.</p>
      <p style="font-size:12.5px;"><strong>Daily (08:00):</strong> Essence prices reset; unused bought Essence expires; exhausted Pacts/Gifts &amp; daily caps refresh; unfinished Town Orders leave; new Bounties &amp; Orders arrive.</p>
      <p style="font-size:12.5px;"><strong>Weekly (Mon 08:00):</strong> New Great Bounty starts; weekly reward caps refresh.</p>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Gacha &amp; Offerings</div>
      <h2 class="chapter-title">Tickets &amp; The Altar</h2>
      <div class="taper-rule"></div>

      <p>
        Banked tickets convert directly into gacha tickets in your main Mazoku inventory (pull with <span class="cmd">/gacha</span>). Any ticket whose pack is not set yet is owed and arrives automatically once set.
      </p>

      <div class="codex-box">
        <div class="codex-box-title">Ticket Sources &amp; Per-Run Caps</div>
        <p style="margin-bottom:5px;"><strong>Starter Tickets (cap 4/run):</strong> Veins, chests, corridors.</p>
        <p style="margin-bottom:5px;"><strong>Regular Tickets (cap 2/run):</strong> Monarch kills, Sealed Reliquary, Elites, Hunter's Mark prey, Champion's Gate wins, Great Bounty.</p>
        <p style="margin-bottom:0;"><strong>Event &amp; Shiny Tickets:</strong> Event tickets rarely appear in Sealed Reliquaries; both are crafted at the <strong>Forgotten Altar</strong> (recipes unlock at <strong>Lv 13</strong> and <strong>Lv 33</strong>).</p>
      </div>

      <h3 class="section-head">The Forgotten Altar</h3>
      <p>
        Appears in roughly <strong>40% of runs</strong>. Craft up to <strong>5 offerings per recipe</strong> each visit (<strong>6 from Lv 42</strong>) via <span class="cmd">🙏 Offer</span>. Crafted tickets ride in your run bag—bank or Golden-Amulet escape to keep them.
      </p>

      <p style="font-size:12.5px; color:var(--ink-soft);">
        <strong>Caps &amp; Loss:</strong> Basic Amulets never save tickets or Gu. Fleeing the Monarch keeps 50% of Starter tickets. Story lines like <em>"the scent has gone cold"</em> or <em>"Your ticket pouch is full"</em> mean a daily/weekly cap is reached until reset.
      </p>
    `
  },

  {
    id: "glossary",
    tabLabel: "VIII. Index",
    title: "Hidden Rules & Glossary",
    folioLeft: "xv",
    folioRight: "xvi",
    keywords: "hidden rules never tells you bestiary field journal glossary terms battle art mastery relics pact tally town works war table weapon rack",
    leftHtml: `
      <div class="kicker">Chapter VIII · Unwritten Laws</div>
      <h2 class="chapter-title">What the Game Hides</h2>
      <div class="taper-rule"></div>

      <p class="lead-para">
        The Nightingale Dungeon hides the <em>answer</em>, never the <em>rule</em>. Even the official Dungeon Codex intentionally omits four things for players to discover and share:
      </p>

      <div class="codex-box">
        <div class="codex-box-title">Intentionally Concealed</div>
        <ol class="codex-list">
          <li>Which weapons each monster is weak to, and when those weaknesses shift.</li>
          <li>What each Battle Art is named or does before you trigger it in combat.</li>
          <li>Exact drop/spawn probabilities behind rooms, Monarchs, Merchants, and traps.</li>
          <li>Exact numeric caps behind rewards that run dry (only the story line appears).</li>
        </ol>
      </div>

      <p>
        Your own discoveries are preserved in your <strong>Field Notes</strong> and <strong>Field Journal</strong> (Town 6) inside Town, as well as on your private <strong>Bestiary</strong> page on <code>mazoku.cc</code>.
      </p>

      <div class="ornament-break">✦ ✦ ✦</div>

      <p style="font-size:12.5px; color:var(--ink-soft); font-style:italic;">
        Note: Rules and numbers can change with events. The Discord bot always displays the current live figures.
      </p>
    `,
    rightHtml: `
      <div class="kicker">Field Reference · Lexicon</div>
      <h2 class="chapter-title">Words of the Dungeon</h2>
      <div class="taper-rule"></div>

      <table class="codex-table">
        <tbody id="glossary-tbody"></tbody>
      </table>
    `
  }
];
