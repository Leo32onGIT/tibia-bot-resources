/* =====================================================================
   Violent Bot — channel demos.

   Everything a visitor sees in the mock Discord client. The message
   shapes are transcribed from the bot itself (tibia-bot @ dev); each
   block cites the file it came from so the two can be compared when the
   bot changes.

   The data is NOT live. It is a defined pool recombined into a rotation
   long enough that a reader will not catch it repeating — see ROTATION.
   ===================================================================== */
(function () {
'use strict';

/* =====================================================================
   1. EMOJI
   ===================================================================== */

/* Discord renders Unicode emoji as Twemoji, so a system font would look
   wrong on Windows in particular. Vendored under assets/img/demo/twemoji/. */
var TW = 'assets/img/demo/twemoji/';
var UNI = {
  shield:         ['1f6e1', '🛡️'],
  snowflake:      ['2744',  '❄️'],
  fire:           ['1f525', '🔥'],
  bow_and_arrow:  ['1f3f9', '🏹'],
  fist:           ['1f44a-1f3fd', '👊🏽'],
  hatching_chick: ['1f423', '🐣'],
  zap:            ['26a1',  '⚡'],
  zzz:            ['1f4a4', '💤'],
  gear:           ['2699',  '⚙️'],
  robot:          ['1f916', '🤖'],
  dagger:         ['1f5e1', '🗡️'],
  crossed_swords: ['2694',  '⚔️'],
  link:           ['1f517', '🔗'],
  green_circle:   ['1f7e2', '🟢'],
  yellow_circle:  ['1f7e1', '🟡'],
  calendar:       ['1f4c5', '📅'],
  globe:          ['1f310', '🌐'],
  pushpin:        ['1f4cc', '📌'],
  next_track:     ['23ed', '⏭️'],
  scissors:       ['2702',  '✂️'],
  camera:         ['1f4f7', '📷'],
  no_bell:        ['1f515', '🔕'],
  bar_chart:      ['1f4ca', '📊']
};

/* Custom server emoji, ids verbatim from
   tibia-bot/src/main/resources/discord.conf (the "Custom Emojis" block).
   Vendored from tibia-bot/src/main/resources/discord emojis/. */
var CUSTOM = {
  guild:      'allyguild',    /* <:guild:1077165703473418290>      */
  otherguild: 'neutralguild', /* <:otherguild:1077165707025985646> */
  enemyguild: 'enemyguild',   /* <:enemyguild:1153668299310252032> */
  ally:       'ally',         /* <:ally:1191747022043234445>       */
  enemy:      'enemy',        /* <:enemy:1153654156423336066>      */
  exiva:      'exiva',        /* <:exiva:1025866744918716416>      */
  indent:     'indent',       /* <:indent:1025915320285798451>     */
  nemesis:    'nemesis',      /* <:nemesis:1024708740810821662>    */
  levelup:    'levelup',      /* <:levelup:1075222553624326164>    */
  daily:      'daily',        /* <:daily:1133349016814485584>      */
  satchel:    'satchel',      /* <:satchel:1030348072577945651>    */
  letter:     'letter',       /* <:letter:1195388031755096114>     */
  gold:       'gold',         /* <:gold:1133502093039251486>       */
  boss:       'boss',         /* <:boss:1195770698401075281>       */
  creature:   'creature',     /* <:creature:1548349730650591233>   */
  masslog:    'masslog',      /* <:masslog:1505437547717988503>    */
  yes:        'yes',          /* <:yes:1135988738565099550>        */
  raid:       'raid',         /* <:raid:1552190974762033254>       */
  gbe:        'gbe',          /* <:gbe:1557138111601967124>        */
  violentbot: 'violentbot',   /* <:violentbot:1211605302646939689> */
  analytics:  'analytics',    /* the client's Analytics Selector, on a spawn's Info */
  jadedragonhead: 'jadedragonhead', /* <:jadedragonhead:1551490654490591283> */
  /* The notifications channel's five role icons and the server-save block. */
  inq:        'inq',          /* <:inq:1025103806851199078>        */
  hazard:     'hazard',       /* <:hazard:1148373566077816922>     */
  bounty:     'bounty',       /* <:bounty:1537339697624256524>     */
  archfoe:    'archfoe',      /* <:archfoe:1024710113728155738>    */
  drome:      'drome',        /* <:drome:1507620940278923294>      */
  dreamscar:  'dreamscar.gif', /* <a:dreamscar:1504728980010438717> */
  /* The statistics post. `news` leads the date, `lvldown` is experience
     LOST (the board uses a different icon from the one for gained, which
     is what lets the direction read before the number does), and
     `skillshield` is SkillEmojis.icon for a Shielding advance. */
  news:        'news.gif',      /* <a:news:1547509125951389727>      */
  lvldown:     'lvldown',       /* <:lvldown:1547314973213196289>    */
  skillshield: 'skillshield.gif', /* <a:shield:1546168089207373856>  */
  /* Bar segments. Discord leaves a gap between adjacent custom emoji, so
     a bar cannot be tiled from one piece — it needs a rounded start,
     square middles and a rounded end, three shapes per colour. */
  green_start: 'green_start', green_mid: 'green_mid', green_end: 'green_end',
  red_start:   'red_start',   red_mid:   'red_mid',   red_end:   'red_end',
  empty_start: 'empty_start', empty_mid: 'empty_mid', empty_end: 'empty_end',
  /* statistics/SpecialKills — the quest bosses the daily post calls out by
     name on the day they die. All five are animated. */
  plunder:    'plunder.gif',    /* <a:plunder:1547928770554372096>    */
  phosphorus: 'phosphorus.gif', /* <a:phosphorus:1547928790653607956> */
  soulwar:    'soulwar.gif',    /* <a:soulwar:1547928746189918258>    */
  bakragore:  'bakragore.gif',  /* <a:bakragore:1547928812388622366>  */
  primal:     'primal.gif'      /* <a:primal:1548281927155458099>     */
};
var EMOJI_DIR = 'assets/img/demo/emoji/';

function uni(name, big) {
  var m = UNI[name];
  if (!m) return '';
  return '<img class="e' + (big ? ' big' : '') + '" src="' + TW + m[0] + '.svg" alt="" data-fb="' + m[1] + '">';
}
function custom(name) {
  var f = CUSTOM[name];
  if (!f) return '';
  /* Animated server emoji keep their own extension; everything else is a png. */
  var file = f.indexOf('.') > -1 ? f : f + '.png';
  /* A bar segment is drawn flush against its neighbours — the default
     emoji margin leaves a hairline between the colours, and the whole
     point of the start/mid/end shapes is that the run reads as one bar. */
  var bar = /^(green|red|empty)_(start|mid|end)$/.test(name) ? ' barseg' : '';
  return '<img class="e' + bar + '" src="' + EMOJI_DIR + file + '" alt="" data-fb="">';
}

/* presentation/Emojis.scala — vocation resolved by its last word, so
   "Elite Knight" and "Exalted Monk" reach the base vocation. */
var VOC_EMOJI = {
  knight: 'shield', druid: 'snowflake', sorcerer: 'fire',
  paladin: 'bow_and_arrow', monk: 'fist', none: 'hatching_chick'
};
/* The shortcode form, for anything that will pass through md(). The bot
   emits exactly this (presentation/Emojis.vocEmoji), and rendering the
   <img> early would only get escaped again on the way through. */
function vc(v) { return ':' + (VOC_EMOJI[v] || 'hatching_chick') + ':'; }

/* =====================================================================
   2. MARKDOWN
   Fixtures hold the literal strings the bot emits, so this has to
   understand what Discord understands.
   ===================================================================== */

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function rel(sec) {
  var a = Math.max(1, Math.round(sec));
  if (a < 60) return a + ' second' + (a === 1 ? '' : 's') + ' ago';
  var m = Math.round(a / 60);
  if (m < 60) return m + ' minute' + (m === 1 ? '' : 's') + ' ago';
  var h = Math.round(m / 60);
  if (h < 24) return h + ' hour' + (h === 1 ? '' : 's') + ' ago';
  var d = Math.round(h / 24);
  return d + ' day' + (d === 1 ? '' : 's') + ' ago';
}
function relFuture(sec) {
  var a = Math.max(1, Math.round(sec));
  if (a < 60) return 'in ' + a + ' second' + (a === 1 ? '' : 's');
  var m = Math.round(a / 60);
  if (m < 60) return 'in ' + m + ' minute' + (m === 1 ? '' : 's');
  var h = Math.round(m / 60);
  if (h < 24) return 'in ' + h + ' hour' + (h === 1 ? '' : 's');
  var d = Math.round(h / 24);
  return 'in ' + d + ' day' + (d === 1 ? '' : 's');
}

/* setup/ChannelService WorldRole colours, so a ping reads in its role's colour. */
var ROLE_COLOURS = {
  'Fullbless': '#009c46', 'Rare Boss': '#a44ce6', 'PVP': '#dc0000', 'Masslog': '#dbaf48', 'Bounty': '#8b4513'
};

/* ServerSaveCard.smallCaps: only a to z have small capitals. */
function smallCaps(text) {
  var small = 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ';
  return text.toLowerCase().replace(/[a-z]/g, function (ch) { return small.charAt(ch.charCodeAt(0) - 97); });
}

function md(text, ago) {
  var s = esc(text);
  /* <t:N:R> where N is an OFFSET, not an epoch:
       0        the message's own age (every death and level line)
       positive that far ahead   -> "in 2 days"
       negative that far behind  -> "3 hours ago" */
  s = s.replace(/&lt;t:(-?\d+):R&gt;/g, function (_, n) {
    var off = parseInt(n, 10);
    var text = off > 0 ? relFuture(off) : off < 0 ? rel(-off) : rel(ago);
    /* Discord tints a rendered timestamp so it reads as a value the client
       computed rather than as words the author typed. */
    return '<span class="dc-ts">' + text + '</span>';
  });
  s = s.replace(/&lt;a?:([a-z_]+):\d*&gt;/g, function (_, n) { return custom(n); });
  s = s.replace(/:([a-z_]+):/g, function (m0, n) { return UNI[n] ? uni(n) : m0; });
  /* Link text may itself contain one bracketed pair: the bot appends a
     killer's level as "[498]", giving "[Kenn Doll [498]](url)". */
  s = s.replace(/\[((?:[^[\]]|\[[^\]]*\])+)\]\(([^)]+)\)/g,
                '<a href="$2">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/@([A-Za-z ]+)@/g, function (_, name) {
    var c = ROLE_COLOURS[name.replace(WORLD + ' ', '')];
    return '<span class="dc-mention' + (c ? ' role" style="--rc:' + c : '') + '">@' + name + '</span>';
  });
  /* ## and ### headings, line-scoped.

     The surrounding text is white-space: pre-wrap, so a newline left on
     either side of a heading renders as a line break ON TOP of the
     heading's own block margin. Blocks therefore absorb their own
     separators, and only two consecutive plain lines are rejoined with a
     newline. */
  var lines = s.split('\n');
  var out = '';
  var prevBlock = true;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i], block = false, html;
    /* `first` rather than :first-child — a heading preceded only by a TEXT
       node is still the first ELEMENT child, so :first-child was zeroing the
       top margin of headings that do have text above them (every boosted
       post). Only a heading that truly opens the description gets it. */
    var lead = i === 0 ? ' first' : '';
    if (line.indexOf('### ') === 0) { html = '<div class="h3' + lead + '">' + line.slice(4) + '</div>'; block = true; }
    else if (line.indexOf('-# ') === 0) { html = '<div class="sub">' + line.slice(3) + '</div>'; block = true; }
    else if (line.indexOf('## ') === 0) { html = '<div class="h2' + lead + '">' + line.slice(3) + '</div>'; block = true; }
    else html = line;
    if (i > 0 && !block && !prevBlock) out += '\n';
    out += html;
    prevBlock = block;
  }
  return out;
}

/* =====================================================================
   3. COLOURS
   The literal ints the bot sets, from presentation/Embeds.scala,
   DeathEmbeds.scala, GuildActivity.scala and RespawnEmbeds.scala.
   ===================================================================== */
var C = {
  brand:    '#2F3136', /* 3092790  BrandColor / neutral death default */
  greyGuild:'#45474D', /* 4540237  neutral, untracked guild, PvE      */
  bone:     '#E2E2E2', /* 14869218 neutral killed by a player         */
  red:      '#D22929', /* 13773097 EnemyRed / an ALLY died            */
  green:    '#00904D', /* 36941    AllyGreen / an ENEMY died          */
  purple:   '#B072FF', /* 11563775 NemesisPurple                      */
  yellow:   '#DBAF48', /* 14397256 AutomaticColor / neutral activity  */
  free:     '#2ECC71'  /* 3066993  RespawnEmbeds.FreeColor            */
};

/* =====================================================================
   4. DATA POOLS
   ===================================================================== */

var VOCS = ['knight', 'druid', 'sorcerer', 'paladin', 'monk'];

var NAMES = [
  'Meudruid Eousado', 'Compa Bombbinha', 'Geraverunt', 'Gilgaladx', 'Yieck Juarez',
  'Forny Talthoril', 'Chukky Mage', 'Bari Azarde', 'Mad Grunhol', 'Tony Joeru',
  'Rockstar Palo', 'Futellozky', 'Fivio Mortxl', 'Litana Lights', 'Highflyerk',
  'Eternal Aryzita', 'Mictlan Tlatoani', 'Eternal Borbo', 'Nohelle Knight',
  'Romeu Semjuliet', 'Mad Chelsea', 'Trackzero', 'Kenn Doll', 'Luisa Ackerman',
  'Useless Flamingo', 'Elistan Longbow', 'Killa Blob', 'Simple Codee', 'Diz zles',
  'Frankirivers', 'Skull Cupcake', 'Macky Daemon', 'Soul Naga', 'Compa Joselii',
  'Chapitoo Raton', 'Welloxide', 'Jazz Ysoler', 'Pochita Milei', 'Chukky Sorc',
  'Enrryk', 'Streth Wuel', 'Lucychild', 'Patow Saints', 'Princesita Phriana',
  'Mad Lottie', 'Activvist', 'Eazssy', 'Mago Torpe', 'Tonyrgv', 'Thurianx',
  'Borreverunt', 'Kaladin Storm', 'Vexor Nightfall', 'Ruby Ashfell',
  'Grim Halloway', 'Silent Brann', 'Oda Nobunata', 'Pyre Velasques',
  'Neko Bandit', 'Iron Wolfsson', 'Salty Dredge', 'Mira Vantas'
];

var GUILDS = {
  ally:    ['Loyalty', 'Bright Side', 'Sanctuary'],
  enemy:   ['Flawless Victory', 'Nopalovers', 'Mortal Kombat'],
  neutral: ['Red Rose', 'Wanderers', 'The Kingsmen', 'Silent Order']
};
var RANKS = ['Leader', 'Vice Leader', 'Warloyal', 'One', 'Veteran', 'Recruit', 'Member', 'Elite'];

/* Creature sprites. `f` is the TibiaWiki file name the bot would build
   via Urls.creatureFileName; the site serves a vendored copy of it from
   assets/img/demo/creatures/. `lo`/`hi` band the levels it plausibly kills,
   so a generated death never reads as nonsense (a level-8 druid is not
   killed by a Juggernaut). */
var CREATURES = [
  { n: 'rotworm',              f: 'Rotworm',              lo: 8,   hi: 45 },
  { n: 'wasp',                 f: 'Wasp',                 lo: 8,   hi: 40 },
  { n: 'cyclops',              f: 'Cyclops',              lo: 15,  hi: 60 },
  { n: 'orc berserker',        f: 'Orc_Berserker',        lo: 15,  hi: 60 },
  { n: 'ghoul',                f: 'Ghoul',                lo: 20,  hi: 70 },
  { n: 'minotaur mage',        f: 'Minotaur_Mage',        lo: 20,  hi: 70 },
  { n: 'mutated rat',          f: 'Mutated_Rat',          lo: 40,  hi: 110 },
  { n: 'demon skeleton',       f: 'Demon_Skeleton',       lo: 40,  hi: 120 },
  { n: 'giant spider',         f: 'Giant_Spider',         lo: 50,  hi: 130 },
  { n: 'dragon lord',          f: 'Dragon_Lord',          lo: 60,  hi: 150 },
  { n: 'blood beast',          f: 'Blood_Beast',          lo: 80,  hi: 200 },
  { n: 'hydra',                f: 'Hydra',                lo: 80,  hi: 180 },
  { n: 'serpent spawn',        f: 'Serpent_Spawn',        lo: 90,  hi: 200 },
  { n: 'medusa',               f: 'Medusa',               lo: 90,  hi: 200 },
  { n: 'frost dragon',         f: 'Frost_Dragon',         lo: 100, hi: 220 },
  { n: 'nightmare',            f: 'Nightmare',            lo: 100, hi: 220 },
  { n: 'behemoth',             f: 'Behemoth',             lo: 120, hi: 260 },
  { n: 'undead dragon',        f: 'Undead_Dragon',        lo: 140, hi: 300 },
  { n: 'destroyer',            f: 'Destroyer',            lo: 140, hi: 280 },
  { n: 'warlock',              f: 'Warlock',              lo: 140, hi: 280 },
  { n: 'cursed book',          f: 'Cursed_Book',          lo: 180, hi: 400 },
  { n: 'burning book',         f: 'Burning_Book',         lo: 180, hi: 400 },
  { n: 'weakened frazzlemaw',  f: 'Weakened_Frazzlemaw',  lo: 180, hi: 380 },
  { n: 'lizard chosen',        f: 'Lizard_Chosen',        lo: 180, hi: 360 },
  { n: 'grim reaper',          f: 'Grim_Reaper',          lo: 200, hi: 420 },
  { n: 'juggernaut',           f: 'Juggernaut',           lo: 220, hi: 460 },
  { n: 'dark torturer',        f: 'Dark_Torturer',        lo: 200, hi: 420 },
  { n: 'guzzlemaw',            f: 'Guzzlemaw',            lo: 250, hi: 500 },
  { n: 'choking fear',         f: 'Choking_Fear',         lo: 250, hi: 500 },
  { n: 'silencer',             f: 'Silencer',             lo: 250, hi: 500 },
  { n: 'vexclaw',              f: 'Vexclaw',              lo: 280, hi: 560 },
  { n: 'hellflayer',           f: 'Hellflayer',           lo: 280, hi: 560 },
  { n: 'lava golem',           f: 'Lava_Golem',           lo: 300, hi: 600 },
  { n: 'cobra assassin',       f: 'Cobra_Assassin',       lo: 300, hi: 700 },
  { n: 'werelioness',          f: 'Werelioness',          lo: 200, hi: 450 },
  { n: 'true dawnfire asura',  f: 'True_Dawnfire_Asura',  lo: 300, hi: 700 },
  { n: 'falcon knight',        f: 'Falcon_Knight',        lo: 320, hi: 700 },
  { n: 'burster spectre',      f: 'Burster_Spectre',      lo: 320, hi: 700 }
];

/* Bosses in Config.notableCreatures — these turn a death purple and
   fire the nemesis poke (TibiaBot.scala:1147-1151). */
var BOSSES = [
  { n: 'Ferumbras',             f: 'Ferumbras' },
  { n: 'Morgaroth',             f: 'Morgaroth' },
  { n: 'Ghazbaran',             f: 'Ghazbaran' },
  { n: 'Orshabaal',             f: 'Orshabaal' },
  { n: 'Zulazza the Corruptor', f: 'Zulazza_the_Corruptor' }
];

/* Environmental damage types, keyed exactly as presentation/DeathEffect
   keys them. Copies of discord/effects/, which the page never links. */
var FX = 'assets/img/demo/effects/';
var EFFECTS = [
  { n: 'fire',       f: FX + 'Fire.gif' },
  { n: 'energy',     f: FX + 'Red_Sparkles_Effect.gif' },
  { n: 'drowning',   f: FX + 'Reaper_Effect.gif' },
  { n: 'ice',        f: FX + 'Ice_Explosion_Effect.gif' },
  { n: 'life drain', f: FX + 'Red_Sparkles_Effect.gif' },
  { n: 'death',      f: FX + 'Death_Effect.gif' }
];
var PVP_GIF = FX + 'Phantasmal_Ooze.gif';
var SUICIDE_GIF = FX + 'Ghost_Smoke_Effect.gif';

function creatureImg(f) { return 'assets/img/demo/creatures/' + f + '.gif'; }

/* Respawns, verbatim rows from tibia-bot/src/main/resources/respawns.json.
   displayName is "{code} — {name}" (RespawnEmbeds.claimCard). */
var SPAWNS = [
  { code: '901',   region: 'Liberty Bay', name: 'Crystal Gardens',                 creature: 'Pirate_Ghost' },
  { code: '509',   region: 'Venore',      name: 'Venore Flimsies',                 creature: 'Flimsy_Lost_Soul' },
  { code: '1102',  region: 'Yalahar',     name: 'Cemetery Quarter Grim Reapers',   creature: 'Grim_Reaper' },
  { code: '408',   region: 'Edron',       name: 'Inquisition - Blood Halls',       creature: 'Dark_Torturer' },
  { code: '1211',  region: 'Farmine',     name: 'Inner Sanctum (Undead Dragons)',  creature: 'Undead_Dragon' },
  { code: '1421',  region: 'Rathleton',   name: 'Quaras (Podzilla)',               creature: 'Quara_Raider' },
  { code: '410',   region: 'Edron',       name: 'Inquisition - The Battlefields',  creature: 'Hellhound' },
  { code: '1514',  region: 'Roshamuul',   name: 'Ingol -2',                        creature: 'Harpy' },
  { code: '414',   region: 'Edron',       name: 'Edron Vampire Crypt',             creature: 'Vampire_Viscount' },
  { code: '1115',  region: 'Yalahar',     name: 'Magician Quarter',                creature: 'Infernalist' },
  { code: '312',   region: 'Kazordoon',   name: 'Warzone 8',                       creature: 'Lavafungus' },
  { code: '1708a', region: 'Issavi',      name: 'Rotten Wasteland North (Soulwar)', creature: 'Rotten_Golem' }
];

var WORLD = 'Antica';
/* Invented Discord handles. The originals were lifted off a real server's
   dashboard screenshot, which is fine for reading a layout off and not fine
   for publishing beside fabricated claims. These are assembled from ordinary
   words in the shapes Discord handles take; any collision with a real account
   is coincidence rather than provenance. */
var MEMBERS = [
  'quietmoss', 'brasslatch', 'tallowdrip', 'nine_of_cups', 'paperwolf',
  'slate.harbor', 'fernwick', 'umbral_fig', 'copperseam', 'mildpanic',
  'oddly.parallel', 'tinvarnish'
];

/* ---------------------------------------------------------------------
   SPAWN STATE — shared by #spawns and the dashboard

   One model, two front doors. The dashboard draws all five states; the
   Discord forum has only two tags to say them with, so it collapses
   everything that is not being hunted right now into Free and puts the
   booking in a field instead. That difference is the reason the web view
   exists, so both demos read the same object and a claim made in one
   shows up in the other.

     free       nobody on it
     claimed    being hunted NOW — the only state the forum tags Claimed
     booked     a slot reserved for later
     confirmed  that booking settled

   idle is minutes since anyone was last on it, which the dashboard fades by.
   ------------------------------------------------------------------ */
var SpawnState = (function () {
  var rows = {};
  /* Two surfaces draw this, and only the one that made a change knows to
     redraw itself. Without a notifier the dashboard kept showing a spawn
     as booked after it had been claimed in Discord — stale rather than
     wrong, which is the harder kind to notice. */
  var listeners = [];
  function changed() { listeners.forEach(function (fn) { fn(); }); }

  (function seed() {
    var r = rng(4242);

    /* Anchored to the reader's own clock, not to fixed clock times.
       A spawn "being hunted now" whose window sat at 2:30am while the
       reader's clock said 7am put the block in the shaded past on the
       calendar and made the card and the grid disagree about the same
       spawn. Everything below is minutes from midnight TODAY, local, and
       may run past 1440 into tomorrow — clockTime wraps and the calendar
       reads the day off the same number. */
    var now = new Date();
    var nowMin = now.getHours() * 60 + now.getMinutes();

    /* A spread across all five, so the board shows what it can say rather
       than a page of green and pink. Strided over MEMBERS, because a
       uniform pick kept handing consecutive spawns to one person. */
    var plan = ['claimed', 'booked', 'free', 'claimed', 'confirmed', 'free',
                'booked', 'claimed', 'booked', 'free', 'confirmed', 'claimed'];
    var freeIdle = [35, 1900, 26000], bookedIdle = [180, 900, 3200, 7000, 400];

    SPAWNS.forEach(function (s, i) {
      var state = plan[i % plan.length];
      if (state === 'free') { rows[s.code] = { state: 'free', idle: freeIdle.shift() }; return; }

      var mins = pick(r, [120, 180, 240]);
      var start, left;
      if (state === 'claimed') {
        /* Already under way: it started far enough back that some of it is
           spent, and what is left is what the card counts down. */
        var elapsed = between(r, 12, mins - 15);
        start = nowMin - elapsed;
        left = (mins - elapsed) * 60;
      } else {
        /* Ahead of now — between three quarters of an hour and ten hours,
           which is tonight for most readers and tomorrow morning for the
           rest. */
        start = Math.ceil((nowMin + between(r, 45, 600)) / 30) * 30;
        left = 0;
      }

      rows[s.code] = {
        state: state,
        who: MEMBERS[(i * 5 + 1) % MEMBERS.length],
        mine: false,
        start: start, mins: mins, left: left,
        queue: state === 'claimed' && r() < 0.4 ? between(r, 1, 3) : 0,
        idle: state === 'claimed' ? 0 : bookedIdle.shift()
      };
    });
  })();

  return {
    get: function (code) { return rows[code] || { state: 'free' }; },
    all: function () { return rows; },
    /* Free right now — what the forum's Free tag means. A spawn booked for
       tonight is free this minute, which is exactly why the forum needs the
       Booked field to say the rest. */
    isHeld: function (code) { return this.get(code).state === 'claimed'; },
    claim: function (code) {
      var now = new Date();
      rows[code] = {
        state: 'claimed', who: 'you', mine: true,
        start: now.getHours() * 60 + now.getMinutes(),
        mins: 180, left: 180 * 60, queue: 0, idle: 0
      };
      changed();
    },
    release: function (code) { rows[code] = { state: 'free', idle: 0 }; changed(); },
    subscribe: function (fn) { listeners.push(fn); },
    freeCount: function () {
      var n = 0, self = this;
      SPAWNS.forEach(function (s) { if (!self.isHeld(s.code)) n++; });
      return n;
    }
  };
})();

/* Minutes past midnight as a clock face, the way both surfaces print it. */
function clockTime(mins) {
  var h = Math.floor(mins / 60) % 24, m = ((mins % 60) + 60) % 60;
  var ap = h >= 12 ? 'pm' : 'am';
  return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ap;
}

/* =====================================================================
   5. DETERMINISTIC ROTATION
   A seeded PRNG, so the "random" feed is the same on every load and can
   be reasoned about — and so a long session keeps producing fresh
   combinations rather than looping a short fixed list.
   ===================================================================== */
var ROTATION = 0;
function rng(seed) {
  var s = seed >>> 0 || 1;
  return function () {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5;  s >>>= 0;
    return s / 4294967296;
  };
}
function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
function between(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }

/* ---------------------------------------------------------------------
   THE SERVER'S POPULATION

   One fixed roster that every channel draws from, rather than each demo
   inventing people independently. Without it the same name turns up as
   an ally in #deaths and an enemy in #levels, which is the one thing a
   Tibia player would notice immediately — and characters recurring
   across channels is what makes the shared client read as one server
   rather than eight unrelated screenshots.
   ------------------------------------------------------------------ */
var ROSTER = (function () {
  var r = rng(20260915);
  return NAMES.map(function (name, i) {
    var side = i < 14 ? 'ally' : i < 27 ? 'enemy' : 'neutral';
    return {
      name: name,
      voc: pick(r, VOCS),
      side: side,
      guild: side === 'ally' ? pick(r, GUILDS.ally)
           : side === 'enemy' ? pick(r, GUILDS.enemy)
           : (r() < 0.55 ? pick(r, GUILDS.neutral) : ''),
      rank: pick(r, RANKS),
      level: between(r, 20, 780)
    };
  });
})();
function charAt(i) { return ROSTER[((i % ROSTER.length) + ROSTER.length) % ROSTER.length]; }

/* Walking the roster by a stride coprime with its length visits every
   character exactly once before any repeat — 62 rows before a familiar
   name comes round again, instead of the clusters a uniform random pick
   produces (three of fourteen being the same person, in testing). Each
   channel uses its own stride so they do not march in lockstep. */
var STRIDE = { deaths: 23, levels: 17, activity: 29 };
function someone(r) { return ROSTER[Math.floor(r() * ROSTER.length) % ROSTER.length]; }

/* The allied slice, walked the same way, for the "one of ours just died"
   case the deaths feed is built around. */
var ALLIES = ROSTER.filter(function (c) { return c.side === 'ally'; });
function allyAt(i) { return ALLIES[((i * 5) % ALLIES.length + ALLIES.length) % ALLIES.length]; }

/* The guild icon a character wears, per presentation/GuildIcons.classify. */
function sideIcon(c) {
  if (c.side === 'ally') return c.guild ? '<:guild:>' : '<:ally:>';
  if (c.side === 'enemy') return c.guild ? '<:enemyguild:>' : '<:enemy:>';
  return c.guild ? '<:otherguild:>' : '';
}

/* The guild line a death embed opens with (TibiaBot.scala:1124). */
function guildLine(c) {
  if (!c.guild) return '';
  return sideIcon(c) + ' *' + c.rank + '* of the [' + c.guild + '](#features)\n';
}

/* A killer's level, banded around the victim's. A level-57 victim killed
   by a 604 reads as nonsense even though nothing forbids it. */
function killerLevel(r, victimLevel) {
  var lo = Math.max(8, Math.round(victimLevel * 0.55));
  var hi = Math.min(820, Math.round(victimLevel * 1.75) + 25);
  return between(r, lo, hi);
}

/* =====================================================================
   6. RENDERER
   ===================================================================== */

function clock(ago) {
  var d = new Date(Date.now() - ago * 1000);
  var h = d.getHours(), m = d.getMinutes();
  var ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  var time = h + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  var days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 86400000);
  if (days === 0) return 'Today at ' + time;
  if (days === 1) return 'Yesterday at ' + time;
  return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear() + ' ' + time;
}

function embedHTML(e, ago) {
  /* A grouped embed keeps its OWN timestamp: Discord resolves every
     <t:…> against now, not against the message header it sits under. */
  if (e.tsAgo != null) ago = e.tsAgo;
  var body = '';
  if (e.title) {
    body += '<div class="etitle' + (e.plain ? ' plain' : '') + '">' + md(e.title, ago) + '</div>';
  }
  if (e.desc) body += '<div class="de">' + md(e.desc, ago) + '</div>';

  var right = e.thumb ? '<img class="th" src="' + e.thumb + '" alt="" data-fb="">' : '<span></span>';

  var extra = '';
  if (e.fields && e.fields.length) {
    extra += '<div class="fields">' + e.fields.map(function (f) {
      return '<div class="fld' + (f.inline ? '' : ' wide') + '">' +
               '<div class="fn">' + md(f.n, ago) + '</div>' +
               '<div class="fv">' + md(f.v, ago) + '</div>' +
             '</div>';
    }).join('') + '</div>';
  }
  if (e.image) extra += '<img class="big-img" src="' + e.image + '" alt="" data-fb="">';
  if (e.footer) extra += '<div class="foot">' + esc(e.footer) + '</div>';

  return '<div class="emb">' +
           '<div style="background:' + e.color + '"></div>' +
           '<div class="in">' +
             '<div class="body">' + body + '</div>' +
             right + extra +
           '</div>' +
         '</div>';
}

/* Discord marks a link button with this arrow. */
var EXT = '<svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg>';

function buttonsHTML(row, inCard) {
  return '<div class="dc-row' + (inCard ? ' in-card' : '') + '">' + row.map(function (b) {
    /* A label of "" is deliberate: the notifications row is five emoji-only
       buttons (ChannelService.fullblessRoleButtons passes " " as the label). */
    var bare = !b.label;
    /* A button with somewhere to go is an anchor, which is what Discord
       renders a link-style component as too. The rest are inert by design:
       nothing in the demo listens for a press. */
    var tag = b.href ? 'a' : 'button';
    return '<' + tag + ' class="dc-btn ' + (b.style || 'secondary') + (bare ? ' bare' : '') + '"' +
           (b.href ? ' href="' + b.href + '"' : '') +
           (b.disabled ? ' disabled' : '') +
           (b.act ? ' data-act="' + b.act + '"' : '') + '>' +
           (b.emoji ? (UNI[b.emoji] ? uni(b.emoji) : custom(b.emoji)) : '') +
           (b.glyph ? '<span class="g">' + b.glyph + '</span>' : '') +
           (bare ? '' : ' ' + esc(b.label)) +
           (b.href ? EXT : '') + '</' + tag + '>';
  }).join('') + '</div>';
}

/* Components V2: a Container (card) holding text, sections with a button
   or thumbnail on the right, dividers, a media gallery and action rows;
   an action row may also stand outside the card. */
function v2HTML(list, ago) {
  return list.map(function (c) {
    if (c.t === 'row') return buttonsHTML(c.buttons);
    if (c.t === 'card') {
      return '<div class="v2' + (c.accent ? ' accent" style="--edge:' + c.accent : '') + '">' +
             c.items.map(function (x) { return v2Item(x, ago); }).join('') + '</div>';
    }
    return v2Item(c, ago);
  }).join('');
}
function v2Item(x, ago) {
  if (x.t === 'sep') return '<div class="v2-sep"></div>';
  if (x.t === 'gallery') {
    return '<div class="v2-gal' + (x.sprite ? ' sprite' : '') + '"><img src="' + x.src + '" alt=""' +
           (x.sprite ? '' : ' data-zoom loading="lazy"') + ' data-fb=""></div>';
  }
  if (x.t === 'row') return buttonsHTML(x.buttons, true);
  if (x.t === 'select') {
    return '<div class="v2-sel">' + (x.emoji ? custom(x.emoji) : '') + (x.glyph ? '<span class="g">' + x.glyph + '</span>' : '') +
           '<span>' + esc(x.label) + '</span>' +
           '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg></div>';
  }
  if (x.t === 'html') return x.html;
  var text = '<div class="dc-md v2-td">' + md(x.md, ago) + '</div>';
  if (x.t === 'text') return text;
  var side = x.thumb ? '<img class="v2-th" src="' + x.thumb + '" alt="" data-fb="">'
           : x.button ? buttonsHTML([x.button], true) : (x.side || '');
  return '<div class="v2-sec' + (x.thumb || x.side ? ' th' : '') + '">' + text + side + '</div>';
}

/* Discord answers a button press with an ephemeral message — visible only to
   whoever pressed, and labelled as such. That is the real feedback for a role
   button, which is why the demo shows one instead of inventing a state marker
   on the embed (the embed does not change in Discord either). */
var EPH_TAG = '<div class="tag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C5.6 5 2 12 2 12s3.6 7 10 7 10-7 10-7-3.6-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>' +
              'Only you can see this · <span>Dismiss message</span></div>';
function ephemeralHTML(text) {
  return '<div class="dc-eph"><div class="body">' + md(text, 0) + '</div>' +
         EPH_TAG + '</div>';
}

/* A message is one avatar+header block plus its embeds/text/buttons.
   Discord groups consecutive posts by the same author, which the demos
   reproduce by marking a message `join: true`. */
function messageHTML(m, flash) {
  var h = '<div class="msg' + (m.join ? ' join' : '') + (flash ? ' new' : '') + '">' +
          (m.join ? '' :
            '<img class="av" src="assets/img/avatar.png" alt="" data-fb="">' +
            '<div class="hd">' +
              '<span class="who">Violent Bot</span>' +
              '<span class="bot"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.4" /></svg>APP</span>' +
              '<span class="ts">' + clock(m.ago) + '</span>' +
            '</div>');
  if (m.text) h += '<div class="dc-md">' + md(m.text, m.ago) + '</div>';
  (m.embeds || []).forEach(function (e) { h += embedHTML(e, m.ago); });
  if (m.v2) h += v2HTML(m.v2, m.ago);
  if (m.buttons) h += buttonsHTML(m.buttons);
  if (m.edited) h += '<span class="edited">(edited)</span>';
  if (m.ephemeral) h += ephemeralHTML(m.ephemeral);
  if (m.ephemeralV2) {
    h += '<div class="dc-eph v2-eph">' + v2HTML(m.ephemeralV2, 0) + EPH_TAG + '</div>';
  }
  return h + '</div>';
}

/* Discord rules off each calendar day. */
function dayOf(ago) {
  var d = new Date(Date.now() - ago * 1000);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
function messagesHTML(list, flashLast) {
  var day = null;
  return list.map(function (m, i) {
    var h = '', d = dayOf(m.ago);
    if (d !== day) {
      h = '<div class="dc-day"><span>' + d + '</span></div>';
      day = d;
      /* A new day always opens with a header, as Discord's does. */
      if (m.join) { m = Object.create(m); m.join = false; }
    }
    return h + messageHTML(m, flashLast && i === list.length - 1);
  }).join('');
}

/* =====================================================================
   7. CHANNEL DEFINITIONS
   Names verbatim from tibia-bot @ dev:
     setup/ChannelService.scala  — every text channel and both categories
     respawn/RespawnThreads.scala — the spawns forum, in its world's category
     bossforum/BossForumService.scala — the bosses forum, likewise
   ===================================================================== */
var CH = {
  online:   { icon: '📈', nm: 'ᴏɴʟɪɴᴇ',
              topic: 'Who is on right now, and whose side they are on.' },
  allies:   { icon: '🤍', nm: 'ᴀʟʟɪᴇs', hidden: true,
              topic: 'Allies online.' },
  enemies:  { icon: '☠️', nm: 'ᴇɴᴇᴍɪᴇs', hidden: true,
              topic: 'Enemies online.' },
  neutrals: { icon: '📈', nm: 'ɴᴇᴜᴛʀᴀʟs', hidden: true,
              topic: 'Everybody else online.' },
  deaths:   { icon: '💀', nm: 'ᴅᴇᴀᴛʜs',
              topic: 'Every death on the server, coloured by whose side they were on.' },
  levels:   { icon: '💖', nm: 'ʟᴇᴠᴇʟs',
              topic: 'Every advancement on the server.' },
  activity: { icon: '📝', nm: 'ᴀᴄᴛɪᴠɪᴛʏ',
              topic: 'Guild joins, leaves, swaps, renames, world transfers and deleted characters.' },
  stats:    { icon: '📊', nm: 'sᴛᴀᴛɪsᴛɪᴄs',
              topic: 'What the world did yesterday, posted after server save.' },
  raids:    { icon: '📢', nm: 'ʀᴀɪᴅs',
              topic: 'Raids as they are announced and start, pooled from Tibia Observer.' },
  bosses:   { icon: '🐲', nm: 'ʙᴏssᴇs', forum: true,
              topic: 'A post per boss, likeliest first. Press Not there or Boss found inside a post.' },
  log:      { icon: '🖥️', nm: 'ᴄᴏᴍᴍᴀɴᴅ ʟᴏɢ',
              topic: 'Every command run, and every enemy the bot found on its own.' },
  notify:   { icon: '👑', nm: 'ɴᴏᴛɪғɪᴄᴀᴛɪᴏɴs',
              topic: 'The dashboard, cooldowns, roles to be pinged with, and the day after server save.' },
  spawns:   { icon: '📅', nm: 'sᴘᴀᴡɴs', forum: true,
              topic: 'One post per respawn, showing who is on it and who is next.' }
};

/* =====================================================================
   8. DEMOS
   Each demo exposes:
     build()   -> the messages currently visible, given its own state
     controls  -> the control strip HTML (site language, not Discord's)
     wire(el)  -> bind those controls
     tick()    -> one autoplay step, or null for a channel that is not a feed
   ===================================================================== */
var Demos = {};

/* ---------------------------------------------------------------------
   #deaths — TibiaBot.scala:1078-1325, presentation/DeathEmbeds.scala
   ------------------------------------------------------------------ */
Demos.deaths = (function () {
  /* No control strip any more, so these are what the channel shows;
     20 is the bot's own default for deaths_min. */
  var st = { min: 20, neutral: 'show' };
  var pool = [], cursor = 0;
  var revealed = {}, shot = {};
  var PING = { allypk: 'PVP', nemesis: 'Rare Boss', fullbless: 'Fullbless' };

  function make(i) {
    var r = rng(i * 7919 + 13);

    /* Every sixth death is one of yours, killed by players. Left to chance
       that case is about one row in thirteen, so a ten-row window often
       showed none of it — and it is the case the channel exists for: the
       red embed, the list of who did it, and the exiva block under it. */
    var allyPk = i % 6 === 2;
    var c = allyPk ? allyAt(i) : charAt(i * STRIDE.deaths);

    /* The character's own level drifts a little each appearance, so a
       familiar name is not frozen at one number all session. */
    var lvl = Math.max(8, c.level + between(r, -6, 6));
    var pvp = allyPk || r() < 0.34;
    var boss = !pvp && r() < 0.08;
    var envr = !pvp && !boss && r() < 0.12;
    var suicide = !pvp && !boss && !envr && r() < 0.05;

    /* DeathEmbeds colours. Note these are the INVERSE of the activity
       channel's: here the colour is the news, so an enemy dying is green.
       TibiaBot.scala:1113-1119. */
    var col = c.side === 'ally' ? C.red
            : c.side === 'enemy' ? C.green
            : (c.guild ? C.greyGuild : C.brand);

    var verb = pvp ? 'Killed' : 'Died';
    var killers, thumb, exiva = null;

    if (pvp) {
      var n = 1 + Math.floor(r() * r() * 5);
      var ks = [];
      for (var k = 0; k < n; k++) {
        var other = charAt(i * STRIDE.deaths + 1 + k * 7);
        if (other.name !== c.name && ks.indexOf(other) < 0) ks.push(other);
      }
      if (!ks.length) ks.push(charAt(i + 3));
      var parts = ks.map(function (x) {
        return '**[' + x.name + ' [' + killerLevel(r, lvl) + ']](#features)**';
      });
      killers = parts.length === 1 ? parts[0]
              : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
      thumb = PVP_GIF;
      exiva = ks.slice(0, 3).map(function (x) { return x.name; });
      /* A neutral killed by a player goes bone white (TibiaBot.scala:1166). */
      if (c.side === 'neutral') col = C.bone;
    } else if (boss) {
      var b = pick(r, BOSSES);
      killers = '<:nemesis:>**' + b.n + '**';
      thumb = creatureImg(b.f);
      col = C.purple;
    } else if (suicide) {
      killers = '`suicide`';
      thumb = SUICIDE_GIF;
    } else if (envr) {
      var ef = pick(r, EFFECTS);
      killers = '**' + ef.n + '**';
      thumb = ef.f;
    } else {
      var fits = CREATURES.filter(function (x) { return lvl >= x.lo && lvl <= x.hi; });
      var cr = pick(r, fits.length ? fits : CREATURES);
      killers = (/^[aeiou]/.test(cr.n) ? 'an ' : 'a ') + '**' + cr.n + '**';
      thumb = creatureImg(cr.f);
    }

    /* TibiaBot's notablePoke: which role is pinged, and which button goes under. */
    var kind = pvp ? (c.side === 'ally' ? 'allypk' : c.side === 'enemy' ? 'screenshot' : '')
             : boss ? 'nemesis'
             : c.side === 'enemy' && lvl >= 250 ? 'fullbless' : '';

    /* A death reaches the bot one to five minutes after it happens in game:
       tibia.com lists it late, and the bot reads each sheet about once a
       minute. Its own generator, so the rest of the death is undisturbed. */
    var lag = between(rng(i * 2749 + 61), 60, 300);

    return {
      lag: lag,
      side: c.side, lvl: lvl, col: col, voc: c.voc, name: c.name, thumb: thumb, exiva: exiva, kind: kind,
      desc: guildLine(c) + verb + ' <t:0:R> at level ' + lvl + '\nby ' + killers + '.'
    };
  }

  function fx(i) { if (!pool[i]) pool[i] = make(i); return pool[i]; }

  var posted = [];

  /* The feed itself is recent: posts land 5-10s apart, so eleven rows
     reach back a little over a minute, and a channel showing "11 hours
     ago" would read as a log rather than as a feed watching the server
     right now. What each embed says is when the character DIED, which is
     the post's age plus that death's own lag (see make) — so the newest
     row reads "2 minutes ago", never "5 seconds ago". */
  var SPREAD = { min: 5, gapMin: 5, gapMax: 10, keep: 11 };

  (function seed() {
    var r = rng(515151);
    var t = SPREAD.min;
    for (var i = SPREAD.keep - 1; i >= 0; i--) {
      posted.unshift({ i: i, ago: t });
      t += between(r, SPREAD.gapMin, SPREAD.gapMax);
    }
    cursor = SPREAD.keep;
  })();

  function visible(p) {
    var f = fx(p.i);
    if (f.lvl < st.min) return false;
    if (f.side === 'neutral' && st.neutral === 'hide') return false;
    return true;
  }

  return {
    ch: 'deaths',
    /* One message per death, as the bot posts them; Discord runs them
       together under one header. */
    build: function () {
      var shown = posted.filter(visible);
      if (!shown.length) return null;
      return shown.map(function (p, n) {
        var f = fx(p.i);
        var d = f.desc;
        if (revealed[p.i]) {
          f.exiva.forEach(function (name, k) {
            d += '\n' + (k === 0 ? '<:exiva:>' : '<:indent:>') + ' `exiva "' + name + '"`';
          });
        }
        var m = {
          ago: p.ago, join: n > 0,
          text: PING[f.kind] ? '@' + WORLD + ' ' + PING[f.kind] + '@' : null,
          embeds: [{ color: f.col, title: vc(f.voc) + ' ' + f.name + ' ' + vc(f.voc), desc: d, thumb: f.thumb,
                     tsAgo: p.ago + f.lag }]
        };
        if (f.kind === 'allypk' && !revealed[p.i]) m.buttons = [{ emoji: 'exiva', act: 'exiva:' + p.i }];
        if (f.kind === 'screenshot') {
          m.buttons = [{ emoji: 'camera', act: 'shot:' + p.i }];
          if (shot[p.i]) m.ephemeral = '<:yes:> Screenshot upload request sent to your DMs for **[' + f.name + '](#features)**.';
        }
        return m;
      });
    },
    act: function (a) {
      var parts = a.split(':');
      if (parts[0] === 'exiva') { revealed[parts[1]] = true; return true; }
      if (parts[0] === 'shot') { shot[parts[1]] = true; return true; }
      return false;
    },
    empty: function () {
      return '<div class="dc-empty"><b>Nothing gets past your filters.</b><br>' +
             'Every death on the server right now is below level ' + st.min + '.</div>';
    },
    tick: function () {
      /* Ages by exactly the tick interval, so the oldest row on screen
         stays inside the window the seed established rather than drifting
         into hours over a long visit. */
      posted.forEach(function (p) { p.ago += 6; });
      posted.push({ i: cursor++, ago: SPREAD.min });
      while (posted.length > SPREAD.keep) posted.shift();
    }
  };
})();

/* ---------------------------------------------------------------------
   #levels — TibiaBot.scala:814
     "{voc} **[name](url)** advanced to {levelup} level **{n}** {guildIcon}"
   ------------------------------------------------------------------ */
Demos.levels = (function () {
  var st = { min: 8, neutral: 'show' };
  var pool = [], cursor = 0;

  function make(i) {
    var r = rng(i * 6151 + 97);
    var c = charAt(i * STRIDE.levels);
    return {
      side: c.side,
      lvl: Math.max(8, c.level + between(r, 1, 9)),
      voc: c.voc,
      name: c.name,
      icon: sideIcon(c)
    };
  }

  function fx(i) { if (!pool[i]) pool[i] = make(i); return pool[i]; }

  var posted = [];
  /* Sixteen of these left the channel a third empty once the client grew
     to the height #notifications needs. Eighteen fills it, reaching an
     hour and three quarters back instead of just over one.

     The two extra are bought by starting further back rather than by
     slowing the decay, and that is the part worth writing down: the
     decay is also what does the grouping. Discord merges consecutive
     posts under one header, and build() below follows it whenever two
     advances land within 400 seconds — so flattening the curve to fit
     more in pushes the gaps back over that line and the channel gains
     rows of header instead of rows of names. Twenty-two on a 0.12 decay
     came out as thirteen messages and overshot the fold by 171px;
     eighteen on this one is ten messages and lands 16px inside it. */
  (function seed() {
    var t = 6400;
    for (var i = 0; i < 18; i++) { posted.push({ i: i, ago: t }); t -= Math.round(t * 0.15) + 60; }
    cursor = 18;
  })();

  function visible(p) {
    var f = fx(p.i);
    if (f.lvl < st.min) return false;
    if (f.side === 'neutral' && st.neutral === 'hide') return false;
    return true;
  }

  return {
    ch: 'levels',
    build: function () {
      var shown = posted.filter(visible);
      if (!shown.length) return null;
      var out = [], last = null, count = 0;
      shown.forEach(function (p) {
        var f = fx(p.i);
        var line = vc(f.voc) + ' **[' + f.name + '](#features)** advanced to <:levelup:> level **' +
                   f.lvl + '**' + (f.icon ? ' ' + f.icon : '');
        if (last && count < 7 && Math.abs(last.ago - p.ago) < 400) {
          last.text += '\n' + line; count++;
        } else {
          last = { ago: p.ago, text: line }; out.push(last); count = 1;
        }
      });
      return out;
    },
    empty: function () {
      return '<div class="dc-empty"><b>Quiet.</b><br>Nobody on the server has advanced past level ' +
             st.min + ' lately.</div>';
    },
    tick: function () {
      posted.forEach(function (p) { p.ago += 6; });
      posted.push({ i: cursor++, ago: 2 });
      /* Six past the seed, as before: the channel keeps arriving for a
         while after it is full, then holds a constant length. */
      if (posted.length > 24) posted.shift();
    }
  };
})();

/* ---------------------------------------------------------------------
   #activity — TibiaBot.scala:412, 520, 567, 583, 683
   Five event types. Every thumbnail is already in this repo, and the
   colours come from presentation/GuildActivity.activityColor.
   ------------------------------------------------------------------ */
Demos.activity = (function () {
  var st = { kinds: { join: 1, leave: 1, swap: 1, rename: 1, transfer: 1, deleted: 1 } };
  var pool = [], cursor = 0;

  var EV = 'assets/img/demo/events/';
  var THUMB = {
    join:     { ally: EV + 'guildjoingreen.png',  enemy: EV + 'guildjoinred.png',  neutral: EV + 'guildjoingrey.png' },
    swap:     { ally: EV + 'guildswapgreen.png',  enemy: EV + 'guildswapred.png',  neutral: EV + 'guildswapgrey.png' },
    leave:    { ally: EV + 'guildleaveyellow.png', enemy: EV + 'guildleaveyellow.png', neutral: EV + 'guildleaveyellow.png' },
    rename:   { ally: EV + 'namechange.png',      enemy: EV + 'namechange.png',    neutral: EV + 'namechange.png' },
    transfer: { ally: EV + 'worldtransfergreen.png', enemy: EV + 'worldtransferred.png', neutral: EV + 'worldtransfergrey.png' },
    deleted:  { ally: EV + 'deleted.png', enemy: EV + 'deleted.png' }
  };
  /* Rename targets. Deliberately outside ROSTER: renaming onto a name
     another character already holds would show two of the same person
     across the client. */
  var NEW_NAMES = ['Vanta Kess', 'Nyx Ravencourt', 'Sable Orin',
                   'Quill Marrow', 'Zeph Ardent', 'Wren Halcyon', 'Bramble Coe'];
  var OTHER_WORLDS = ['Pulsera', 'Flamera', 'Secura', 'Monza', 'Vunira', 'Harmonia'];

  function make(i) {
    var r = rng(i * 4099 + 31);
    var kind = pick(r, ['join', 'join', 'leave', 'swap', 'rename', 'transfer']);
    var c = charAt(i * STRIDE.activity);
    /* GuildActivity.deletedText: only a hunted or allied character's deletion
       is posted, so the slot walks on to the next character who is one. */
    if (i % 9 === 4) {
      for (var k = 1; c.side === 'neutral' && k < ROSTER.length; k++) c = charAt(i * STRIDE.activity + k);
      if (c.side !== 'neutral') kind = 'deleted';
    }
    var lvl = Math.max(20, c.level + between(r, -4, 4));

    /* GuildActivity.activityColor — hunted red, allied green, else yellow.
       The OPPOSITE pairing to #deaths, where the colour is the news. */
    var col = c.side === 'enemy' ? C.red : c.side === 'ally' ? C.green : C.yellow;
    var label = c.side === 'ally' ? 'allied' : c.side === 'enemy' ? 'hunted' : 'neutral';
    var g = c.guild || pick(r, GUILDS.neutral);

    var lead = vc(c.voc) + ' **' + lvl + '** — **[' + c.name + '](#features)**';
    var desc;
    if (kind === 'join')       desc = lead + ' joined the **' + label + '** guild **[' + g + '](#features)**.';
    else if (kind === 'leave') desc = lead + ' has left the **' + label + '** guild **[' + g + '](#features)**.';
    else if (kind === 'swap')  desc = lead + ' has left the **' + label + '** guild **[' + g +
                                      '](#features)** and joined the guild **[' + pick(r, GUILDS.neutral) + '](#features)**.';
    else if (kind === 'rename') {
      desc = lead + ' changed their **name** to **[' + pick(r, NEW_NAMES) + '](#features)**.';
    } else if (kind === 'deleted') {
      desc = lead + ' has been deleted. They were ' + (c.guild
        ? 'in the **' + label + '** guild **[' + c.guild + '](#features)**.'
        : 'on the **' + (c.side === 'ally' ? 'allies' : 'hunted') + '** list.');
    } else {
      desc = lead + ' transferred in from **' + pick(r, OTHER_WORLDS) + '**.';
    }
    return { kind: kind, side: c.side, col: col, desc: desc, thumb: THUMB[kind][c.side] };
  }

  function fx(i) { if (!pool[i]) pool[i] = make(i); return pool[i]; }

  var posted = [];
  (function seed() {
    var t = 21000;
    for (var i = 0; i < 10; i++) { posted.push({ i: i, ago: t }); t -= Math.round(t * 0.22) + 300; }
    cursor = 10;
  })();

  return {
    ch: 'activity',
    build: function () {
      var shown = posted.filter(function (p) { return st.kinds[fx(p.i).kind]; });
      if (!shown.length) return null;
      var out = [], last = null, count = 0;
      shown.forEach(function (p) {
        var f = fx(p.i);
        var e = { color: f.col, desc: f.desc, thumb: f.thumb, tsAgo: p.ago };
        if (last && count < 3 && Math.abs(last.ago - p.ago) < 900) { last.embeds.push(e); count++; }
        else { last = { ago: p.ago, embeds: [e] }; out.push(last); count = 1; }
      });
      return out;
    },
    empty: function () {
      return '<div class="dc-empty"><b>No events of that kind.</b><br>Turn a filter back on above.</div>';
    },
    tick: function () {
      posted.forEach(function (p) { p.ago += 12; });
      posted.push({ i: cursor++, ago: 4 });
      if (posted.length > 13) posted.shift();
    }
  };
})();

/* ---------------------------------------------------------------------
   #online — TibiaBot.scala:1531 (the row), presentation/
   OnlineListGrouping.scala (the headers and the combined body)
   ------------------------------------------------------------------ */
Demos.online = (function () {
  var st = { mode: 'combined', view: 'online' };
  var roster = [];

  /* Who happens to be online: a slice of the same roster every other
     channel uses, so a name in #deaths is a name you can find here. */
  (function seed() {
    var r = rng(31337);
    ROSTER.forEach(function (c) {
      if (r() < 0.78) {
        roster.push({
          name: c.name, voc: c.voc, lvl: c.level, side: c.side, guild: c.guild,
          dur: between(r, 60, 21000),
          levelled: r() < 0.16,
          /* hunted/Unicorns: a hunted player who gains exp but avoids PvP. */
          unicorn: c.side === 'enemy' && c.level > 300 && r() < 0.3
        });
      }
    });
    roster.sort(function (x, y) { return y.lvl - x.lvl; });
  })();

  /* presentation/OnlineListEmbeds.durationString */
  function duration(sec) {
    var m = Math.floor(sec / 60);
    return '`' + (m >= 60 ? Math.floor(m / 60) + 'hr ' + (m % 60) + 'min' : m + 'min') + '`';
  }
  function line(p) {
    var masslog = p.side === 'enemy' && p.dur < 600 ? ' :zap:'
                : p.side === 'enemy' && p.dur > 18000 ? ' :zzz:' : '';
    return vc(p.voc) + ' **' + p.lvl + '** — **[' + p.name + '](#features)** ' +
           sideIcon(p) + (p.unicorn ? ' 🦄' : '') + ' ' + duration(p.dur) +
           (p.levelled ? ' <:levelup:>' : '') + masslog;
  }
  function of(side) { return roster.filter(function (p) { return p.side === side; }); }

  function counts() { return { a: of('ally').length, e: of('enemy').length, n: of('neutral').length }; }

  return {
    ch: 'online',
    fromTop: true,
    counts: counts,
    mode: function () { return st.mode; },
    setView: function (v) { st.view = v; },
    build: function () {
      var a = of('ally'), e = of('enemy'), n = of('neutral');
      var body;

      if (st.mode === 'separate') {
        var grp = st.view === 'allies' ? a : st.view === 'enemies' ? e : n;
        if (!grp.length) return null;
        body = grp.map(line).join('\n');
      } else {
        /* OnlineListGrouping.combinedChannelBody + withHeaders */
        var parts = [];
        parts.push('### <:ally:> **Allies** <:ally:> ' + a.length);
        parts = parts.concat(a.map(line));
        parts.push('### <:enemy:> **Enemies** <:enemy:> ' + e.length);
        parts = parts.concat(e.map(line));

        var byGuild = {};
        n.forEach(function (p) { (byGuild[p.guild] = byGuild[p.guild] || []).push(p); });
        var named = Object.keys(byGuild).filter(function (g) { return g && byGuild[g].length >= 3; });
        named.sort(function (x, y) { return byGuild[y].length - byGuild[x].length; });
        var loose = [];
        Object.keys(byGuild).forEach(function (g) {
          if (named.indexOf(g) < 0) loose = loose.concat(byGuild[g]);
        });
        named.forEach(function (g) {
          parts.push('### [' + g + '](#features) ' + byGuild[g].length);
          parts = parts.concat(byGuild[g].map(line));
        });
        if (loose.length) {
          parts.push('### Others ' + loose.length);
          parts = parts.concat(loose.map(line));
        }
        body = parts.join('\n');
      }
      return [{ ago: 40, text: body }];
    },
    empty: function () { return '<div class="dc-empty"><em>Nobody is online right now.</em></div>'; },
    tick: function () {
      /* Durations tick, and now and then somebody logs in or out. */
      roster.forEach(function (p) { p.dur += 60; });
      var r = rng((ROTATION += 1) * 104729);
      if (r() < 0.5) {
        var p = roster[Math.floor(r() * roster.length)];
        if (p) p.dur = between(r, 30, 200);
      }
      return true;
    }
  };
})();

/* ---------------------------------------------------------------------
   #statistics — StatisticsEmbeds, PvpEmbeds and StatisticsCard. One post
   after server save: three V2 cards closing on the pictures the bot draws
   (docs/mockups/statistics-post.html), then the 📊 button.
   ------------------------------------------------------------------ */
Demos.stats = (function () {
  var st = { panel: false };

  var PIC = 'assets/img/demo/stats/';

  /* StatLines.who — vocation, level, linked name, side icon. */
  function who(c) {
    var icon = sideIcon(c);
    return vc(c.voc) + ' **' + c.level + '** · **[' + c.name + '](#features)**' + (icon ? ' ' + icon : '');
  }
  /* The character, then its figure on a grey line under it. */
  function two(row, figure) { return row + '\n-# ' + figure; }
  /* StatisticsCard.section: a bold capital label in subtext over its rows. */
  function section(label, rows) {
    return ['-# **' + label.toUpperCase() + '**'].concat(rows).join('\n');
  }
  function num(n) { return n.toLocaleString('en-US'); }
  /* Two DIFFERENT icons: the board shows no sign, so the icon says which way. */
  var XP_UP = '<:levelup:>', XP_DOWN = '<:lvldown:>';

  /* The posting morning, as StatisticsEmbeds.heading dates it. */
  var day = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '');

  /* Drawn from the shared roster, so a name here carries the same
     vocation and side it carries in every other channel. Only characters
     who could plausibly post these figures. */
  var board = (function () {
    var r = rng(77003);
    var used = {};
    function take(minLevel, side) {
      var eligible = ROSTER.filter(function (c) {
        return !used[c.name] && c.level >= (minLevel || 0) && (!side || c.side === side);
      });
      var c = eligible.length ? eligible[Math.floor(r() * eligible.length)] : someone(r);
      used[c.name] = 1;
      return c;
    }
    var gains = [], losses = [];
    var xp = 44000000;
    for (var i = 0; i < 6; i++) {
      gains.push({ c: take(300), xp: xp });
      xp = Math.round(xp * (0.82 + r() * 0.1));
    }
    var lost = 11000000;
    for (var j = 0; j < 3; j++) {
      losses.push({ c: take(350), xp: lost });
      lost = Math.round(lost * 0.45);
    }
    return { gains: gains, losses: losses, skill: take(300),
             fraggers: [take(250, 'ally'), take(250, 'ally'), take(250, 'enemy')],
             repeat: take(250, 'enemy'), topKill: take(400, 'enemy'), allyKill: take(300, 'ally') };
  })();

  function gainLine(g, icon) { return two(who(g.c), icon + ' **' + num(g.xp) + '**'); }

  /* blocks: markdown, or { pic } for one of the bot's drawn pictures. */
  function card(colour, blocks) {
    var items = [];
    blocks.forEach(function (b, i) {
      if (i) items.push({ t: 'sep' });
      items.push(b.pic ? { t: 'gallery', src: PIC + b.pic } : { t: 'text', md: b });
    });
    return { t: 'card', accent: colour, items: items };
  }

  /* StatisticsPanelCard for PanelView.First: today's experience, ranked. */
  function panel() {
    var rows = board.gains.map(function (g, i) {
      return '**' + (i + 1) + '.** ' + who(g.c) + ' · ' + XP_UP + ' **' + num(g.xp) + '**';
    });
    return [{ t: 'card', accent: C.green, items: [
      { t: 'text', md: '## 📊 [Top Experience · Today](#features)\n-# Experience gained over the day to the last server save, as the day\'s post has it.' },
      { t: 'sep' },
      { t: 'text', md: rows.join('\n') },
      { t: 'sep' },
      { t: 'select', emoji: 'levelup', label: 'Exp' },
      { t: 'select', emoji: 'news', label: 'Today' }
    ] }];
  }

  function build() {
    /* StatisticsEmbeds.build: the day's rows, then SideExpChart.day and the
       vocation rings as pictures. */
    var world = card(C.green, [
      '## <a:news:> [' + day + '](#features)',
      section('Top Experience Gained', board.gains.map(function (g) { return gainLine(g, XP_UP); })),
      section('Top Experience Lost', board.losses.map(function (g) { return gainLine(g, XP_DOWN); })),
      section('Top Skill Advancement', [two(who(board.skill), '<a:skillshield:> shielding level **121**')]),
      { pic: 'sides.webp' },
      { pic: 'vocations.webp' }
    ]);

    /* PvpEmbeds.build, closing on PvpChart. */
    var pvp = card(C.red, [
      '## :dagger: PVP',
      section('Most Kills', [3, 2, 2].map(function (n, i) { return two(who(board.fraggers[i]), ':crossed_swords: **' + n + ' kills**'); })),
      section('Most Deaths', [two(who(board.repeat), '💀 **3 deaths**')]),
      section('Most Exp Lost', [two(who(board.repeat), XP_DOWN + ' **38,412,880**')]),
      section('Top Enemy Killed', [who(board.topKill), '-# [view](#features)']),
      section('Top Ally Killed', [who(board.allyKill), '-# [view](#features)']),
      { pic: 'pvp.webp' }
    ]);

    /* StatisticsEmbeds.creatureStats: KillStatsChart alone under the title. */
    var kills = card(C.yellow, [
      '## <:creature:> Kill Statistics',
      { pic: 'kills.webp' }
    ]);

    var msg = { ago: 7400, v2: [world, pvp, kills, { t: 'row', buttons: [{ style: 'secondary', emoji: 'bar_chart', act: 'more' }] }] };
    if (st.panel) msg.ephemeralV2 = panel();
    return [msg];
  }

  return {
    ch: 'stats',
    fromTop: true,
    build: build,
    tick: null,
    act: function (a) {
      if (a !== 'more') return false;
      st.panel = true;
      return true;
    }
  };
})();

/* ---------------------------------------------------------------------
   #notifications — ChannelService.rebuildNotifications. Four Components
   V2 cards, top to bottom: DashboardCard, CooldownEmbeds.tracker,
   RoleCard.card and ServerSaveCard, the last deleted and reposted at every
   server save so it stays the newest, with the alerts and boosted-kills
   buttons under it.
   ------------------------------------------------------------------ */
Demos.notify = (function () {
  var st = { roles: {}, reply: null, stamps: {}, panel: null, alerts: false, kills: false };

  /* RoleCard rows, in order. Masslog and Bounty open forms instead of
     toggling a role. */
  var ROLES = [
    { id: 'fullbless', emoji: 'inq',     role: 'Fullbless', style: 'success',
      line: 'If an enemy fullblesses and is over level `250`' },
    { id: 'nemesis',   emoji: 'boss',    role: 'Rare Boss', style: 'primary',
      line: 'If anyone dies to a rare boss' },
    { id: 'allypk',    emoji: 'hazard',  role: 'PVP',       style: 'danger',
      line: 'If an ally gets pked' },
    { id: 'masslog',   emoji: 'masslog', role: 'Masslog',   style: 'secondary', form: true,
      line: 'If enough enemies log in at once on **' + WORLD + '**' },
    { id: 'bounty',    emoji: 'bounty',  role: 'Bounty',    style: 'secondary', form: true,
      line: "If a character you're watching `logs in` on **" + WORLD + '**' }
  ];

  var ITEMS = [
    { id: 'satchel', emoji: 'satchel', name: "Galthen's Satchel", days: 30, done: 'Collected',
      invite: "Let me know when you collect it and I'll message you when the cooldown expires." },
    { id: 'dragonhead', emoji: 'jadedragonhead', name: 'Jade Dragon Head', days: 14, done: 'Used',
      invite: "Let me know when you use it and I'll message you when you can use it again." }
  ];

  function item(id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; }

  function trackerRows() {
    var out = [];
    ITEMS.forEach(function (it, i) {
      if (i) out.push({ t: 'sep' });
      out.push({ t: 'sec', md: '<:' + it.emoji + ':> **[' + it.name + '](#features)**\n-# ' + it.days + '-day cooldown\n-# ' + it.invite,
                 button: { style: 'primary', emoji: it.emoji, act: 'cd-open:' + it.id } });
    });
    return out;
  }

  /* CooldownEmbeds.panel for one item, as the reply to its tracker button. */
  function panel(it) {
    var at = st.stamps[it.id];
    var yours = at == null ? 'Not tracked'
              : 'Ready <t:' + (it.days * 86400 - Math.round((Date.now() - at) / 1000)) + ':R>';
    return [{ t: 'card', items: [
      { t: 'sec', thumb: EMOJI_DIR + CUSTOM[it.emoji] + '.png',
        md: '### <:' + it.emoji + ':> [' + it.name + '](#features)\n' + yours + '\n-# ' + it.days + '-day cooldown' },
      { t: 'sep' },
      { t: 'row', buttons: [{ style: 'success', emoji: it.emoji, label: it.done, act: 'cd-mark:' + it.id }] }
    ] }];
  }

  /* AlertsPanel.card, before anything is picked and with no Observer link. */
  function alertsPanel() {
    var gear = { style: 'secondary', emoji: 'gear' };
    return [{ t: 'card', items: [
      { t: 'text', md: "### <:raid:> Server Save Alerts\n-# I'll DM you any Alerts you have configured below:" },
      { t: 'sep' },
      { t: 'sec', md: '<:archfoe:> **Boosted Boss**\n-# :no_bell: None', button: gear },
      { t: 'sep' },
      { t: 'sec', md: '<:levelup:> **Boosted Creature**\n-# :no_bell: None', button: gear },
      { t: 'sep' },
      { t: 'sec', md: '<:raid:> **Mini World Changes**\n-# :no_bell: None picked', button: gear },
      { t: 'text', md: '-# Nothing is known about mini world changes or raids on **' + WORLD + '** yet. Use the `/observer` command to enable this functionality' }
    ] }];
  }

  /* BoostedKillsCard: the 📈 beside the alerts button, only for whoever pressed. */
  function killsPanel() {
    return [{ t: 'card', accent: C.yellow, items: [
      { t: 'text', md: '### <:gbe:> [' + WORLD + '](#features)' },
      { t: 'text', md: '## <:levelup:> Boosted · 7 days\n-# Kills on **' + WORLD + "** as of <t:-22000:R>. Today's come in tomorrow." },
      { t: 'sep' },
      { t: 'gallery', src: 'assets/img/demo/stats/boosted-week.webp' },
      { t: 'sep' },
      { t: 'select', glyph: '📅', label: '7 days' }
    ] }];
  }

  function serverSave() {
    function block(label, mark, name, thumb) {
      return { t: 'sec', thumb: thumb, md: '-# ' + smallCaps(label) + '\n### <:indent:>' + mark + ' ' + name };
    }
    var blocks = [
      block('Boosted boss', '<:archfoe:>', '**[The Sandking](#features)**', creatureImg('The_Sandking')),
      block('Boosted creature', '<:levelup:>', '**[Death Blob](#features)**', creatureImg('Death_Blob')),
      block('Rashid can be found in', '<:gold:>', '**[Carlin](#features)**', creatureImg('Rashid')),
      block('Yasir can be found in', '<:gold:>', '**[Liberty Bay](#features)**', creatureImg('Yasir')),
      block('Dream Courts boss in ' + WORLD, '<a:dreamscar:>', '**[Izcandar the Banished](#features)**', creatureImg('Izcandar_the_Banished')),
      block('Mini world change', '<:raid:>', '**[Fury Gate](#features)**', creatureImg('Furyosa')),
      block('Drome cycle ends', '<:drome:>', '<t:190000:R>', creatureImg('Phant'))
    ];
    var items = [];
    blocks.forEach(function (b, i) { if (i) items.push({ t: 'sep' }); items.push(b); });
    return items;
  }

  return {
    ch: 'notify',
    fromTop: true,
    build: function () {
      var setup = 8 * 86400;
      var msgs = [
        { ago: setup, v2: [{ t: 'card', items: [
            { t: 'gallery', src: 'assets/img/demo/dashboard-banner.webp' },
            { t: 'sec', md: '-# Claim and book respawns from your browser or phone.\n-# Report Bosses and get alerts when they have been found.',
              button: { style: 'link', emoji: 'violentbot', href: '/dashboard' } }
          ] }] },
        { ago: setup, join: true, v2: [{ t: 'card', items: trackerRows() }] },
        { ago: setup, join: true, v2: [{ t: 'card', items: [
            { t: 'text', md: '### <:gbe:> [' + WORLD + '](#features)\n-# Assign yourself to roles to be notified for their related events' },
            { t: 'sep' }
          ].concat(ROLES.map(function (r) {
            return { t: 'sec', md: '@' + WORLD + ' ' + r.role + '@\n-# ' + r.line,
                     button: { style: r.style, emoji: r.emoji, act: 'role:' + r.id } };
          })) }] },
        { ago: 6 * 3600, v2: [
            { t: 'card', items: serverSave() },
            { t: 'row', buttons: [{ style: 'primary', emoji: 'raid', act: 'alerts' },
                                  { style: 'primary', glyph: '📈', act: 'kills' }] }
          ] }
      ];
      if (st.panel) msgs[1].ephemeralV2 = panel(item(st.panel));
      if (st.reply) msgs[2].ephemeral = st.reply;
      if (st.alerts) msgs[3].ephemeralV2 = alertsPanel();
      if (st.kills) msgs[3].ephemeralV2 = killsPanel();
      return msgs;
    },
    tick: null,
    act: function (a) {
      var parts = a.split(':');
      if (parts[0] === 'cd-open') { st.panel = parts[1]; return true; }
      if (parts[0] === 'cd-mark') { st.stamps[parts[1]] = Date.now(); return true; }
      if (parts[0] === 'alerts') { st.alerts = true; st.kills = false; return true; }
      if (parts[0] === 'kills') { st.kills = true; st.alerts = false; return true; }
      if (parts[0] !== 'role') return false;
      var r = ROLES.filter(function (x) { return x.id === parts[1]; })[0];
      if (!r) return false;
      if (r.form) {
        st.reply = r.id === 'masslog'
          ? '<:masslog:> **Mass log alerts** opens a form: how many enemies logging in at once is enough, and the bot DMs you.'
          : '<:bounty:> Press **Add** to start watching someone on **' + WORLD + '**.';
      } else {
        st.roles[r.id] = !st.roles[r.id];
        st.reply = ':gear: You have been ' + (st.roles[r.id] ? 'added to' : 'removed from') +
                   ' the @' + WORLD + ' ' + r.role + '@ role.';
      }
      return true;
    }
  };
})();

/* ---------------------------------------------------------------------
   #command-log — AdminLog.scala, TibiaBot.scala:1364
   The replay is the demo: an ally is killed somewhere off screen, and
   three enemies land on the hunted list without anybody running a
   command.

   Off screen is the point. The death itself belongs to #deaths and the
   bot posts it there; this channel carries what the bot DID about it.
   The demo used to replay the death embed here first, to show what
   triggered the additions — but a death feed post in the command log is
   a thing the bot never does, and a demo that shows it teaches the wrong
   shape. Each addition already names the player who was killed, so the
   trigger is on screen anyway, in the form this channel really carries
   it.
   ------------------------------------------------------------------ */
Demos.log = (function () {
  var st = { step: 0 };

  /* Cast drawn from the shared roster, so the people in this story carry
     the same vocation and side they carry in every other channel. */
  function firstOf(side, n, skip) {
    return ROSTER.filter(function (c) { return c.side === side && c !== skip; }).slice(0, n);
  }
  var VICTIM = firstOf('ally', 1)[0];
  var KILLERS = firstOf('enemy', 3);
  var EARLIER_VICTIM = firstOf('ally', 2)[1];
  var EARLIER_KILLER = firstOf('enemy', 4)[3];
  var OPERATOR = 'Violent Beams';

  var HISTORY = [
    { ago: 30000, title: ':gear: a command was run:',
      desc: '@' + OPERATOR + '@ added the guild' + '\n' + '**[' + KILLERS[0].guild + '](#features)**' + '\n' +
            'to the hunted list for **' + WORLD + '**.',
      col: C.brand },
    { ago: 24000, title: ':gear: a command was run:',
      desc: '@' + OPERATOR + '@ set the minimum level for the **deaths** channel to **20** for **' + WORLD + '**.',
      col: C.brand },
    { ago: 17000, title: ':robot: enemy automatically detected:',
      desc: '@Violent Bot@ added the player' + '\n' + vc(EARLIER_KILLER.voc) + ' **' + EARLIER_KILLER.level +
            '** — **[' + EARLIER_KILLER.name + '](#features)**' + '\n' +
            'to the hunted list for **' + WORLD + '**.' + '\n' +
            '*(they killed the allied player **[' + EARLIER_VICTIM.name + '](#features)**)*.',
      col: C.yellow }
  ];

  return {
    ch: 'log',
    build: function () {
      var msgs = HISTORY.map(function (h) {
        return { ago: h.ago, embeds: [{ color: h.col, title: h.title, plain: true, desc: h.desc,
                                        thumb: creatureImg('Dark_Mage_Statue') }] };
      });

      if (st.step >= 1) {
        KILLERS.forEach(function (k, i) {
          msgs.push({
            ago: 20 - i * 4,
            embeds: [{
              color: C.yellow, title: ':robot: enemy automatically detected:', plain: true,
              desc: '@Violent Bot@ added the player\n' + vc(k.voc) + ' **' + k.level + '** — **[' + k.name + '](#features)**\n' +
                    'to the hunted list for **' + WORLD + '**.\n*(they killed the allied player **[' +
                    VICTIM.name + '](#features)**)*.',
              thumb: creatureImg('Dark_Mage_Statue')
            }]
          });
        });
      }
      return msgs;
    },
    tick: null,
    /* Opening the channel plays the chain: three entries of ordinary
       history, then a beat, then the bot adding every killer to the
       hunted list on its own. It used to be behind a Play button in the
       control strip; with that gone the channel tells its own story
       instead of sitting still. The beat is what carries the point — the
       additions arrive after you have read the channel, so they read as
       something happening rather than as more of the backlog. */
    onEnter: function (step) {
      st.step = 0;
      step(0);
      setTimeout(function () { step(1); }, 1400);
    },
    setStep: function (n) { st.step = n; }
  };
})();

/* ---------------------------------------------------------------------
   #spawns — respawn/RespawnThreads.scala (forum, tags, buttons),
   presentation/RespawnEmbeds.claimCard (the card itself)
   ------------------------------------------------------------------ */
Demos.spawns = (function () {
  var st = { filter: 'all', open: null };

  /* RespawnThreads.boardComponents: the pinned "Respawn Claims" post. A
     spawn nobody has claimed yet has no card to put a Claim button on, so
     the board carries one. The PNG is the real code table, rendered from
     the seed catalogue through a port of presentation/RespawnBoardImage.
     Its links go to the dashboard demo below rather than the real one. */
  var BOARD = [
    { t: 'card', accent: C.purple, items: [
      { t: 'sec', md: '### [Respawn Claims](#dashboard)\n-# Type a code to claim a spawn right now',
        button: { style: 'success', label: 'Claim', emoji: 'daily' } },
      { t: 'gallery', src: 'assets/img/demo/respawn-codes.png' }
    ] },
    /* Book and Config as icons, then the dashboard last. */
    { t: 'row', buttons: [
      { style: 'secondary', emoji: 'calendar' },
      { style: 'secondary', emoji: 'gear' },
      { style: 'link', emoji: 'violentbot', href: '#dashboard' }
    ] }
  ];

  function label(text) { return '-# **' + text.toUpperCase() + '**'; }

  function duration(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    return h && m ? h + 'h ' + m + 'm' : h ? h + 'h' : m + 'm';
  }

  /* RespawnEmbeds.claimCard: who holds it with Next beside them, the
     hunt's times with Leave, the queue, what is booked, then the creature. */
  function claimCard(s, c, booked) {
    var parts = [];
    if (c) {
      parts.push({ t: 'sec', md: label('Claimed by') + '\n' + c.who,
                   button: { style: 'primary', label: 'Next', emoji: 'next_track' } });
      parts.push({ t: 'sec', md: '-# **' + clockTime(c.start) + ' – ' + clockTime(c.start + c.mins) + '** · ends <t:' + c.left + ':R>\n-# ' + s.region,
                   button: { style: 'danger', label: 'Leave', act: 'leave-' + s.code } });
      if (c.queue) {
        var queued = [];
        for (var q = 0; q < c.queue; q++) queued.push('`' + (q + 1) + '.` ' + MEMBERS[(q * 7 + 3) % MEMBERS.length] + ' — ' + duration(120));
        parts.push({ t: 'sep' }, { t: 'text', md: label('Queue · ' + c.queue + ' of 3') + '\n' + queued.join('\n') });
      }
    } else {
      parts.push({ t: 'sec', md: '### <:yes:> Free\n-# ' + s.region,
                   button: { style: 'success', label: 'Claim', emoji: 'daily', act: 'claim-' + s.code } });
    }
    if (booked) {
      var ahead = (booked.start - (new Date().getHours() * 60 + new Date().getMinutes())) * 60;
      parts.push({ t: 'sep' }, { t: 'text', md: label('Booked') + '\n▹ ' + clockTime(booked.start) +
        ' **(<t:' + ahead + ':R>)** **·** ' + duration(booked.mins) + ' **·** ' + booked.who });
    }
    parts.push({ t: 'gallery', src: creatureImg(s.creature), sprite: true });
    return [
      { t: 'card', accent: c ? C.red : C.free, items: parts },
      /* RespawnThreads.cardButtons: a spawn's buttons all say what they are. */
      { t: 'row', buttons: [
        { style: 'primary', label: 'Bookings', emoji: 'calendar' },
        { style: 'secondary', label: 'Info', emoji: 'analytics' },
        { style: 'secondary', label: 'High Scores', glyph: '🏆' },
        { style: 'secondary', label: 'Config', emoji: 'gear' },
        { style: 'link', label: 'Dashboard', emoji: 'violentbot', href: '#dashboard' }
      ] }
    ];
  }

  return {
    ch: 'spawns',
    forum: true,
    fromTop: true,
    build: function () {
      var free = SpawnState.freeCount();
      var shown = SPAWNS.filter(function (s) {
        var held = SpawnState.isHeld(s.code);
        return st.filter === 'all' || (st.filter === 'free' ? !held : held);
      });

      /* Claimed first, free below. A respawn board is read to answer "is
         anyone on this, and when do they finish" — the taken ones carry
         that answer and the free ones are a flat list underneath. Within
         each group the catalogue order is kept, so a spawn does not move
         around under the reader between renders. */
      shown = shown.slice().sort(function (x, y) {
        var cx = SpawnState.isHeld(x.code) ? 0 : 1, cy = SpawnState.isHeld(y.code) ? 0 : 1;
        if (cx !== cy) return cx - cy;
        return SPAWNS.indexOf(x) - SPAWNS.indexOf(y);
      });

      var bar = '<div class="fr-bar">' +
        '<button class="fr-tag" data-tag="all" aria-pressed="' + (st.filter === 'all') + '">All</button>' +
        '<button class="fr-tag" data-tag="free" aria-pressed="' + (st.filter === 'free') + '">' +
          '<span class="dot" style="background:#2ecc71"></span>Free</button>' +
        '<button class="fr-tag" data-tag="claimed" aria-pressed="' + (st.filter === 'claimed') + '">' +
          '<span class="dot" style="background:#da373c"></span>Claimed</button>' +
        '<span class="fr-count">' + free + ' free of ' + SPAWNS.length + '</span></div>';

      /* Pinned: Discord floats it above everything else in the forum. */
      var boardOpen = st.open === 'board';
      var board = '<div class="fr-post pinned" data-post="board" aria-expanded="' + boardOpen + '">' +
        '<div>' +
          '<span class="pin">' + uni('pushpin') + ' Pinned</span>' +
          '<div class="pt">' + md(':calendar: Respawn Claims', 0) + '</div>' +
          '<div class="pm">Violent Bot · every respawn code is on this post</div>' +
        '</div>' +
        '<img class="pic" src="assets/img/avatar.png" alt="" data-fb="">' +
        (boardOpen ? '<div class="fr-open">' + v2HTML(BOARD, 0) + '</div>' : '') +
        '</div>';

      var list = shown.map(function (s) {
        var row = SpawnState.get(s.code);
        var c = SpawnState.isHeld(s.code) ? row : null;
        var booked = (row.state === 'booked' || row.state === 'confirmed') ? row : null;
        var open = st.open === s.code;
        var h = '<div class="fr-post" data-post="' + s.code + '" aria-expanded="' + open + '">' +
          '<div>' +
            '<span class="pill ' + (c ? 'claimed' : 'free') + '">' +
              '<span class="dot" style="background:' + (c ? '#da373c' : '#2ecc71') + '"></span>' +
              (c ? 'Claimed' : 'Free') + '</span>' +
            '<div class="pt">' + esc(s.code + ' — ' + s.name) + '</div>' +
            '<div class="pm">' + (c
              ? 'held by <b>' + esc(c.who) + '</b> · until ' + clockTime(c.start + c.mins)
              : booked
                ? s.region + ' · booked by <b>' + esc(booked.who) + '</b> at ' + clockTime(booked.start)
                : s.region) + '</div>' +
          '</div>' +
          '<img class="pic" src="' + creatureImg(s.creature) + '" alt="" data-fb="">';

        if (open) h += '<div class="fr-open">' + v2HTML(claimCard(s, c, booked), 0) + '</div>';
        return h + '</div>';
      }).join('');

      if (!shown.length) {
        list = '<div class="dc-empty"><b>Nothing here.</b><br>No respawn matches that tag right now.</div>';
      }
      return bar + '<div class="fr-list">' + board + list + '</div>';
    },
    tick: null,
    act: function (a) {
      if (a.indexOf('claim-') === 0) { SpawnState.claim(a.slice(6)); return true; }
      if (a.indexOf('leave-') === 0) { SpawnState.release(a.slice(6)); return true; }
      return false;
    },
    setFilter: function (f) { st.filter = f; },
    toggleOpen: function (code) { st.open = st.open === code ? null : code; }
  };
})();

/* ---------------------------------------------------------------------
   #raids — presentation/ObserverEmbeds (areaCard, subareaCard,
   startedCard), observer/ObserverRaidPoller. One message per raid, edited
   as the raid unfolds: the area, then the place, then the start with its
   creatures and broadcasts (docs/mockups/raid-alerts.html).

   Opening the channel replays that: the three stages land a beat apart on
   the one message, which is the thing the channel does that a list of
   finished raids cannot show.
   ------------------------------------------------------------------ */
Demos.raids = (function () {
  var st = { stage: 0 }, run = 0;

  function label(t) { return '-# **' + t.toUpperCase() + '**'; }
  function bullet(name, when) { return '• [' + name + '](#features)' + (when ? ' ' + when : ''); }
  function hhmm(ago) {
    var d = new Date(Date.now() - ago * 1000);
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  var ALERTS = { t: 'sec', md: '-# Raid alerts in your DMs', button: { style: 'primary', emoji: 'raid' } };

  /* raidtypes.json 229, as it stood once it had run its course. */
  function finished() {
    var ago = 5 * 3600 + 900;
    return { ago: ago, edited: true, v2: [{ t: 'card', accent: C.yellow, items: [
      { t: 'sec', thumb: creatureImg('Giant_Spider'),
        md: label('Raid started') + '\n### <:raid:> [Giant Spiders on Plains of Havoc](#features)\n' +
            '-# **🗺️ Plains of Havoc**\n-# **Raid started:** <t:-' + ago + ':R>' },
      { t: 'sep' },
      { t: 'text', md: label('Creatures') + '\n' + bullet('Giant Spider') },
      { t: 'sep' },
      { t: 'text', md: label('Broadcasts') + '\n' +
          hhmm(ago) + ' **The mating season of the giant spiders is at hand. Leave the plains of havoc as fast as you can.**\n' +
          hhmm(ago - 180) + ' **Giant spiders have gathered on the plains of havoc for their mating season. Beware!**' },
      { t: 'sep' }, ALERTS
    ] }] };
  }

  /* raidtypes.json 55. Kharos holds one raid only, so the place names it. */
  function live() {
    var items;
    if (st.stage === 0) {
      items = [{ t: 'text', md: label('Imminent raid') + '\n### <:raid:> Vandura\n-# **Subarea reveals:** <t:2580:R>' }];
    } else if (st.stage === 1) {
      items = [
        { t: 'sec', thumb: creatureImg('Ferumbras'),
          md: label('Subarea revealed') + '\n### <:raid:> [Ferumbras in the Citadel](#features)\n' +
              '-# **🗺️ Kharos**\n-# **Raid starts:** <t:840:R>' },
        { t: 'sep' },
        { t: 'text', md: label('Creatures') + '\n' + bullet('Ferumbras', '<t:2040:R>') }
      ];
    } else {
      items = [
        { t: 'sec', thumb: creatureImg('Ferumbras'),
          md: label('Raid started') + '\n### <:raid:> [Ferumbras in the Citadel](#features)\n' +
              '-# **🗺️ Kharos**\n-# **Raid started:** <t:-8:R>' },
        { t: 'sep' },
        { t: 'text', md: label('Creatures') + '\n' + bullet('Ferumbras', '<t:1080:R>') },
        { t: 'sep' },
        { t: 'text', md: label('Broadcasts') + '\n' + hhmm(8) +
            " **The seals on Ferumbras' old citadel are glowing. Prepare for HIS return, mortals.**" },
        { t: 'sep' }, ALERTS
      ];
    }
    return { ago: 20, edited: st.stage > 0, v2: [{ t: 'card', accent: C.yellow, items: items }] };
  }

  return {
    ch: 'raids',
    build: function () {
      return [
        { ago: 6 * 86400, embeds: [{ color: C.brand, desc:
            '💬 This channel shows raids as they are announced and start on this world.\n\n' +
            'Raids are pooled from every member who has linked their Tibia Observer with the **`/observer`** command.\n\n' +
            "Press <:raid:> on a raid once it has started to have raids DM'd to you." }] },
        finished(),
        live()
      ];
    },
    tick: null,
    onEnter: function (step) {
      var mine = ++run;
      st.stage = 0;
      step(0);
      setTimeout(function () { if (mine === run) step(1); }, 2200);
      setTimeout(function () { if (mine === run) step(2); }, 4600);
    },
    setStep: function (n) { st.stage = n; }
  };
})();

/* ---------------------------------------------------------------------
   #bosses — bossforum/BossForumService, presentation/BossForumCards and
   BossTilePicture (docs/mockups/bosses-forum.html). A forum per world: a
   post per boss with its Bosses Due tile as the picture, and Bosses Due
   itself pinned. The bot draws the tile as a PNG; here it is drawn in CSS
   from the same parts.

   Not there and Boss found work, on the open post: a check is listed
   under the map, and a find turns the post gold. The bot asks "Found?"
   before it believes a find; the demo takes the press at its word.
   ------------------------------------------------------------------ */
Demos.bosses = (function () {
  var st = { filter: 'all', open: null, looks: {}, found: {} };
  var PIC = 'assets/img/demo/bossforum/';
  var STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.75l-6.17 3.24 1.18-6.87-5-4.87 6.9-1 3.09-6.25 3.09 6.25 6.9 1-5 4.87 1.18 6.87z"/></svg>';

  /* Rows from bosses.json, with made-up odds. `looks` is [minutes ago, who].
     Ferumbras is in his window: #raids shows his raid arriving. */
  var LIST = [
    { n: 'Arachir the Ancient One', f: 'Arachir_the_Ancient_One', cat: 'Vampire Lords', city: 'Darashia', win: [6, 8], band: 'high', odds: 74, killed: 7,
      looks: [[20, 'brasslatch'], [65, 'fernwick'], [120, 'copperseam']] },
    { n: 'Grandfather Tridian', f: 'Grandfather_Tridian', cat: 'Other', city: 'Liberty Bay', win: [6, 8], band: 'high', odds: 61, killed: 7,
      found: { at: 35, by: 'tallowdrip' } },
    { n: 'Zushuka', f: 'Zushuka', cat: 'Profitable', city: 'Svargrond', win: [19, 28], band: 'high', odds: 58, killed: 31 },
    { n: 'Ocyakao', f: 'Ocyakao', cat: 'Profitable', city: 'Svargrond', win: [16, 25], band: 'high', odds: 52, killed: 21,
      looks: [[48, 'paperwolf']] },
    { n: 'Furyosa', f: 'Furyosa', cat: 'Profitable', city: 'Fury Gate', win: [14, 28], band: 'high', odds: 38, killed: 16, mwc: 'Fury Gate near Venore' },
    { n: 'Ferumbras', f: 'Ferumbras', cat: 'World Bosses', city: 'Liberty Bay', win: [162, 174], band: 'low', odds: 22, killed: 168 },
    { n: 'The Old Whopper', f: 'The_Old_Whopper', cat: 'Stealth Ring', city: 'Edron', win: [5, 9], band: 'low', odds: 20, killed: 6 },
    { n: 'The Pale Count', f: 'The_Pale_Count', cat: 'Profitable', city: 'Darashia', win: [16, 29], band: 'low', odds: 12, killed: 18 },
    { n: 'Dracola', f: 'Dracola', cat: 'POI', city: 'Pits of Inferno', win: [14, 20], band: 'low', odds: 7, killed: 15 },
    { n: 'Omrafir', f: 'Omrafir', cat: 'Profitable', city: 'Roshamuul', win: [14, 27], band: 'none', odds: 0, killed: 8, dueIn: 6 }
  ];
  var EDGE = { found: '#f0c75e', high: '#3ecf8e', low: '#e0563e', none: 'rgba(124,134,152,0.4)' };
  var TAGS = { found: '⭐ Found today', high: '🟢 High chance', low: '🔴 Low chance', mwc: '🌐 Mini world change' };

  /* Minutes since the last server save, 10:00 CET: when the bot last moved
     every due boss up the forum. */
  var saveAgo = (function () {
    var d = new Date();
    var m = d.getUTCHours() * 60 + d.getUTCMinutes() - 8 * 60;
    return m < 0 ? m + 1440 : m;
  })();

  function foundOf(b) { return st.found[b.n] || b.found || null; }
  function bandOf(b) { return foundOf(b) ? 'found' : b.band; }
  function looksOf(b) { return (st.looks[b.n] || []).concat(b.looks || []); }
  function short(mins) {
    return mins < 60 ? Math.max(1, mins) + 'm ago' : mins < 1440 ? Math.round(mins / 60) + 'h ago' : Math.round(mins / 1440) + 'd ago';
  }
  /* A find moves its post up at once; the rest moved at server save, least
     likely first, so the likeliest is the most recent. */
  function activity(b) {
    var f = foundOf(b);
    if (f) return Math.min(f.at, saveAgo);
    if (b.band === 'none') return saveAgo + 2 * 1440;
    return saveAgo;
  }
  function ordered() {
    return LIST.slice().sort(function (x, y) {
      var fx = foundOf(x) ? 0 : 1, fy = foundOf(y) ? 0 : 1;
      return fx - fy || y.odds - x.odds;
    });
  }

  function status(b) {
    var f = foundOf(b);
    if (f) return '<span class="st found">' + STAR + 'found</span>';
    if (looksOf(b).length) return '<span class="st">🔍 checked</span>';
    if (b.mwc) return '<span class="st">🌐 ' + esc(b.mwc) + '</span>';
    if (b.dueIn) {
      var due = new Date(Date.now() + b.dueIn * 86400000);
      return '<span class="st">due ' + due.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</span>';
    }
    return '';
  }
  /* BossTilePicture: chance, the boss, what is known, and the band's edge. */
  function tile(b) {
    var band = bandOf(b);
    var chip = band === 'found' ? '<span class="pchip found">' + STAR + '</span>'
             : '<span class="pchip ' + band + '">' + b.odds + '%</span>';
    return '<div class="bt-pic' + (band === 'none' ? ' quiet' : '') + (band === 'found' ? ' found' : '') + '" style="--edge:' + EDGE[band] + '">' +
           chip + '<div class="tspr"><img src="' + creatureImg(b.f) + '" alt="" data-fb=""></div>' + status(b) + '<i class="edge"></i></div>';
  }
  /* BossTilePicture.dashboardCard: Bosses Due's own tile. */
  var DASH_TILE = '<div class="bt-pic dash" style="--edge:#b072ff"><img class="face" src="assets/img/avatar.png" alt="">' +
                  '<span class="k">violentbot.xyz</span><span class="t">Bosses Due</span>' +
                  '<span class="s">Every boss, where to look<br>and what it drops</span><i class="edge"></i></div>';

  function tagsOf(b) {
    var band = bandOf(b), out = [];
    if (TAGS[band]) out.push(TAGS[band]);
    if (b.mwc && band !== 'found') out.unshift(TAGS.mwc);
    out.push(b.cat);
    return out;
  }
  function pills(b) {
    return '<div class="tgs">' + tagsOf(b).map(function (t) { return '<span class="fr-pill">' + esc(t) + '</span>'; }).join('') + '</div>';
  }
  function matches(b) {
    if (st.filter === 'all') return true;
    if (st.filter === 'mwc') return !!b.mwc;
    return bandOf(b) === st.filter;
  }

  function gallery() {
    var shown = ordered().filter(matches);
    var due = LIST.filter(function (b) { return b.band !== 'none' && !foundOf(b); }).length;
    function tag(key, text) {
      return '<button class="fr-tag" data-tag="' + key + '" aria-pressed="' + (st.filter === key) + '">' + text + '</button>';
    }
    var bar = '<div class="fr-bar">' + tag('all', 'All') + tag('found', TAGS.found) + tag('high', TAGS.high) +
              tag('low', TAGS.low) + tag('mwc', TAGS.mwc) + '<span class="fr-count">' + due + ' due today</span></div>';
    var pinned = st.filter !== 'all' ? '' :
      '<div class="bt" data-post="pinned">' + DASH_TILE +
        '<div class="meta"><div class="ttl">🐲 Boss Check System</div>' +
        '<div class="ft"><span>' + uni('pushpin') + ' Pinned</span><span>' + short(saveAgo) + '</span></div></div></div>';
    var tiles = shown.map(function (b) {
      return '<div class="bt" data-post="' + LIST.indexOf(b) + '">' + tile(b) +
               '<div class="meta"><div class="ttl">' + esc(b.n) + '</div>' + pills(b) +
               '<div class="ft"><span>' + short(activity(b)) + '</span></div></div></div>';
    }).join('');
    if (!shown.length) return bar + '<div class="dc-empty"><b>Nothing here.</b><br>No boss carries that tag right now.</div>';
    return bar + '<div class="bt-grid">' + pinned + tiles + '</div>';
  }

  function head(title, tags) {
    return '<div class="th-bar"><button class="th-back" data-act="back" aria-label="Back to the forum">' +
           '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>' +
           '<div class="th-t"><div class="th-title">' + title + '</div>' + (tags || '') + '</div></div>';
  }
  var DASH_BTN = { style: 'link', emoji: 'violentbot', href: '#dashboard' };

  /* BossForumCards.post, then .info: the tile's card, and under it where
     the boss stands, what it is and drops, and who has looked. */
  function post(b) {
    var i = LIST.indexOf(b), f = foundOf(b), band = bandOf(b), file = b.f;
    var lead = f ? '⭐ **Found** <t:-' + (f.at * 60 || 5) + ':R> by @' + f.by + '@'
                 : '**' + b.odds + '%** today · killed ' + b.killed + ' days ago' +
                   (b.dueIn ? ' · due in ' + b.dueIn + ' days' : '');
    var card = { t: 'card', accent: EDGE[band], items: [
      { t: 'sec', side: '<div class="tn">' + tile(b) + '</div>',
        md: '### <:boss:> ' + b.n + '\n' + lead + '\n-# every ' + b.win[0] + '–' + b.win[1] + ' days' +
            (b.mwc ? '\n-# 🌐 ' + b.mwc : '') }
    ] };

    var items = [
      { t: 'sec', md: '### 📍 ' + b.city, button: DASH_BTN },
      { t: 'gallery', src: PIC + 'spot-' + file + '.webp' },
      { t: 'sep' },
      { t: 'gallery', src: PIC + 'info-' + file + '.webp' }
    ];
    if (!f) {
      var looks = looksOf(b);
      items.push({ t: 'sep' }, { t: 'text', md: '**Checked since server save**\n' + (looks.length
        ? looks.map(function (l) { return '🔍 <t:-' + (l[0] * 60 || 5) + ':R> · @' + l[1] + '@'; }).join('\n')
        : '-# No checks since server save') });
    }
    var buttons = [
      f ? { style: 'secondary', glyph: '💨', label: 'Despawned' }
        : { style: 'secondary', glyph: '🔍', label: 'Not there', act: 'look:' + i },
      { style: 'success', glyph: '📢', label: 'Boss found', act: 'found:' + i, disabled: !!f },
      { style: 'secondary', glyph: '🗺️' },
      { style: 'secondary', glyph: '⭐' },
      { style: 'secondary', emoji: 'gear' }
    ];
    return head(esc(b.n), pills(b)) + messagesHTML([
      { ago: 30 * 86400, v2: [card] },
      { ago: 30 * 86400, join: true, edited: true,
        v2: [{ t: 'card', accent: EDGE[band], items: items }, { t: 'row', buttons: buttons }] }
    ]);
  }

  /* BossForumCards.pinned: the world, its link card, then every boss found
     or due, each a link to its post. */
  function pinned() {
    function row(b) {
      return '<:boss:> **[' + b.n + '](#boss-' + LIST.indexOf(b) + ')**';
    }
    var found = LIST.filter(foundOf), due = ordered().filter(function (b) { return !foundOf(b) && b.band !== 'none'; });
    function group(band, title) {
      var rows = due.filter(function (b) { return b.band === band; });
      return rows.length ? [{ t: 'sep' }, { t: 'text', md: '**' + title + '**\n' + rows.map(function (b) {
        return row(b) + ' · **' + b.odds + '%**' + (b.mwc ? ' · 🌐 ' + b.mwc : '');
      }).join('\n') }] : [];
    }
    var items = [
      { t: 'text', md: '### <:gbe:> ' + WORLD },
      { t: 'html', html: '<div class="tn wide">' + DASH_TILE + '</div>' },
      { t: 'text', md: found.length
          ? '**⭐ Found today:**\n' + found.map(function (b) { return row(b) + ' <t:-' + (foundOf(b).at * 60 || 5) + ':R>'; }).join('\n')
          : '-# Nothing found yet today.' }
    ].concat(group('high', '🟢 High chance'), group('low', '🔴 Low chance'));
    return head('🐲 Boss Check System', '<div class="tgs"><span class="fr-pill">' + uni('pushpin') + ' Pinned</span></div>') +
           messagesHTML([{ ago: 30 * 86400, edited: true,
             v2: [{ t: 'card', accent: C.purple, items: items }, { t: 'row', buttons: [DASH_BTN] }] }]);
  }

  return {
    ch: 'bosses',
    forum: true,
    fromTop: true,
    build: function () {
      if (st.open === 'pinned') return pinned();
      if (st.open != null) return post(LIST[st.open]);
      return gallery();
    },
    tick: null,
    act: function (a) {
      var parts = a.split(':'), b = LIST[parts[1]];
      if (a === 'back') { st.open = null; return 'top'; }
      if (!b) return false;
      if (parts[0] === 'look') { (st.looks[b.n] = st.looks[b.n] || []).unshift([0, 'you']); return true; }
      if (parts[0] === 'found') { st.found[b.n] = { at: 0, by: 'you' }; return true; }
      return false;
    },
    setFilter: function (f) { st.filter = f; },
    /* A post opens over the forum, as a thread does, and starts at its top. */
    toggleOpen: function (key) {
      st.open = key === 'pinned' ? 'pinned' : LIST[key] ? +key : null;
      return 'top';
    }
  };
})();

/* =====================================================================
   9. SHELL
   ===================================================================== */
var Shell = (function () {
  var el = {}, active = 'deaths', timer = null, live = true, atBottom = true;

  /* Both forums sit in their world's category now; only the command log
     and the notifications are the bot's own. */
  var ORDER = [
    { cat: function () {
        var c = Demos.online.counts();
        return WORLD + '・🤍' + c.a + '💀' + c.e;
      } },
    'online', 'allies', 'enemies', 'neutrals',
    'deaths', 'levels', 'activity', 'stats', 'raids', 'bosses', 'spawns',
    { cat: function () { return 'Violent Bot'; } },
    'log', 'notify'
  ];

  var ICON = {
    text:  '<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4 7.5 20M16.5 4l-2 16M4.5 9h16M3.5 15h16"/></svg>',
    forum: '<svg class="ci fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm16 5a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-4a2 2 0 0 1-1.7-1H16a4 4 0 0 0 4-4V9z"/></svg>',
    caret: '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
  };
  function iconFor(id) { return CH[id].forum ? ICON.forum : ICON.text; }

  /* The channels a reader is NOT in keep going, as they would in a real
     server: a busy one turns white, and #deaths picks up a ping badge now
     and then, since it is the one that mentions roles. Opening a channel
     reads it. Only the feeds do this; a board does not gain posts. */
  var unread = {}, BUSY = ['deaths', 'levels', 'activity', 'deaths'], murmurs = 0;
  function murmur() {
    var r = rng((murmurs += 1) * 7741 + 5);
    var id = pick(r, BUSY);
    if (id === active) return;
    var u = unread[id] || (unread[id] = { pings: 0 });
    if (id === 'deaths' && r() < 0.5) u.pings++;
    sidebar();
  }

  function chanName(id) {
    var c = CH[id], n = Demos.online.counts();
    var suffix = '';
    if (id === 'online') suffix = '-' + (n.a + n.e + n.n);
    if (id === 'allies') suffix = '-' + n.a;
    if (id === 'enemies') suffix = '-' + n.e;
    if (id === 'neutrals') suffix = '-' + n.n;
    return c.icon + '・' + c.nm + suffix;
  }

  function visibleChannels() {
    var sep = Demos.online.mode() === 'separate';
    return ORDER.filter(function (x) {
      if (typeof x !== 'string') return true;
      if (x === 'online') return !sep;
      if (x === 'allies' || x === 'enemies' || x === 'neutrals') return sep;
      return true;
    });
  }

  function sidebar() {
    el.chans.innerHTML = visibleChannels().map(function (x) {
      if (typeof x !== 'string') {
        return '<div class="dc-cat">' + ICON.caret + '<span>' + esc(x.cat()) + '</span></div>';
      }
      var u = unread[x];
      return '<button class="dc-chan' + (u ? ' unread' : '') + '" data-id="' + x + '" aria-current="' + (x === active) + '">' +
               iconFor(x) + '<span class="nm">' + esc(chanName(x)) + '</span>' +
               (u && u.pings ? '<span class="ping" aria-label="' + u.pings + ' mentions">' + u.pings + '</span>' : '') +
             '</button>';
    }).join('');

    el.strip.innerHTML = visibleChannels().filter(function (x) { return typeof x === 'string'; })
      .map(function (x) {
        return '<button data-id="' + x + '" aria-current="' + (x === active) + '">' +
               esc(CH[x].icon + '・' + CH[x].nm) + '</button>';
      }).join('');
  }

  function demoFor(id) {
    if (id === 'allies' || id === 'enemies' || id === 'neutrals') return Demos.online;
    return Demos[id];
  }

  /* ------------------------------------------------------------- tour
     Left alone, the client steps through its own channels with a line
     under it saying what each one is, so a visitor who never clicks still
     sees more than #deaths. It runs only while the client is on screen,
     and the first press or key inside the client stops it for good: from
     then on the reader is driving, and a channel changing under them
     would be the page taking the wheel back. The button resumes it.

     Six stops, not all ten channels: the four left out are variations a
     reader finds from the sidebar, and a lap has to be short enough to
     come round again. */
  var TOUR = [
    { id: 'deaths', ms: 7000, cap: 'Every death on your world, minutes after it happens, coloured by whose side they were on.' },
    { id: 'online', ms: 7000, cap: 'Who is online right now, split into your allies, your enemies and everybody else.' },
    { id: 'bosses', ms: 8000, cap: 'Every boss by its chance of being up today. Open one, check its spot and press Boss found.' },
    { id: 'raids',  ms: 9000, cap: 'Raids as they are announced, a subarea is revealed and they start, with alerts in your DMs.' },
    { id: 'spawns', ms: 7000, cap: 'Claim a respawn or book one for later, from Discord or from the web dashboard.' },
    { id: 'stats',  ms: 8000, cap: 'What your world did yesterday, posted after every server save. The charts open full size.' }
  ];
  var TOUR_LABEL = { stats: 'statistics', spawns: 'respawns' };
  var tour = { i: 0, elapsed: 0, paused: false, seen: false, reduced: false };

  function tourIndex(id) {
    for (var k = 0; k < TOUR.length; k++) if (TOUR[k].id === id) return k;
    return -1;
  }

  function tourProgress() {
    var k = tourIndex(active);
    [].forEach.call(el.tourSegs.children, function (seg, n) {
      var now = n === k;
      seg.classList.toggle('now', now);
      seg.setAttribute('aria-current', String(now));
      seg.style.setProperty('--p', now ? Math.min(1, tour.elapsed / TOUR[k].ms).toFixed(3) : n < tour.i ? '1' : '0');
    });
  }

  function tourPaint() {
    var k = tourIndex(active);
    el.tourStep.textContent = k < 0 ? '' : (k + 1) + ' / ' + TOUR.length;
    /* Off the tour's route the line still says what the channel is. */
    el.tourCap.textContent = k < 0 ? CH[active].topic : TOUR[k].cap;
    var mode = tour.reduced ? 'next' : tour.paused ? 'play' : 'pause';
    if (el.tourBtn.getAttribute('data-mode') !== mode) {
      var B = {
        pause: ['player-pause', 'Pause', 'Pause the tour'],
        play:  ['player-play', 'Resume tour', 'Resume the tour'],
        next:  ['player-skip-forward', 'Next', 'Show the next channel']
      }[mode];
      el.tourBtn.setAttribute('data-mode', mode);
      el.tourBtn.setAttribute('aria-label', B[2]);
      el.tourBtn.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-' + B[0] + '"/></svg><span>' + B[1] + '</span>';
    }
    tourProgress();
  }

  function tourGo(k) {
    tour.i = (k + TOUR.length) % TOUR.length;
    tour.elapsed = 0;
    /* A reader who left the forum inside a post finds the gallery again. */
    if (TOUR[tour.i].id === 'bosses') Demos.bosses.act('back');
    select(TOUR[tour.i].id);
  }

  function tourTick() {
    if (tour.paused || tour.reduced || !tour.seen || document.hidden) return;
    if (tourIndex(active) < 0) return;
    tour.elapsed += 100;
    if (tour.elapsed >= TOUR[tour.i].ms) tourGo(tour.i + 1); else tourProgress();
  }

  function takeOver() {
    if (tour.paused) return;
    tour.paused = true;
    tourPaint();
  }

  /* The member list beside a text channel on a wide screen. Set dressing,
     drawn once: the same members who hold the spawns and check the bosses. */
  function members() {
    var HUES = ['#3ba55d', '#e0a93e', '#d23369', '#22a6b3', '#8b5cf6', '#e06c3e', '#5b8cff'];
    function row(name, k, cls) {
      return '<div class="dc-mem' + (cls ? ' ' + cls : '') + '"><span class="a" style="--c:' + HUES[k % HUES.length] + '">' +
             esc(name.charAt(0).toUpperCase()) + '</span><span class="n">' + esc(name) + '</span></div>';
    }
    var on = MEMBERS.slice(0, 7), off = MEMBERS.slice(7);
    el.members.innerHTML =
      '<h5>Violent Bot — 1</h5>' +
      '<div class="dc-mem bot"><span class="a"><img src="assets/img/avatar.png" alt=""></span><span class="n">Violent Bot</span><span class="app">APP</span></div>' +
      '<h5>Online — ' + (on.length + 1) + '</h5>' +
      '<div class="dc-mem"><span class="a" style="--c:linear-gradient(140deg, #5865f2, #8b5cf6)">Y</span><span class="n">you</span></div>' +
      on.map(function (n, k) { return row(n, k); }).join('') +
      '<h5>Offline — ' + off.length + '</h5>' +
      off.map(function (n, k) { return row(n, k + 3, 'off'); }).join('');
  }

  function render(flash) {
    var d = demoFor(active);
    el.name.textContent = chanName(active);
    el.topic.textContent = CH[active].topic;
    el.hash.innerHTML = iconFor(active);
    /* A forum has no message box; a bot's channel has one nobody may use. */
    el.main.setAttribute('data-kind', d.forum ? 'forum' : 'text');

    if (d.forum) {
      el.feed.innerHTML = d.build();
    } else {
      if (active === 'allies') Demos.online.setView('allies');
      if (active === 'enemies') Demos.online.setView('enemies');
      if (active === 'neutrals') Demos.online.setView('neutrals');
      var msgs = d.build();
      el.feed.innerHTML = msgs && msgs.length ? messagesHTML(msgs, flash) : d.empty();
    }
    fallbacks();
  }

  function fallbacks() {
    [].forEach.call(el.feed.querySelectorAll('img[data-fb]'), function (img) {
      img.onerror = function () {
        var fb = img.getAttribute('data-fb');
        if (fb) img.outerHTML = fb; else img.style.visibility = 'hidden';
      };
      img.onload = function () { if (atBottom && !demoFor(active).forum) bottom(); };
      if (img.complete && img.naturalWidth === 0) img.onerror();
    });
  }

  function bottom() { el.feed.scrollTop = el.feed.scrollHeight; atBottom = true; }

  function setLive(on) {
    live = on;
    if (timer) { clearInterval(timer); timer = null; }
    var d = demoFor(active);
    if (on && d.tick && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(function () {
        d.tick();
        var follow = atBottom, keep = el.feed.scrollTop;
        render(!d.fromTop);
        if (follow) bottom(); else el.feed.scrollTop = keep;
        if (active.indexOf('online') === 0 || CH[active].nm) sidebar();
      }, active === 'online' || active === 'allies' ? 4000 : 6000);
    }
  }

  function select(id) {
    if (!CH[id]) return;
    active = id;
    delete unread[id];
    sidebar();
    render(false);
    /* Restart the fade, so every switch reads as the client changing
       channel rather than as the page swapping a block of HTML. */
    el.feed.classList.remove('swap');
    void el.feed.offsetWidth;
    el.feed.classList.add('swap');
    if (demoFor(id).fromTop) { el.feed.scrollTop = 0; atBottom = false; }
    else { atBottom = true; bottom(); }
    setLive(true);

    /* On a phone the channels are a strip of pills, and the tour would
       otherwise select one that is off the edge of it. Set by hand:
       scrollIntoView would move the page as well. */
    var pill = el.strip.querySelector('[aria-current="true"]');
    if (pill) {
      el.strip.scrollLeft += pill.getBoundingClientRect().left - el.strip.getBoundingClientRect().left -
                             (el.strip.clientWidth - pill.offsetWidth) / 2;
    }

    var k = tourIndex(id);
    if (k >= 0 && k !== tour.i) { tour.i = k; tour.elapsed = 0; }
    tourPaint();

    var d = demoFor(id);
    if (d.onEnter) {
      d.onEnter(function (n) {
        if (active !== id) return;   /* they navigated away mid-sequence */
        d.setStep(n);
        render(n > 0);
        bottom();
      });
    }
  }

  return {
    init: function () {
      el.chans = document.getElementById('chans');
      el.strip = document.getElementById('strip');
      el.feed = document.getElementById('feed');
      el.name = document.getElementById('chName');
      el.topic = document.getElementById('chTopic');
      el.hash = document.getElementById('chHash');
      el.main = el.feed.closest('.dc-main');
      el.client = el.feed.closest('.dc');
      el.zoom = document.getElementById('dcZoom');
      el.members = document.getElementById('members');
      el.tourBtn = document.getElementById('tourBtn');
      el.tourStep = document.getElementById('tourStep');
      el.tourCap = document.getElementById('tourCap');
      el.tourSegs = document.getElementById('tourSegs');

      members();

      el.tourSegs.innerHTML = TOUR.map(function (t, k) {
        var label = TOUR_LABEL[t.id] || t.id;
        return '<button type="button" class="tour-seg" data-step="' + k + '" title="#' + label + '">' +
               '<span class="bar"><i></i></span><span class="l">' + label + '</span></button>';
      }).join('');
      el.tourSegs.addEventListener('click', function (ev) {
        var seg = ev.target.closest('[data-step]');
        if (seg) tourGo(+seg.dataset.step);
      });
      el.tourBtn.addEventListener('click', function () {
        if (tour.reduced) { tourGo(tour.i + 1); return; }
        tour.paused = !tour.paused;
        /* Resumed from a channel the tour does not visit: carry on from
           the stop after the last one it showed. */
        if (!tour.paused && tourIndex(active) < 0) tourGo(tour.i + 1); else tourPaint();
      });

      /* Reading is not driving. A wheel over the feed only buys the step
         more time; it takes a click or a key to stop the tour. A click
         rather than a press, because on a phone a press is also how a
         swipe past the client begins, and that is not somebody driving. */
      el.client.addEventListener('click', takeOver, true);
      el.client.addEventListener('keydown', takeOver);
      el.feed.addEventListener('wheel', function () {
        var k = tourIndex(active);
        if (k >= 0) tour.elapsed = Math.min(tour.elapsed, TOUR[k].ms - 4000);
      }, { passive: true });

      tour.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          tour.seen = entries[entries.length - 1].isIntersecting;
        }, { threshold: 0.4 }).observe(el.client);
      } else {
        tour.seen = true;
      }
      setInterval(tourTick, 100);

      el.feed.addEventListener('scroll', function () {
        atBottom = el.feed.scrollHeight - el.feed.scrollTop - el.feed.clientHeight < 40;
      });

      [el.chans, el.strip].forEach(function (host) {
        host.addEventListener('click', function (ev) {
          var b = ev.target.closest('[data-id]');
          if (b) select(b.dataset.id);
        });
      });

      /* Discord components inside the feed. A handler that answers 'top'
         has changed what the channel is showing, not just a part of it. */
      function redraw(how) {
        render(false);
        if (how === 'top') el.feed.scrollTop = 0;
      }
      el.feed.addEventListener('click', function (ev) {
        var d = demoFor(active);

        /* A picture the bot drew opens full size, as Discord's does. */
        var pic = ev.target.closest('img[data-zoom]');
        if (pic) { zoom(pic.src); return; }

        /* Character and guild links have nowhere to go in a demo, and
           following one used to scroll the page back to the heading. The
           pinned Bosses Due post is the exception: its names open posts. */
        var a = ev.target.closest('a[href^="#boss-"], a[href="#features"]');
        if (a) {
          ev.preventDefault();
          if (a.getAttribute('href') !== '#features') redraw(Demos.bosses.toggleOpen(a.getAttribute('href').slice(6)));
          return;
        }

        var b = ev.target.closest('[data-act]');
        if (b && !b.disabled) {
          var done = d.act && d.act(b.dataset.act);
          if (done) { redraw(done); return; }
        }
        if (!d.forum) return;
        var tag = ev.target.closest('.fr-tag');
        if (tag) { d.setFilter(tag.dataset.tag); redraw(); return; }
        var post = ev.target.closest('[data-post]');
        if (post && !ev.target.closest('.fr-open')) redraw(d.toggleOpen(post.dataset.post));
      });

      function zoom(src) {
        el.zoom.querySelector('img').src = src;
        el.zoom.hidden = false;
      }
      el.zoom.addEventListener('click', function () { el.zoom.hidden = true; });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') el.zoom.hidden = true;
      });

      setInterval(murmur, 9000);

      /* The dashboard writes to the same board this forum draws, so a
         claim made down there is a change up here. Only redraws when
         #spawns is the channel on screen; every other channel reads
         nothing from SpawnState. */
      SpawnState.subscribe(function () {
        if (active === 'spawns') render(false);
      });

      select('deaths');
    }
  };

})();

/* What the dashboard needs from in here. The respawn board is a second
   front door onto the same spawns, so it shares the state rather than
   keeping its own — see assets/js/dashboard.js. */
window.VBDemo = {
  SpawnState: SpawnState,
  SPAWNS: SPAWNS,
  MEMBERS: MEMBERS,
  creatureImg: creatureImg,
  clockTime: clockTime,
  esc: esc
};

document.addEventListener('DOMContentLoaded', function () { Shell.init(); });
})();
