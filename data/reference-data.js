// Pure structured reference data for Nightingale Dungeon.
// Edit this file to add new Pacts, Tally Gifts, Monsters, Town levels, Mastery milestones, or Glossary terms.
// The UI, edge tabs, filters, and instant search automatically update when you run `npm run build:html`.

window.HANDBOOK_DATA = {
  outcomes: [
    {
      id: "bank",
      label: "Floor 10 Bank",
      stamp: "Banked",
      bag: "100% kept",
      pay: "+67 Bloodstones",
      tickets: "100% kept (/gacha)",
      credit: "Counts for Milestones, Bounties & Lessons",
      note: "Press 🏁 Bank the run on Floor 10. Every path holds 67–250 Bloodstones across its rooms, plus 67 Bloodstones of path pay on banking."
    },
    {
      id: "golden",
      label: "Golden Amulet",
      stamp: "Escaped · Banked",
      bag: "100% kept",
      pay: "+67 Bloodstones",
      tickets: "100% kept (/gacha)",
      credit: "Counts as a banked run",
      note: "Use 🪬 Escape in any room OUTSIDE a fight (cannot be used in combat or after falling). Unreached floors pay nothing."
    },
    {
      id: "basic_norm",
      label: "Basic Amulet (Normal)",
      stamp: "Revived · 50% HP",
      bag: "35–75% (50–85% Lv 14+)",
      pay: "Full if later banked",
      tickets: "Lost (not saved)",
      credit: "Expedition continues",
      note: "A 🧿 Basic Amulet revives you at 50% HP and keeps part of your Bloodstones and materials—never tickets or Gu."
    },
    {
      id: "basic_boss",
      label: "Basic vs. Monarch",
      stamp: "Banked · No Kill",
      bag: "35–75% (50–85% Lv 14+)",
      pay: "None (0)",
      tickets: "Lost (not saved)",
      credit: "Banked run only (NOT a Monarch kill)",
      note: "Reviving against the Thistle Monarch ends the run immediately as a banked run with your kept bag and no path pay."
    },
    {
      id: "flee_boss",
      label: "Flee Monarch",
      stamp: "Retreat · Banked",
      bag: "100% (no Monarch loot)",
      pay: "+67 Bloodstones",
      tickets: "50% Starter tickets kept",
      credit: "Counts as banked & for Lessons; no Relic",
      note: "Fleeing Floor 10 saves your bag and path pay, forfeiting the Monarch's loot, Relic, and half your Starter tickets."
    },
    {
      id: "forfeit",
      label: "Fall / Forfeit",
      stamp: "Lost",
      bag: "0% (all lost)",
      pay: "None (0)",
      tickets: "All lost",
      credit: "Counts nothing",
      note: "Dying without a Basic Amulet—or trading, listing, selling, or burning any card in your active party mid-run—forfeits everything."
    }
  ],

  traps: [
    { cmd: "🚶 Step Around", risk: "Always costs some HP", payout: "Half pay" },
    { cmd: "💪 Force Through", risk: "Pass clean OR take full trap damage", payout: "Full (if clean) / None (if hit)" },
    { cmd: "🔨 Disarm (Hammer)", risk: "75% / 85% / 95% clean at Tier 1 / 2 / 3", payout: "Always full pay (even on fail)" }
  ],

  monsters: [
    { name: "Glow Slime", trick: "No trick. A straightforward starter foe for learning deterministic fights." },
    { name: "Spiny Thistle", trick: "Hits ignore your defence, and Thorns reflect part of your own hit back at you." },
    { name: "Wailing Shade", trick: "Wails, takes a quiet round, then unleashes Scream—a very heavy hit." },
    { name: "Misty Lurker", trick: "Mist weakens your next hit and strengthens its own next hit." },
    { name: "Swamp Mutant", trick: "Regrows (heals itself). Landing a weak-weapon hit on that round stops the heal." }
  ],

  stances: [
    { cmd: "⚖️ Balanced", effect: "Even exchange — no change either way", artTier: "Tier 1 weapon (Iron)" },
    { cmd: "💢 Aggressive", effect: "Hit harder, take more damage", artTier: "Tier 2 weapon (Tempered)" },
    { cmd: "🧱 Guarded", effect: "Hit softer; heavy hits hurt far less", artTier: "Tier 3 weapon (Obsidian)" }
  ],

  pacts: [
    { name: "Rich Veins", cat: "veins", desc: "More veins in Corridors, Chests, and Reliquaries." },
    { name: "Prospector", cat: "veins", desc: "+60% Crystal, Coal, Blood Core, and Obsidian Ore from veins." },
    { name: "Woodcutter", cat: "veins", desc: "Axe veins pay +80%." },
    { name: "Trophy Hunter", cat: "veins", desc: "Monster and Monarch drops ×2.5." },
    { name: "Reliquary Key", cat: "veins", desc: "More Reliquaries, richer inside (a Lockpick is still needed)." },
    { name: "Ticket Scent", cat: "tickets", desc: "+2 Starter tickets per banked run." },
    { name: "Altar's Call", cat: "tickets", desc: "Guarantees an Altar on floors 4–7; +1 Starter ticket there." },
    { name: "Trader's Trail", cat: "tickets", desc: "Announces an Altar on the floor; Chest exits are marked ✨." },
    { name: "Merchant's Favour", cat: "boss", desc: "Preview the next Merchant's 5 items; barter at the stall." },
    { name: "Champion's Gate", cat: "boss", desc: "No Monarch this run? A covered door may open after Floor 9." },
    { name: "Battle Lore", cat: "xp", desc: "Monster kills pay +70% XP." },
    { name: "Chronicler", cat: "xp", desc: "Banked runs pay +25% XP." },
    { name: "Lure", cat: "rooms", desc: "More Monster rooms (40%); cleared rooms often hold a second vein." },
    { name: "Repel", cat: "rooms", desc: "Fewer Monster rooms (10%); Corridors often hold a third vein." },
    { name: "Light Feet", cat: "info", desc: "Trap exits are marked 🪤; Hammer disarms pay more." },
    { name: "Safe Passage", cat: "info", desc: "Shows Danger Read (Safe, Risky, or Deadly) before each fight." },
    { name: "Danger Sense", cat: "info", desc: "Below 50% HP, Monster exits are marked ⚔️ and Chest exits ✨." },
    { name: "Keen Eye", cat: "info", desc: "On floors 2–7, one exit per floor reveals its room." },
    { name: "Hindsight", cat: "info", desc: "Compares each fight with your best one; Reliquary exits marked." }
  ],

  tallyGifts: [
    { name: "Monarch's Purse", desc: "+1 Gu on each of the first 2 Monarch kills of the day." },
    { name: "Spare Stub", desc: "+1 Starter ticket on each of the first 3 banked runs of the day." },
    { name: "Cinder Pouch", desc: "+3 Coal, +3 Blood Core per banked run (each if found in the run)." },
    { name: "Forager's Bundle", desc: "+1 Lurker Teeth, +4 Aloe, +4 Dirt (each if found in the run)." },
    { name: "Quartermaster's Crate", desc: "+5 Wood, Stone, Iron Scraps, Bones (each if found)." }
  ],

  townLevels: [
    { town: "Town 1 (Lv 1)", unlocks: "Town Hall · Mastery & Lessons · Weapon Rack: carry 2 · Bulk Refining: 1/press" },
    { town: "Town 2 (Lv 3)", unlocks: "War Table · Battle Plans: 1 · Notice Board · Bounties/day: 1" },
    { town: "Town 3 (Lv 8)", unlocks: "Weapon Rack: carry 3 · Bulk Refining: 5/press" },
    { town: "Town 4 (Lv 14)", unlocks: "Weapon Rack: carry 4 · Battle Plans: 2" },
    { town: "Town 5 (Lv 20)", unlocks: "Bounties/day: 2 · Great Bounty · Town Orders/day: 1 · Bulk Refining: 10/press · 3 party slots" },
    { town: "Town 6 (Lv 26)", unlocks: "Field Journal · Battle Plans: 3" },
    { town: "Town 7 (Lv 33)", unlocks: "Weapon Rack: carry 5 · Relic Shelf · Refinery: 2 recipes/press · Town Orders/day: 2 · Mixed & Refined Orders" },
    { town: "Town 8 (Lv 40)", unlocks: "<strong>S1:</strong> Bounties/day: 3<br><strong>S2:</strong> Battle Plans: 5, auto-apply<br><strong>S3:</strong> Free Bounty re-rolls/day: 1" },
    { town: "Town 9 (Lv 48)", unlocks: "<strong>S1:</strong> Bulk Refining: 25/press, Refine all<br><strong>S2:</strong> Town Orders/day: 3<br><strong>S3:</strong> Weapon Rack: carry 6 · Hunt &amp; Rush Orders" },
    { town: "Town 10 (Lv 54)", unlocks: "<strong>S1:</strong> Bounties/day: 4<br><strong>S2:</strong> Town Orders/day: 4, Refinery: 3 recipes/press<br><strong>S3:</strong> Free Bounty re-rolls/day: 2 · 5 party slots" }
  ],

  bounties: [
    { name: "Cull", task: "Kill 3 of one named monster (2 before Town 8)." },
    { name: "Weapon Trial", task: "Win 3 fights with one named weapon." },
    { name: "Prospect", task: "Work 12 veins." },
    { name: "Clean Hands", task: "Bank 2 runs without fleeing." },
    { name: "Curious", task: "Win a fight with a weapon + stance pair unused on that monster since it last shifted." },
    { name: "Trapper", task: "Disarm 2 traps with the Hammer." },
    { name: "Crown Hunt", task: "Beat the Thistle Monarch (1 needed)." },
    { name: "Full Rack", task: "Win fights with 4 different weapons." }
  ],

  lessons: [
    { lv: "Lv 2", name: "Stand your ground" },
    { lv: "Lv 3", name: "Press the attack" },
    { lv: "Lv 4", name: "Better company" },
    { lv: "Lv 5", name: "Know your tools" },
    { lv: "Lv 6", name: "Read the rock" },
    { lv: "Lv 8", name: "Count the prints" },
    { lv: "Lv 8", name: "Arts and craft" },
    { lv: "Lv 11", name: "A weapon for every beast" },
    { lv: "Lv 12", name: "It struck true" },
    { lv: "Lv 15", name: "Three moods of a Monarch" }
  ],

  mastery: [
    { lv: "Lv 1", unlock: "Crafting Bench 1 buildable; Lockpicks recipe" },
    { lv: "Lv 2", unlock: "Weapon & Tool Forge 1; Sword & Bow recipes; Tier 1 gear" },
    { lv: "Lv 7", unlock: "Basic Amulets cost half the Blood Core" },
    { lv: "Lv 8", unlock: "Smelting Refinery 1; Iron Ingot" },
    { lv: "Lv 13", unlock: "Forgotten Altar Event ticket recipe" },
    { lv: "Lv 14", unlock: "Basic Amulet bag retention rises to 50–85% (from 35–75%)" },
    { lv: "Lv 16", unlock: "Weapon & Tool Forge 2" },
    { lv: "Lv 17", unlock: "Weapon Tier 2 (Tempered)" },
    { lv: "Lv 19", unlock: "Crafting Bench 2 (material-only Golden Amulet recipe)" },
    { lv: "Lv 20", unlock: "Armor Tier 2 (Tempered)" },
    { lv: "Lv 24", unlock: "Tool Tier 2 (2 uses/room; Pickaxe opens Crystal Seams)" },
    { lv: "Lv 30", unlock: "Smelting Refinery 2" },
    { lv: "Lv 33", unlock: "Forgotten Altar Shiny ticket recipe" },
    { lv: "Lv 36", unlock: "Weapon & Tool Forge 3" },
    { lv: "Lv 38", unlock: "Weapon Tier 3 (Obsidian)" },
    { lv: "Lv 40", unlock: "Armor Tier 3 (Obsidian)" },
    { lv: "Lv 42", unlock: "Forgotten Altar cap rises to 6 offerings/recipe per visit" },
    { lv: "Lv 44", unlock: "Tool Tier 3 (3 uses/room)" },
    { lv: "Lv 46", unlock: "Crafting Bench 3 (Essence cap 24)" },
    { lv: "Lv 53", unlock: "Increased Monarch encounter rate" }
  ],

  milestonesBanked: [
    { count: "1", reward: "Golden Amulet ×1" },
    { count: "10", reward: "Golden Amulet ×1" },
    { count: "25", reward: "Golden Amulet ×1" },
    { count: "50", reward: "Golden Amulet ×1" },
    { count: "300", reward: "Golden Amulet ×5" },
    { count: "1,000", reward: "Golden Amulet ×10" },
    { count: "2,500", reward: "Golden Amulet ×25" }
  ],

  milestonesMonarch: [
    { count: "1", reward: "Golden Amulet ×1" },
    { count: "25", reward: "Bloodstones ×5,000" },
    { count: "150", reward: "Bloodstones ×50,000" },
    { count: "600", reward: "Bloodstones ×250,000" }
  ],

  glossary: [
    { term: "Battle Art", def: "Hidden power of one weapon in one stance (18 total across 6 weapons × 3 stances)." },
    { term: "Field Notes / Journal", def: "Personal combat discovery log (start / Town 6; full private view on mazoku.cc Bestiary)." },
    { term: "Monarch's Relics", def: "Five small permanent rewards for your first Monarch kill in each new level bracket." },
    { term: "Parties", def: "Saved three-card party setups (1 slot at start, 3 at Town 5, 5 at Town 10)." },
    { term: "Town Works", def: "Material deliveries paid at the Town Hall to raise Town (Town 1–10)." },
    { term: "War Table / Battle Plan", def: "Saved weapon and stance presets per monster (Town 2; auto-applied at Town 8 S2)." },
    { term: "Weapon Rack", def: "Maximum forged weapons carried into a run (grows from 2 to 6 via Town)." },
    { term: "Workshop Bonus", def: "Extra payout added to every banked run, scaled by your gear and Forge stations." }
  ]
};
