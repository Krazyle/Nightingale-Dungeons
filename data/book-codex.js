// Volume II: The Adventurer's Codex
// 10 evenly balanced, airy spreads covering every mechanic with zero vertical overflow.

window.BOOK_CODEX = {
  id: "codex",
  volume: "Vol. II",
  title: "Adventurer's Codex",
  subtitle: "Complete Mechanics, Pacts, Town & Economy",
  themeClass: "binding-codex",
  spreads: [
    {
      id: "c-endings",
      tabLabel: "I. Endings",
      title: "Run Endings & Amulets",
      folioLeft: "i",
      folioRight: "ii",
      keywords: "bank golden amulet basic amulet monarch flee forfeit path pay 67 250 bag skills button safety",
      leftHtml: `
        <div class="kicker">Volume II · Expedition Rules</div>
        <h2 class="chapter-title">Run Pay, Bag &amp; Safety</h2>
        <div class="taper-rule"></div>

        <p><strong>Bloodstones per path:</strong> Every 10-floor path holds <strong>67 to 250 Bloodstones</strong> spread across its rooms. Banking adds <strong>67 Bloodstones</strong> of path pay. Merchant sales come on top of the path.</p>

        <p><strong>Run Bag Tabs (<span class="cmd">🎒 Bag</span>):</strong> <span class="cmd">💼 Loot</span>, <span class="cmd">🧳 Gear</span>, and <span class="cmd">📜 Skills</span>—which lists active modifiers in order: <em>Relics → Workshop &amp; Altar → Party → Pact &amp; Tally Gift</em>.</p>

        <div class="codex-box">
          <div class="codex-box-title">Amulet Sources</div>
          <p style="margin-bottom:5px;"><strong>Basic Amulet (<span class="cmd">🧿</span>):</strong> Start with 5; craft more at the Crafting Bench from the start (upgrades at Lv 7 &amp; Lv 14—see Mastery).</p>
          <p style="margin-bottom:0;"><strong>Golden Amulet (<span class="cmd">🪬</span>):</strong> 1 from Tutorial, 45 total from Milestones; Moonstone recipe open from start (material recipe at Lv 19).</p>
        </div>

        <p style="font-size:12px; color:var(--ink-soft);"><strong>UI Safety:</strong> Every button acts once (double-taps never double-charge). Big spends, Moonstone spends, and destructive free actions always ask first.</p>
      `,
      rightHtml: `
        <div class="kicker">Interactive Ledger</div>
        <h2 class="chapter-title">Outcome &amp; Retention Lookup</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">Select any run ending to inspect exact bag, path pay, ticket, and milestone rules:</p>
        <div id="outcome-tabs" class="ledger-tabs"></div>
        <div id="outcome-box" class="codex-box"></div>
      `
    },
    {
      id: "c-hazards",
      tabLabel: "II. Traps",
      title: "Traps, Veins & Tools",
      folioLeft: "iii",
      folioRight: "iv",
      keywords: "traps step around force through hammer disarm 75 85 95 veins pickaxe axe cracked wall crystal seam uses tier",
      leftHtml: `
        <div class="kicker">Volume II · Hazards</div>
        <h2 class="chapter-title">Traps &amp; Disarm Odds</h2>
        <div class="taper-rule"></div>

        <p>Traps deal <strong>8% to 20% of max HP</strong>; the trap screen always displays the exact damage before you decide.</p>

        <table class="codex-table">
          <thead><tr><th>Choice</th><th>Damage Risk</th><th>Payout</th></tr></thead>
          <tbody id="traps-tbody"></tbody>
        </table>

        <div class="marginalia">
          <strong>Hammer Note:</strong> Even when a Hammer disarm fails, you still receive the trap's full loot payout—you only absorb the trap's HP damage.
        </div>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Resource Extraction</div>
        <h2 class="chapter-title">Veins &amp; Tool Tiers</h2>
        <div class="taper-rule"></div>

        <p>In monster rooms, veins can only be worked <strong>after killing the monster</strong>. Unworkable veins explicitly state whether you lack the tool/tier or are out of uses in that room.</p>

        <table class="codex-table">
          <thead><tr><th style="width:32%;">Tool / Vein</th><th>Requirement &amp; Rule</th></tr></thead>
          <tbody>
            <tr><td><strong>Pickaxe</strong></td><td>Starter tool. Required for Ore Veins and Crystal Seams.</td></tr>
            <tr><td><strong>Axe &amp; Hammer</strong></td><td>Recipes unlock via Mastery as you level.</td></tr>
            <tr><td><strong>Cracked Wall</strong></td><td>Accepts either a <strong>Hammer</strong> or a <strong>Pickaxe</strong>.</td></tr>
            <tr><td><strong>Crystal Seam</strong></td><td>Requires a <strong>Tempered (Tier 2) Pickaxe</strong>.</td></tr>
          </tbody>
        </table>

        <div class="codex-box">
          <div class="codex-box-title">Tool Room Uses by Tier</div>
          <p style="margin:0;"><strong>Tier 1 (Iron):</strong> 1 use/room · <strong>Tier 2 (Lv 24):</strong> 2 uses/room · <strong>Tier 3 (Lv 44):</strong> 3 uses/room. Higher tiers also yield more materials per vein.</p>
        </div>
      `
    },
    {
      id: "c-pacts",
      tabLabel: "III. Pacts",
      title: "The 19 Pacts (Balanced Spread)",
      folioLeft: "v",
      folioRight: "vi",
      keywords: "19 pacts rich veins prospector woodcutter trophy hunter reliquary key ticket scent altar call trader trail merchant favour champion gate battle lore chronicler lure repel light feet safe passage danger sense keen eye hindsight",
      leftHtml: `
        <div class="kicker">Volume II · Party Covenants (1–8)</div>
        <h2 class="chapter-title">The Nineteen Pacts</h2>
        <div class="taper-rule"></div>

        <div id="pact-filter-tabs" class="ledger-tabs">
          <button class="ledger-btn active" onclick="App.filterPacts('all', this)">All (19)</button>
          <button class="ledger-btn" onclick="App.filterPacts('veins', this)">Veins/Loot</button>
          <button class="ledger-btn" onclick="App.filterPacts('tickets', this)">Tickets</button>
          <button class="ledger-btn" onclick="App.filterPacts('xp', this)">XP</button>
          <button class="ledger-btn" onclick="App.filterPacts('rooms', this)">Rooms</button>
          <button class="ledger-btn" onclick="App.filterPacts('boss', this)">Boss/Shop</button>
          <button class="ledger-btn" onclick="App.filterPacts('info', this)">Info</button>
        </div>

        <table class="codex-table">
          <thead><tr><th style="width:36%;">Pact</th><th>Effect</th></tr></thead>
          <tbody id="pacts-left-tbody"></tbody>
        </table>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Party Covenants (9–19)</div>
        <h2 class="chapter-title">Pacts (Continued)</h2>
        <div class="taper-rule"></div>

        <table class="codex-table">
          <thead><tr><th style="width:36%;">Pact</th><th>Effect</th></tr></thead>
          <tbody id="pacts-right-tbody"></tbody>
        </table>

        <p style="font-size:12px; color:var(--ink-soft); margin-top:6px;">
          Pacts are awakened by the <strong>rarity mix</strong> of your 3 party cards, modifying rooms, veins, drops, XP, or door info.
        </p>
      `
    },
    {
      id: "c-gifts",
      tabLabel: "IV. Gifts",
      title: "Tally Gifts & Party Rules",
      folioLeft: "vii",
      folioRight: "viii",
      keywords: "tally gifts monarch purse spare stub cinder pouch forager bundle quartermaster crate settling 1 hour golden vial hunter mark weapon rack",
      leftHtml: `
        <div class="kicker">Volume II · Print Number Sum</div>
        <h2 class="chapter-title">The Five Tally Gifts</h2>
        <div class="taper-rule"></div>

        <p>Your <strong>Tally</strong> is the sum of your three cards' print numbers (<strong>CM prints count as 1</strong>). Sums cycle non-linearly across ranges; confirm your active Gift in the Edit preview:</p>

        <table class="codex-table">
          <thead><tr><th style="width:38%;">Tally Gift</th><th>Bonus on Bank</th></tr></thead>
          <tbody id="gifts-tbody"></tbody>
        </table>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Party Mechanics</div>
        <h2 class="chapter-title">Settling &amp; Run Toggles</h2>
        <div class="taper-rule"></div>

        <div class="codex-box">
          <div class="codex-box-title">Party Rules</div>
          <p style="margin-bottom:6px;"><strong>Party Slots:</strong> 1 at start → <strong>3 at Town 5</strong> → <strong>5 at Town 10</strong>.</p>
          <p style="margin-bottom:6px;"><strong>1-Hour Settling:</strong> A card counts toward your Pact and Tally only after <strong>1 hour</strong> with you. The timer restarts on pull, trade, market buy, or admin move.</p>
          <p style="margin-bottom:0;"><strong>Daily/Weekly Caps:</strong> When a Pact or Gift is exhausted, its line reads <em>"Nothing more to find today"</em>—swap parties until reset.</p>
        </div>

        <h3 class="section-head">Start-of-Run Toggles</h3>
        <p><strong>Golden Vial</strong> and <strong>Hunter's Mark</strong> (max 1/run; doubles drops from your first monster kill) are switched on the <span class="cmd">▶️ Start run</span> screen.</p>
        <p><strong>Weapon Rack:</strong> Automatically brings all forged weapons up to capacity; pick loadouts on <span class="cmd">▶️ Start run</span> or save defaults at the War Table (<span class="cmd">🗡️ Weapon Rack</span>).</p>
      `
    },
    {
      id: "c-forge",
      tabLabel: "V. Forge",
      title: "Gear, Forge & Town 1–5",
      folioLeft: "ix",
      folioRight: "x",
      keywords: "forge iron tempered obsidian tier up workshop bonus catch-up discount refinery crafting bench town 1 2 3 4 5",
      leftHtml: `
        <div class="kicker">Volume II · Smithing &amp; Upgrades</div>
        <h2 class="chapter-title">Gear &amp; The Forge</h2>
        <div class="taper-rule"></div>

        <p>Every weapon, armor set, and tool climbs <strong>3 Tiers × 10 Levels</strong>: Tier 1 <strong>Iron</strong>, Tier 2 <strong>Tempered</strong>, Tier 3 <strong>Obsidian</strong>. Level up (<span class="cmd">🆙 Level up</span>) through gems 1–10, then <span class="cmd">⭐ Tier up</span>.</p>

        <div class="codex-box">
          <div class="codex-box-title">Why Upgrading Pays</div>
          <p style="margin-bottom:5px;">• Tiering up <strong>never lowers a stat</strong> and wakes the next Battle Art on weapons.</p>
          <p style="margin-bottom:5px;">• Better gear and stations increase your <strong>Workshop Bonus</strong> (added to every banked run) and Monarch payouts.</p>
          <p style="margin-bottom:0;">• Gear far behind your player level automatically gets a <strong>catch-up discount</strong>.</p>
        </div>

        <p style="font-size:12.5px;"><strong>Stations:</strong> The <em>Refinery</em> converts raw materials into refined goods; the <em>Crafting Bench</em> makes Lockpicks, Amulets, and Essence.</p>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Settlement (Early)</div>
        <h2 class="chapter-title">Town Levels 1 to 5</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">Deliver Town Works at <span class="cmd">🏛️ Town Hall</span> to upgrade Town:</p>
        <table class="codex-table">
          <thead><tr><th style="width:28%;">Town</th><th>Unlocks</th></tr></thead>
          <tbody id="town-early-tbody"></tbody>
        </table>
      `
    },
    {
      id: "c-town-late",
      tabLabel: "VI. Town",
      title: "Town 6–10 & Notice Board",
      folioLeft: "xi",
      folioRight: "xii",
      keywords: "town 6 7 8 9 10 stages notice board bounties cull weapon trial prospect clean hands curious trapper crown hunt full rack town orders great bounty",
      leftHtml: `
        <div class="kicker">Volume II · Settlement (Late)</div>
        <h2 class="chapter-title">Town Levels 6 to 10</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">From <strong>Town 8</strong>, each Town level is built in <strong>3 stages (S1–S3)</strong>:</p>
        <table class="codex-table">
          <thead><tr><th style="width:28%;">Town</th><th>Unlocks</th></tr></thead>
          <tbody id="town-late-tbody"></tbody>
        </table>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Notice Board</div>
        <h2 class="chapter-title">Bounties &amp; Town Orders</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;"><strong>Only banked runs count</strong> for Notice Board Bounties (free re-rolls from Town 8) and the weekly Great Bounty (Town 5):</p>
        <table class="codex-table">
          <tbody id="bounties-tbody"></tbody>
        </table>

        <div class="codex-box">
          <div class="codex-box-title">Town Orders (Town 5+)</div>
          <p style="margin:0;">Deliver materials for chosen materials or Starter tickets (<strong>never Bloodstones</strong>). Expands to Mixed/Refined Orders at Town 7, and Hunt/Rush Orders at Town 9 (Rush pays Refinery goods).</p>
        </div>
      `
    },
    {
      id: "c-mastery",
      tabLabel: "VII. Mastery",
      title: "Mastery Breakpoints (Lv 1–58)",
      folioLeft: "xiii",
      folioRight: "xiv",
      keywords: "mastery 42 unlocks lv 1 lv 58 bench forge refinery altar tier 2 tier 3 monarch",
      leftHtml: `
        <div class="kicker">Volume II · Early Mastery (Lv 1–20)</div>
        <h2 class="chapter-title">Mastery (Part I)</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;"><strong>42 automatic unlocks</strong> from Lv 1–58 (no points spent, no raw fight stats; stations still require <span class="cmd">🏗️ Build</span> in Town):</p>
        <table class="codex-table">
          <thead><tr><th style="width:18%;">Level</th><th>Key Unlock</th></tr></thead>
          <tbody id="mastery-early-tbody"></tbody>
        </table>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Late Mastery (Lv 24–58)</div>
        <h2 class="chapter-title">Mastery (Part II)</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">Distribution across all 42 unlocks: Lv 1–10 (10) · Lv 11–20 (10) · Lv 21–30 (8) · Lv 31–40 (6) · Lv 41–50 (5) · Lv 51–60 (3).</p>
        <table class="codex-table">
          <thead><tr><th style="width:18%;">Level</th><th>Key Unlock</th></tr></thead>
          <tbody id="mastery-late-tbody"></tbody>
        </table>
      `
    },
    {
      id: "c-honors",
      tabLabel: "VIII. Honors",
      title: "10 Lessons & Lifetime Milestones",
      folioLeft: "xv",
      folioRight: "xvi",
      keywords: "lessons 10 stand your ground press the attack milestones banked runs monarch kills golden amulet bloodstones",
      leftHtml: `
        <div class="kicker">Volume II · Guided Study</div>
        <h2 class="chapter-title">The Ten Lessons</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">Opened by player level under Mastery. Each pays <strong>1,000 / 1,500 / 2,500 Bloodstones</strong> + <strong>300 XP</strong> and records a core rule. Survived runs only (amulet revives &amp; Monarch flees count; deaths do not).</p>

        <table class="codex-table">
          <thead><tr><th style="width:20%;">Level</th><th>Lesson</th></tr></thead>
          <tbody id="lessons-tbody"></tbody>
        </table>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Lifetime Counts</div>
        <h2 class="chapter-title">Milestones</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">One-time automatic rewards. <strong>Milestone Bloodstones go straight to your main balance</strong>, not the run bag.</p>

        <h3 class="section-head">Banked Runs (45 Amulets Total)</h3>
        <table class="codex-table">
          <tbody id="ms-banked-tbody"></tbody>
        </table>

        <h3 class="section-head">Monarch Kills (305,000 Bloodstones + 1)</h3>
        <table class="codex-table">
          <tbody id="ms-monarch-tbody"></tbody>
        </table>
      `
    },
    {
      id: "c-trade",
      tabLabel: "IX. Trade",
      title: "Essence, Merchant, Tickets & Altar",
      folioLeft: "xvii",
      folioRight: "xviii",
      keywords: "essence regen cap 12 18 24 moonstones bloodstones merchant cart tickets starter regular event shiny forgotten altar gacha",
      leftHtml: `
        <div class="kicker">Volume II · Stamina &amp; Commerce</div>
        <h2 class="chapter-title">Essence &amp; The Merchant</h2>
        <div class="taper-rule"></div>

        <h3 class="section-head" style="margin-top:4px;">Essence Economy</h3>
        <p>Each run costs <strong>1 Essence</strong>, regenerating <strong>1/hour</strong> up to your cap (<strong>12 → 18 → 24</strong> as Crafting Bench grows). Buy <span class="cmd">×1</span>, <span class="cmd">×5</span>, or <span class="cmd">×10</span> at the Bench: max <strong>12/day with Moonstones</strong> and <strong>4/day with Bloodstones</strong> (prices escalate per buy). Every banked run pays <strong>full XP with no daily limit</strong>.</p>

        <div class="marginalia">
          <strong>Expiration:</strong> Unused bought Essence vanishes at the 08:00 daily reset. Runs on bought Essence pay full normal rewards.
        </div>

        <h3 class="section-head">The Merchant</h3>
        <p>Appears at the start of a room <strong>at most once per run</strong>, buying up to 5 listed materials (1 trade/visit via <span class="cmd">Confirm Trade</span>). Sale Bloodstones go into your <strong>run bag</strong> (lost on fall). Selling alone falls behind upgrading—sell only spares.</p>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Gacha &amp; Offerings</div>
        <h2 class="chapter-title">Tickets &amp; The Altar</h2>
        <div class="taper-rule"></div>

        <p>Banked tickets convert directly into gacha tickets in your main Mazoku inventory (<span class="cmd">/gacha</span>). Unreleased pack tickets are owed and delivered once set.</p>

        <div class="codex-box">
          <div class="codex-box-title">Ticket Sources &amp; Per-Run Caps</div>
          <p style="margin-bottom:5px;"><strong>Starter (cap 4/run):</strong> Veins, chests, corridors.</p>
          <p style="margin-bottom:5px;"><strong>Regular (cap 2/run):</strong> Monarch kills, Sealed Reliquary, Elites, Hunter's Mark prey, Champion's Gate wins, Great Bounty.</p>
          <p style="margin-bottom:0;"><strong>Event &amp; Shiny:</strong> Event tickets rarely appear in Sealed Reliquaries; both are crafted at the Forgotten Altar (Lv 13 &amp; Lv 33).</p>
        </div>

        <h3 class="section-head">The Forgotten Altar (~40% of Runs)</h3>
        <p>Craft up to <strong>5 offerings per recipe</strong> each visit (<strong>6 from Lv 42</strong>) via <span class="cmd">🙏 Offer</span>. Bank or escape to keep them. Story lines like <em>"the scent has gone cold"</em> mean a daily/weekly cap is reached.</p>
      `
    },
    {
      id: "c-resets",
      tabLabel: "X. Resets",
      title: "Resets & Dungeon Glossary",
      folioLeft: "xix",
      folioRight: "xx",
      keywords: "daily reset 08:00 weekly reset monday glossary battle art field notes relics parties town works war table weapon rack workshop bonus",
      leftHtml: `
        <div class="kicker">Volume II · Clocks &amp; Cycles</div>
        <h2 class="chapter-title">Daily &amp; Weekly Resets</h2>
        <div class="taper-rule"></div>

        <p>Town always displays live countdowns until each reset. <strong>A run crossing a reset counts on the day it started.</strong></p>

        <div class="codex-box">
          <div class="codex-box-title">Daily Reset — Every Day at 08:00</div>
          <p style="margin-bottom:4px;">• Essence purchase prices reset to base.</p>
          <p style="margin-bottom:4px;">• Unused bought Essence expires.</p>
          <p style="margin-bottom:4px;">• Exhausted Pacts &amp; Tally Gifts wake again.</p>
          <p style="margin-bottom:0;">• Unfinished Town Orders leave; daily reward caps refresh; new Bounties &amp; Orders arrive.</p>
        </div>

        <div class="codex-box">
          <div class="codex-box-title">Weekly Reset — Mondays at 08:00</div>
          <p style="margin-bottom:4px;">• A new weekly Great Bounty begins.</p>
          <p style="margin-bottom:0;">• Weekly reward caps refresh.</p>
        </div>

        <p style="font-size:12px; color:var(--ink-soft); font-style:italic; margin-top:10px;">
          Note: Rules can change with events. The Discord bot always displays the current live numbers.
        </p>
      `,
      rightHtml: `
        <div class="kicker">Volume II · Lexicon</div>
        <h2 class="chapter-title">Words of the Dungeon</h2>
        <div class="taper-rule"></div>

        <table class="codex-table">
          <tbody id="glossary-tbody"></tbody>
        </table>
      `
    }
  ]
};
