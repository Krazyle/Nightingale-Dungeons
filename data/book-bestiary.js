// Volume III: The Field Bestiary
// Dedicated combat & monster reference volume — cleanly separated so you can add
// discovered weak weapons, 4-move patterns, and Battle Art counters as you play!

window.BOOK_BESTIARY = {
  id: "bestiary",
  volume: "Vol. III",
  title: "Field Bestiary",
  subtitle: "Monsters, Weak Weapons, Battle Arts & The Monarch",
  themeClass: "binding-bestiary",
  spreads: [
    {
      id: "b-combat",
      tabLabel: "I. Combat",
      title: "Combat, Stances & Battle Arts",
      folioLeft: "i",
      folioRight: "ii",
      keywords: "deterministic 4-move round 20 flee weak weapons field notes shifting stances aggressive balanced guarded 18 battle arts sword bow staff dagger mace spear",
      leftHtml: `
        <div class="kicker">Volume III · Martial Principles</div>
        <h2 class="chapter-title">Rules of Engagement</h2>
        <div class="taper-rule"></div>

        <p class="lead-para">
          Every battle in Nightingale is <strong>strictly deterministic</strong>. Identical weapon and stance choices against the same foe always produce the same result; only the monster's starting step in its repeating <strong>4-move loop</strong> is hidden.
        </p>

        <div class="codex-box">
          <div class="codex-box-title">Combat Constants</div>
          <p style="margin-bottom:5px;">• <strong>You always hit first.</strong> Party cards never change combat math.</p>
          <p style="margin-bottom:5px;">• <strong>Round 20 Cap:</strong> Forces a break-away—you take one more hit, get no drops, and continue the run (not a death).</p>
          <p style="margin-bottom:0;">• <strong>Fleeing (<span class="cmd">🏃 Flee</span>):</strong> Costs one monster hit; 0 drops, 0 XP, 0 room pay.</p>
        </div>

        <h3 class="section-head">Weak Weapons &amp; Field Notes</h3>
        <p style="font-size:12.5px;">
          Weak weapons deal bonus damage and are <strong>identical for all players</strong>. Field Notes mark <strong>✅</strong> (struck true) and <strong>❌</strong> (no opening). Weak weapons shift periodically as you level, turning old marks into <strong>❔</strong> to re-test.
        </p>
      `,
      rightHtml: `
        <div class="kicker">Volume III · Arsenal</div>
        <h2 class="chapter-title">Stances &amp; 18 Battle Arts</h2>
        <div class="taper-rule"></div>

        <p>Each of the <strong>6 weapons</strong> (<em>Sword, Bow, Staff, Dagger, Mace, Spear</em>) holds <strong>3 hidden Battle Arts</strong>—one per stance. An Art stays hidden until triggered (<span class="cmd">⚜️ New Battle Art</span>); several directly counter monster tricks.</p>

        <table class="codex-table">
          <thead><tr><th>Stance</th><th>Effect</th><th>Art Wakes</th></tr></thead>
          <tbody id="stances-tbody"></tbody>
        </table>

        <div class="marginalia">
          <strong>Field Tip:</strong> Carrying more than two weapons matters once weaknesses appear—expand your Weapon Rack through Town Hall upgrades (up to 6 weapons at Town 9).
        </div>
      `
    },
    {
      id: "b-monsters",
      tabLabel: "II. Beasts",
      title: "Known Monsters (I–V)",
      folioLeft: "iii",
      folioRight: "iv",
      keywords: "glow slime spiny thistle thorns wailing shade scream misty lurker mist swamp mutant regrow heal",
      leftHtml: `
        <div class="kicker">Volume III · Bestiary Entries I–III</div>
        <h2 class="chapter-title">Dungeon Beasts</h2>
        <div class="taper-rule"></div>

        <p style="font-size:12.5px;">You meet two monsters early and encounter more as you level. Each repeats its own 4-move pattern:</p>

        <div id="monsters-left"></div>
      `,
      rightHtml: `
        <div class="kicker">Volume III · Bestiary Entries IV–V</div>
        <h2 class="chapter-title">Deeper Threats</h2>
        <div class="taper-rule"></div>

        <div id="monsters-right"></div>
      `
    },
    {
      id: "b-monarch",
      tabLabel: "III. Monarch",
      title: "The Thistle Monarch & Hidden Laws",
      folioLeft: "v",
      folioRight: "vi",
      keywords: "thistle monarch pale monarch floor 10 thorn wall bloom wilt relic lv 53 hidden rules never tells you bestiary",
      leftHtml: `
        <div class="kicker">Volume III · Floor 10 Sovereign</div>
        <h2 class="chapter-title">The Thistle Monarch</h2>
        <div class="taper-rule"></div>

        <p class="lead-para">
          On some runs, the Thistle Monarch waits at the bottom of Floor 10. You face it with whatever HP Floors 1–9 left you, carrying <strong>one weapon</strong> for the entire fight and pre-selecting <strong>one stance for each of its three phases</strong>: <em>Thorn Wall</em> → <em>Bloom</em> → <em>Wilt</em>.
        </p>

        <div class="codex-box">
          <div class="codex-box-title">Pale Monarch &amp; Relics</div>
          <p style="margin-bottom:5px;"><strong>Pale Monarch:</strong> Your earliest Monarchs are always the colourless Pale variant. Later, Floor 1 warns <span class="cmd">A pale light waits below</span> on Pale runs so you can conserve HP.</p>
          <p style="margin-bottom:5px;"><strong>Monarch's Relics (5 total):</strong> First kill in each new level stretch drops a small permanent Relic.</p>
          <p style="margin-bottom:0;"><strong>Frequency:</strong> Raised by the <strong>Lv 53 Mastery</strong> unlock. Weak weapons shift as you level.</p>
        </div>
      `,
      rightHtml: `
        <div class="kicker">Volume III · Unwritten Laws</div>
        <h2 class="chapter-title">What the Dungeon Hides</h2>
        <div class="taper-rule"></div>

        <p>Nightingale hides the <em>answer</em>, never the <em>rule</em>. The official guide intentionally conceals four things:</p>

        <div class="codex-box">
          <ol class="codex-list">
            <li>Which weapons each monster is weak to, and when they shift.</li>
            <li>What each Battle Art is called or does before you trigger it.</li>
            <li>Exact probabilities behind rooms, Monarchs, Merchants, and traps.</li>
            <li>Exact numeric caps behind rewards that run dry (you only see the story line).</li>
          </ol>
        </div>

        <p style="font-size:12.5px;">Your personal finds are recorded in <strong>Field Notes</strong>, <strong>Field Journal</strong> (Town 6), and your private <strong>Bestiary</strong> page on <code>mazoku.cc</code>.</p>
      `
    }
  ]
};
