// Volume I: The Novice's Primer
// A plain-English, human-readable onboarding guide for brand-new players.
// Keep pages airy so every spread fits cleanly inside the fixed book frame with zero scrolling.

window.BOOK_PRIMER = {
  id: "primer",
  volume: "Vol. I",
  title: "Novice's Primer",
  subtitle: "A Day-One Guide to Nightingale Dungeon",
  themeClass: "binding-primer",
  spreads: [
    {
      id: "p-welcome",
      tabLabel: "I. Welcome",
      title: "Welcome & Core Terms",
      folioLeft: "i",
      folioRight: "ii",
      keywords: "tutorial starter kit discord currencies essence bloodstones moonstones blood core gu tickets",
      leftHtml: `
        <div class="kicker">Volume I · Getting Started</div>
        <h2 class="chapter-title">Welcome to Nightingale</h2>
        <div class="taper-rule"></div>

        <p class="lead-para">
          Nightingale Dungeon is played entirely inside Discord using <span class="cmd">/dungeon</span>. Typing that command opens your Town—or drops you back into an active run if you already started one.
        </p>

        <p>
          If this is your very first day, press <span class="cmd">📘 Tutorial</span> inside Town. It walks you through a five-minute practice run and hands you a <strong>Golden Amulet</strong> at the end.
        </p>

        <div class="codex-box">
          <div class="codex-box-title">Your Starter Kit</div>
          <p style="margin-bottom:4px;">• <strong>12 Essence</strong> (enough for your first 12 runs)</p>
          <p style="margin-bottom:4px;">• <strong>5 Basic Amulets</strong> (safety nets if you fall)</p>
          <p style="margin-bottom:4px;">• <strong>1 Pickaxe</strong> and your choice of a <strong>Tier 1 Sword or Bow</strong></p>
          <p style="margin-bottom:0;">• <strong>30 Wood</strong> and <strong>10 Stone</strong> for early crafting</p>
        </div>

        <p style="font-size:12.5px; color:var(--ink-soft);">
          <em>Read this volume first to learn the rhythm of the game. Once you're comfortable, flip to Vol. II (Codex) for exact tables and Vol. III (Bestiary) for combat.</em>
        </p>
      `,
      rightHtml: `
        <div class="kicker">Volume I · Before You Descend</div>
        <h2 class="chapter-title">Currencies &amp; Terms</h2>
        <div class="taper-rule"></div>

        <p>A handful of names show up right away. Here is what they mean in plain English:</p>

        <table class="codex-table">
          <tbody>
            <tr><td style="width:32%;"><strong>Essence</strong></td><td>Stamina for entering runs (1 per run). Refills 1 every hour.</td></tr>
            <tr><td><strong>Bloodstones</strong></td><td>Main dungeon currency earned from rooms, banking, and selling spares.</td></tr>
            <tr><td><strong>Moonstones</strong></td><td>Premium currency used for optional Essence buys and early Golden Amulets.</td></tr>
            <tr><td><strong>Blood Core</strong></td><td>A dungeon material used in crafting (including Basic Amulets).</td></tr>
            <tr><td><strong>Tickets &amp; Gu</strong></td><td>Special drops that transfer to your main Mazoku account when banked (<span class="cmd">/gacha</span>).</td></tr>
            <tr><td><strong>Pact &amp; Tally</strong></td><td>Passive run bonuses from your 3-card party. Cards never add combat stats.</td></tr>
            <tr><td><strong>Mastery</strong></td><td>Automatic unlocks as you level up—no skill points to spend.</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: "p-first-run",
      tabLabel: "II. First Run",
      title: "Your First Descent",
      folioLeft: "iii",
      folioRight: "iv",
      keywords: "five steps bank the run hp healing town sealed button colours forfeit active party",
      leftHtml: `
        <div class="kicker">Volume I · Step by Step</div>
        <h2 class="chapter-title">Your First Descent</h2>
        <div class="taper-rule"></div>

        <p class="lead-para">
          A run is a ten-floor trip into the dark. Everything you find waits inside your temporary <strong>Run Bag</strong> (<span class="cmd">🎒 Bag</span>) and only becomes permanently yours when you bank the run on Floor 10.
        </p>

        <div class="codex-box">
          <div class="codex-box-title">Five Steps to Bank a Run</div>
          <ol class="codex-list">
            <li>Type <span class="cmd">/dungeon</span> in Discord to open Town.</li>
            <li>Press <span class="cmd">➕ Create a party</span> and pick three cards you own.</li>
            <li>Press <span class="cmd">▶️ Start run</span> (1 Essence) and choose Sword or Bow.</li>
            <li>Pick a door on each floor and settle the room behind it.</li>
            <li>On Floor 10, press <span class="cmd">🏁 Bank the run</span> to bring your bag home.</li>
          </ol>
        </div>

        <div class="marginalia">
          <strong>Important Warning:</strong> Never trade, list, sell, or burn a card in your active party mid-run. Doing so immediately forfeits the entire run with zero loot kept.
        </div>
      `,
      rightHtml: `
        <div class="kicker">Volume I · Survival Basics</div>
        <h2 class="chapter-title">Three Rules to Remember</h2>
        <div class="taper-rule"></div>

        <p><strong>1. Nothing heals you inside.</strong> Fights, traps, risky mining, and fleeing all chip away at your HP. Always glance at your health bar before stepping into a monster room.</p>

        <p><strong>2. Town is sealed mid-run.</strong> You cannot forge gear, refine materials, or swap party cards until the run ends.</p>

        <p><strong>3. There is no Give Up button.</strong> You either reach Floor 10 and bank, escape early with a Golden Amulet outside a fight, or rely on a Basic Amulet if you fall.</p>

        <h3 class="section-head">Reading Discord's Button Colours</h3>
        <table class="codex-table">
          <tbody>
            <tr><td style="width:24%;"><strong>Green</strong></td><td>Moves the run forward (doors, <span class="cmd">👣 Move on</span>, <span class="cmd">▶️ Start run</span>).</td></tr>
            <tr><td><strong>Blue</strong></td><td>Choices inside a room (<span class="cmd">⚔️ Fight</span>, <span class="cmd">🏃 Flee</span>, <span class="cmd">🧺 Harvest</span>, traps).</td></tr>
            <tr><td><strong>Grey</strong></td><td>Menus and tabs (<span class="cmd">🎒 Bag</span>, <span class="cmd">🏠 Town</span>, <span class="cmd">Back</span>).</td></tr>
            <tr><td><strong>Red</strong></td><td>Risky or irreversible actions (<span class="cmd">💀 Accept the death</span>).</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: "p-rooms",
      tabLabel: "III. Rooms",
      title: "Rooms, Traps & Veins",
      folioLeft: "v",
      folioRight: "vi",
      keywords: "floors doors quiet corridor monster trap chest reliquary altar merchant veins pickaxe axe hammer harvest gamble reckless",
      leftHtml: `
        <div class="kicker">Volume I · Exploring Floors 1–10</div>
        <h2 class="chapter-title">Behind the Doors</h2>
        <div class="taper-rule"></div>

        <p class="lead-para">
          Floor 1 is always a safe Quiet Corridor. On Floors 2 through 9 you pick between up to three doors (<span class="cmd">⬅️ Left</span>, <span class="cmd">⬆️ Middle</span>, <span class="cmd">➡️ Right</span>), settle whatever waits inside, and move on. Floor 10 is either the exit or the boss's court.
        </p>

        <table class="codex-table">
          <tbody>
            <tr><td style="width:36%;"><strong>Quiet Corridor</strong></td><td>No danger; usually holds one or two material veins.</td></tr>
            <tr><td><strong>Something Waits</strong></td><td>A monster. Fight it or flee; veins here unlock after a kill.</td></tr>
            <tr><td><strong>A Trap</strong></td><td>Shows its exact HP damage upfront before you choose.</td></tr>
            <tr><td><strong>Abandoned Chest</strong></td><td>Free loot—just press <span class="cmd">Open it</span>.</td></tr>
            <tr><td><strong>Sealed Reliquary</strong></td><td>Rare loot, but requires a Lockpick to open.</td></tr>
            <tr><td><strong>Altar / Merchant</strong></td><td>Occasional special stops for crafting tickets or selling spares.</td></tr>
          </tbody>
        </table>
      `,
      rightHtml: `
        <div class="kicker">Volume I · Gathering &amp; Hazards</div>
        <h2 class="chapter-title">Working Veins &amp; Traps</h2>
        <div class="taper-rule"></div>

        <p><strong>Veins</strong> are where most crafting materials come from. Every vein tells you which tool it needs (Pickaxe, Axe, or Hammer) and what tier. Selecting a vein automatically equips the matching tool.</p>

        <div class="codex-box">
          <div class="codex-box-title">The Three Vein Actions</div>
          <p style="margin-bottom:4px;"><span class="cmd">🧺 Harvest</span> — Completely safe, small payout.</p>
          <p style="margin-bottom:4px;"><span class="cmd">🎲 Gamble</span> — Better payout, but can hurt you.</p>
          <p style="margin-bottom:0;"><span class="cmd">💥 Reckless</span> — Big payout, or it gives way.</p>
        </div>

        <h3 class="section-head">Handling Traps</h3>
        <p>Every trap reveals its exact HP damage before you choose whether to step around, force through, or disarm it with a Hammer. See <strong>Vol. II · Spread II</strong> for exact odds and payouts.</p>
      `
    },
    {
      id: "p-combat-town",
      tabLabel: "IV. Next Steps",
      title: "Combat & Town Basics",
      folioLeft: "vii",
      folioRight: "viii",
      keywords: "combat deterministic stances weak weapons town forge refinery crafting bench upgrade",
      leftHtml: `
        <div class="kicker">Volume I · Fighting &amp; Growing</div>
        <h2 class="chapter-title">How Combat Works</h2>
        <div class="taper-rule"></div>

        <p class="lead-para">
          Fights in Nightingale have <strong>no luck or dice</strong>. Before each fight you pick a weapon and a stance, and the outcome plays out deterministically—strength comes strictly from upgrading gear and reading the foe.
        </p>

        <p>As you level up, monsters develop <strong>weak weapons</strong> that deal bonus damage. Testing weapons carries no penalty for guessing wrong, and your <strong>Field Notes</strong> remember what worked.</p>

        <p style="font-size:12.5px; color:var(--ink-soft);">
          <em>See <strong>Vol. III · Field Bestiary</strong> for the three stances, Battle Arts, monster tricks, and the Floor 10 Monarch.</em>
        </p>
      `,
      rightHtml: `
        <div class="kicker">Volume I · Back in Town</div>
        <h2 class="chapter-title">Spending Your Loot</h2>
        <div class="taper-rule"></div>

        <p>Once you bank a run, <span class="cmd">🏠 Town</span> is where you turn raw loot into permanent progress:</p>

        <div class="codex-box">
          <div class="codex-box-title">Your Core Town Stations</div>
          <p style="margin-bottom:5px;"><strong>Forge:</strong> Level up weapons, armor, and tools. Better gear raises your <em>Workshop Bonus</em> on every banked run.</p>
          <p style="margin-bottom:5px;"><strong>Refinery:</strong> Turns raw vein loot into refined ingots and goods.</p>
          <p style="margin-bottom:5px;"><strong>Crafting Bench:</strong> Makes Lockpicks, Basic/Golden Amulets, and optional Essence.</p>
          <p style="margin-bottom:0;"><strong>Town Hall:</strong> Deliver materials to raise your Town level, unlocking more Weapon Rack slots, Bounties, and party slots.</p>
        </div>

        <div class="marginalia">
          <strong>Where to Go Next:</strong> Switch to <strong>Vol. II · Adventurer's Codex</strong> for exact tables and Pacts, or <strong>Vol. III · Field Bestiary</strong> for monster tricks and the Thistle Monarch.
        </div>
      `
    }
  ]
};
