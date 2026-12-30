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
  bar_chart:      ['1f4ca', '📊'],
  chart_up:       ['1f4c8', '📈'],
  white_heart:    ['1f90d', '🤍'],
  crossbones:     ['2620',  '☠️'],
  skull:          ['1f480', '💀'],
  sparkling_heart: ['1f496', '💖'],
  memo:           ['1f4dd', '📝'],
  loudspeaker:    ['1f4e2', '📢'],
  dragon_face:    ['1f432', '🐲'],
  desktop:        ['1f5a5', '🖥️'],
  crown:          ['1f451', '👑'],
  trophy:         ['1f3c6', '🏆'],
  mag:            ['1f50d', '🔍'],
  dash:           ['1f4a8', '💨'],
  map:            ['1f5fa', '🗺️'],
  star:           ['2b50',  '⭐'],
  round_pushpin:  ['1f4cd', '📍'],
  bell:           ['1f514', '🔔'],
  telescope:      ['1f52d', '🔭'],
  clock_six:      ['1f555', '🕕'],
  hourglass:      ['23f3',  '⏳'],
  busts:          ['1f465', '👥'],
  clapper:        ['1f3ac', '🎬'],
  unicorn:        ['1f984', '🦄'],
  compass:        ['1f9ed', '🧭'],
  red_circle:     ['1f534', '🔴'],
  speech:         ['1f4ac', '💬']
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
  ybe:        'ybe',
  no:         'no',
  echowarden: 'echowarden.gif',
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

/* The same emoji typed as a character, so it is drawn the same way. */
var CHAR = {};
Object.keys(UNI).forEach(function (name) { CHAR[UNI[name][1]] = name; });
var CHARS = new RegExp(Object.keys(CHAR).join('|'), 'g');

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

/* s and x have no small capital, and stand among them as themselves. */
var SMALL = /[sx]*[ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀᴛᴜᴠᴡʏᴢ][ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀᴛᴜᴠᴡʏᴢsx]*/g;
function caps(html) { return html.replace(SMALL, '<span class="sc">$&</span>'); }

/* A name with emoji in it: a channel's, a category's. */
function emo(text) { return caps(esc(text)).replace(CHARS, function (c) { return uni(CHAR[c]); }); }

function md(text, ago) {
  var s = caps(esc(text)).replace(CHARS, function (c) { return ':' + CHAR[c] + ':'; });
  s = s.replace(/&lt;t:(-?\d+):D&gt;/g, function (_, n) { return '<span class="dc-ts">' + date(+n, true) + '</span>'; });
  s = s.replace(/&lt;t:(-?\d+):([stf])&gt;/g, function (_, n, how) {
    var d = new Date(Date.now() + n * 1000), t = timeOf(d);
    return '<span class="dc-ts">' + (how === 's' ? d.toLocaleDateString('en-GB') + ' ' : how === 'f' ? date(+n) + ' ' : '') + t + '</span>';
  });
  s = s.replace(/&lt;#(.+?)&gt;/g, '<span class="dc-mention">$1</span>');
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
  s = s.replace(/@([\w. ]+)@/g, function (_, name) {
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

/* Bosses in Config.notableCreatures: these turn a death purple and ping
   the Rare Boss role. */
var BOSSES = [
  { n: 'Zushuka',                 f: 'Zushuka' },
  { n: 'Furyosa',                 f: 'Furyosa' },
  { n: 'Arachir the Ancient One', f: 'Arachir_the_Ancient_One' },
  { n: 'Dracola',                 f: 'Dracola' },
  { n: 'Omrafir',                 f: 'Omrafir' }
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
  { code: '1708a', region: 'Issavi',      name: 'Rotten Wasteland North (Soulwar)', creature: 'Rotten_Golem' },
  /* The catalogue is 331 rows long. These twenty are there so the board
     has a server's worth of spawns on it and a reason to scroll. */
  { code: '201',   region: 'Carlin',      name: 'Fire Library',                    creature: 'Burning_Book' },
  { code: '401',   region: 'Edron',       name: 'Cyclopolis Behemoths',            creature: 'Behemoth' },
  { code: '407',   region: 'Edron',       name: 'Inquisition - Hall of the Colossi', creature: 'Juggernaut' },
  { code: '506',   region: 'Venore',      name: 'Pits of Inferno - Bazir',         creature: 'Nightmare' },
  { code: '508',   region: 'Venore',      name: 'Pits of Inferno - Dragon Lord Lair', creature: 'Dragon_Lord' },
  { code: '511b',  region: 'Venore',      name: 'Buried Cathedral -2',             creature: 'Burster_Spectre' },
  { code: '606a',  region: 'Darashia',    name: 'Grounds of Damnation (DT Seal -1)', creature: 'Vexclaw' },
  { code: '611',   region: 'Darashia',    name: 'Halls of Ascension - Feru Final Way', creature: 'Hellflayer' },
  { code: '614a',  region: 'Darashia',    name: 'Lion Sanctum -1',                 creature: 'Werelioness' },
  { code: '708',   region: 'Ankrahmun',   name: 'Shadow Tomb (Mahrdis)',           creature: 'Demon_Skeleton' },
  { code: '712',   region: 'Ankrahmun',   name: 'Nightmare Isles',                 creature: 'Choking_Fear' },
  { code: '714',   region: 'Ankrahmun',   name: 'Cobra Bastion',                   creature: 'Cobra_Assassin' },
  { code: '802',   region: 'Port Hope',   name: 'Banuta Underground -5',           creature: 'Serpent_Spawn' },
  { code: '811',   region: 'Port Hope',   name: 'Medusa Tower',                    creature: 'Medusa' },
  { code: '812',   region: 'Port Hope',   name: 'Tiquanda Spider Caves',           creature: 'Giant_Spider' },
  { code: '817a',  region: 'Port Hope',   name: 'True Asuri -1',                   creature: 'True_Dawnfire_Asura' },
  { code: '907',   region: 'Liberty Bay', name: 'Talahu Hydras',                   creature: 'Hydra' },
  { code: '1007',  region: 'Svargrond',   name: 'Okolnir',                         creature: 'Frost_Dragon' },
  { code: '1204',  region: 'Farmine',     name: 'Falcon Bastion (Castle)',         creature: 'Falcon_Knight' },
  { code: '1504',  region: 'Roshamuul',   name: 'Lower Roshamuul',                 creature: 'Silencer' }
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
    /* Past the first twelve the board is what a real one mostly is: free
       spawns, fading by how long ago anyone was on them, with the odd
       hunt and booking among them. */
    var rest = ['free', 'free', 'claimed', 'free', 'booked', 'free', 'free', 'free', 'confirmed', 'free',
                'claimed', 'free', 'free', 'booked', 'free', 'free', 'free', 'claimed', 'free', 'free'];
    var freeIdle = [35, 1900, 26000], bookedIdle = [180, 900, 3200, 7000, 400];
    /* Minutes since anyone was on it, from this morning to last month, for
       the rows the two short lists above do not reach. Only those rows
       draw from it, so the first twelve seed exactly as they always did. */
    var idleSpread = [50, 140, 420, 1100, 2400, 4300, 8000, 15000, 30000, 52000];
    function idleFrom(list) { return list.length ? list.shift() : pick(r, idleSpread) + between(r, 0, 40); }

    SPAWNS.forEach(function (s, i) {
      var state = i < plan.length ? plan[i] : rest[(i - plan.length) % rest.length];
      if (state === 'free') { rows[s.code] = { state: 'free', idle: idleFrom(freeIdle) }; return; }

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
        idle: state === 'claimed' ? 0 : idleFrom(bookedIdle)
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
/* The character each member claims with. */
var CHARS_OF = { you: 'Tarn Oakhollow' };
MEMBERS.forEach(function (m, i) { CHARS_OF[m] = ALLIES[i % ALLIES.length].name; });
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

function timeOf(d) {
  var h = d.getHours(), m = d.getMinutes();
  return ('0' + (h % 12 || 12)).slice(-2) + ':' + ('0' + m).slice(-2) + ' ' + (h >= 12 ? 'PM' : 'AM');
}
function clock(ago) {
  var d = new Date(Date.now() - ago * 1000), time = timeOf(d);
  var days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 86400000);
  if (days === 0) return time;
  if (days === 1) return 'Yesterday at ' + time;
  return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear() + ' ' + time;
}
/* Seconds since the last server save, 10:00 in Berlin. */
var SINCE_SAVE = (function () {
  var t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' }).split(':');
  return (t[0] * 60 + +t[1] + 840) % 1440 * 60;
})();
/* `client`: a date Discord writes rather than the bot, 03 December 2026. */
function date(ahead, client) {
  return new Date(Date.now() + ahead * 1000).toLocaleDateString('en-GB', { day: client ? '2-digit' : 'numeric', month: 'long', year: 'numeric' });
}

/* The page's symbols, at the top of index.html. */
function ic(name) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
/* The client's own, which are solid. */
function di(name) { return '<svg class="di" aria-hidden="true"><use href="#d-' + name + '"/></svg>'; }
var CLYDE = '<svg class="wump" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-discord"/></svg>';
var AVATAR = 'assets/img/avatar.png';
var APP = '<span class="app"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 8.3l2.7 2.7 5-5.6"/></svg>APP</span>';
var EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C5.6 5 2 12 2 12s3.6 7 10 7 10-7 10-7-3.6-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>';
/* Discord marks a link button with this arrow. */
var EXT = '<svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg>';

function embedHTML(e, ago) {
  /* A death says when the character died, not when it was posted. */
  if (e.tsAgo != null) ago = e.tsAgo;
  var body = '';
  if (e.title) body += '<div class="etitle' + (e.plain ? ' plain' : '') + '">' + md(e.title, ago) + '</div>';
  if (e.desc) body += '<div class="de">' + md(e.desc, ago) + '</div>';
  if (e.foot) body += '<div class="ft">' + esc(e.foot) + '</div>';
  return '<div class="emb' + (e.thumb ? ' thumbed' : '') + '" style="--edge:' + e.color + '"><div class="in">' +
           '<div class="body">' + body + '</div>' +
           (e.thumb ? '<img class="th" src="' + e.thumb + '" alt="" data-fb="">' : '') +
         '</div></div>';
}

function glyph(g) {
  var name = CHAR[g];
  return name ? uni(name) : '<span class="g">' + g + '</span>';
}
/* A button with somewhere to go is a link, as Discord's are. One with
   neither `href` nor `act` is there because the bot's message has it. */
function buttonsHTML(row, inCard) {
  return '<div class="dc-row' + (inCard ? ' in-card' : '') + '">' + row.map(function (b) {
    var tag = b.href ? 'a' : 'button';
    return '<' + tag + ' class="dc-btn ' + (b.style || 'secondary') + (b.label ? '' : ' bare') + '"' +
           (b.href ? ' href="' + b.href + '"' : ' type="button"') +
           (b.label || !b.name ? '' : ' aria-label="' + b.name + '"') +
           (b.disabled ? ' disabled' : '') +
           (b.act ? ' data-act="' + b.act + '"' : '') + '>' +
           (b.emoji ? (UNI[b.emoji] ? uni(b.emoji) : custom(b.emoji)) : '') +
           (b.glyph ? glyph(b.glyph) : '') +
           (b.label ? '<span>' + esc(b.label) + '</span>' : '') +
           (b.href ? EXT : '') + '</' + tag + '>';
  }).join('') + '</div>';
}

/* Components V2: containers of text, sections with a button or thumbnail
   at their right, dividers, pictures and rows; a row may stand outside. */
function v2HTML(list, ago) {
  return list.map(function (c) {
    if (c.t === 'row') return buttonsHTML(c.buttons);
    if (c.t === 'card') {
      /* A picture or a menu takes the card's full width; text only its own. */
      var wide = c.items.some(function (x) { return x.t === 'select' || x.t === 'gallery' && !x.sprite; });
      return '<div class="v2' + (wide ? ' wide' : '') + (c.accent ? ' accent" style="--edge:' + c.accent : '') + '">' +
             c.items.map(function (x) { return v2Item(x, ago); }).join('') + '</div>';
    }
    return v2Item(c, ago);
  }).join('');
}
function v2Item(x, ago) {
  if (x.t === 'sep') return '<div class="v2-sep"></div>';
  if (x.t === 'gallery') {
    return '<div class="v2-gal' + (x.sprite ? ' sprite' : '') + '"><img src="' + x.src + '" alt=""' +
           (x.sprite ? '' : ' data-zoom') + (x.w ? ' width="' + x.w + '" height="' + x.h + '"' : '') + ' data-fb=""></div>';
  }
  if (x.t === 'row') return buttonsHTML(x.buttons, true);
  if (x.t === 'select') {
    return '<div class="v2-sel">' + (x.emoji ? custom(x.emoji) : '') + (x.glyph ? glyph(x.glyph) : '') +
           '<span>' + esc(x.label) + '</span>' +
           '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg></div>';
  }
  var text = '<div class="dc-md">' + md(x.md, ago) + '</div>';
  if (x.t === 'text') return text;
  return '<div class="v2-sec">' + text +
         (x.thumb ? '<img class="v2-th" src="' + x.thumb + '" alt="" data-fb="">'
          : x.button ? buttonsHTML([x.button], true) : x.side) + '</div>';
}

/* What a reply answers: the bot's post its button is on, or a command. */
function refHTML(r) {
  return '<div class="ref">' + (r.cmd
    ? '<span class="me">' + CLYDE + '</span><b>you</b> used <span class="cmd">' + esc(r.cmd) + '</span>'
    : '<img src="' + AVATAR + '" alt=""><b class="bot">Violent Bot</b>' + APP + '<span class="pv">' + esc(r.post) + '</span>') + '</div>';
}

/* `join` runs a message on under the last one's header, `ping` is one that
   mentions the reader, `eph` one only they can see, `menu` one with Apps. */
function messageHTML(m, flash) {
  var join = m.join && !m.ref;
  var h = '<div class="msg' + (join ? ' join' : '') + (m.ref ? ' has-ref' : '') + (m.ping ? ' ping' : '') + (m.eph ? ' eph' : '') +
          (flash ? ' new' : '') + '"' + (m.menu ? ' data-menu="' + m.menu + '"' : '') + '>' +
          (m.ref ? refHTML(m.ref) : '') +
          (join ? '<span class="gut">' + clock(m.ago).slice(-8) + '</span>'
            : '<img class="av" src="' + AVATAR + '" alt="">' +
              '<div class="hd"><span class="who">Violent Bot</span>' + APP + '<span class="ts">' + clock(m.ago) + '</span>' +
              (m.eph || m.ping ? '' : di('silent')) + '</div>');
  if (m.text) h += '<div class="dc-md">' + md(m.text, m.ago) + '</div>';
  (m.embeds || []).forEach(function (e) { h += embedHTML(e, m.ago); });
  if (m.v2) h += v2HTML(m.v2, m.ago);
  if (m.buttons) h += buttonsHTML(m.buttons);
  if (m.edited) h += '<span class="edited">(edited)</span>';
  if (m.eph) h += '<div class="eph-foot">' + EYE + 'Only you can see this • <button type="button" data-act="dismiss">Dismiss message</button></div>';
  if (m.menu) {
    h += '<div class="bar"><span>' + di('emoji') + '</span><span>' + ic('arrow-back-up') + '</span><span>' + ic('arrow-forward-up') +
         '</span><button type="button" data-more aria-label="More">' + ic('dots') + '</button></div>';
  }
  return h + '</div>';
}

/* A rule under each calendar day, red where the unread begin. */
function dayOf(ago) { return date(-ago, true); }
function messagesHTML(list, flashLast) {
  var day = null;
  return list.map(function (m, i) {
    var h = '', d = dayOf(m.ago);
    if (d !== day || m.fresh) {
      h = '<div class="dc-day' + (m.fresh ? ' new' : '') + '">' + (d !== day ? '<span>' + d + '</span>' : '') +
          (m.fresh ? '<span class="pill">NEW</span>' : '') + '</div>';
      day = d;
      if (m.join) { m = Object.create(m); m.join = false; }
    }
    return h + messageHTML(m, flashLast && i === list.length - 1);
  }).join('');
}

/* ---------------------------------------------------------------------
   A forum: its posts, and the open one beside them.
   ------------------------------------------------------------------ */
var HASH = '<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M10.99 3.16A1 1 0 1 0 9 2.84L8.15 8H4a1 1 0 0 0 0 2h3.82l-.67 4H3a1 1 0 1 0 0 2h3.82l-.8 4.84a1 1 0 0 0 1.97.32L8.85 16h4.97l-.8 4.84a1 1 0 0 0 1.97.32l.86-5.16H20a1 1 0 1 0 0-2h-3.82l.67-4H21a1 1 0 1 0 0-2h-3.82l.8-4.84a1 1 0 1 0-1.97-.32L15.15 8h-4.97l.8-4.84ZM14.15 14l.67-4H9.85l-.67 4h4.97Z"/></svg>';
var FORUM = '<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm16 5a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-4a2 2 0 0 1-1.7-1H16a4 4 0 0 0 4-4V9z"/></svg>';
var BACK = '<button class="dc-back" type="button" data-nav="list" aria-label="Channels">' + ic('chevron-left') + '</button>';
var PIN = '<span class="fr-pin">' + di('pin') + '</span>';

function pillsHTML(tags) {
  return '<span class="tgs">' + tags.map(function (t) { return '<span class="fr-pill">' + md(t, 0) + '</span>'; }).join('') + '</span>';
}
function shortAgo(mins) {
  return mins < 60 ? Math.max(1, Math.round(mins)) + 'm ago' : mins < 1440 ? Math.floor(mins / 60) + 'h ago' : Math.floor(mins / 1440) + 'd ago';
}
/* o: id, tags as [key, label], filter, list, panel */
function forumHTML(o) {
  return '<div class="fr" data-view="' + o.id + '">' +
      '<div class="dc-top">' + BACK + '<span class="h">' + FORUM + '</span><span class="nm">' + emo(CH[o.id].icon + '・' + CH[o.id].nm) + '</span>' +
        '<span class="topic">' + esc(CH[o.id].topic) + '</span>' +
        '<span class="dc-tools" aria-hidden="true">' + di('bell') + di('members') + '<span class="find"><span>Search Violent Bot</span>' + di('search') + '</span></span></div>' +
      '<div class="fr-scroll" data-keep="list">' +
        '<div class="fr-search" aria-hidden="true">' + di('search') + '<span>Search or create a post...</span>' +
          '<span class="fr-rules">' + di('rules') + '</span><span class="dc-btn primary">' + di('bubble') + 'New Post</span></div>' +
        '<div class="fr-bar"><span class="fr-sort" aria-hidden="true">' + ic('arrows-sort') + '<span>Sort &amp; view</span>' + ic('chevron-down') + '</span><i></i>' +
          '<span class="fr-tags">' + o.tags.map(function (t) {
            return '<button type="button" class="fr-tag" data-tag="' + t[0] + '" aria-pressed="' + (o.filter === t[0]) + '">' + md(t[1], 0) + '</button>';
          }).join('') + '</span><span class="fr-sort" aria-hidden="true">All' + ic('chevron-down') + '</span></div>' +
        o.list + '</div>' +
    '</div>' + (o.panel || '');
}
/* An open post: its first message, the bar Discord puts under that, then
   whatever was said after it. */
function panelHTML(title, tags, messages) {
  return '<div class="fr-panel">' +
      '<div class="ph"><button class="back" type="button" data-act="close-post" aria-label="Back to the posts">' + ic('chevron-left') + '</button>' +
        '<span>' + title + '</span>' + di('dots') + '<button class="x" type="button" data-act="close-post" aria-label="Close">' + ic('x') + '</button></div>' +
      '<div class="dc-scroll" data-keep="post"><div class="pt">' + di('bubble') + '<h3>' + title + '</h3>' + (tags.length ? pillsHTML(tags) : '') + '</div>' +
        messagesHTML(messages.slice(0, 1)) +
        '<div class="fr-react" aria-hidden="true"><span class="dc-btn secondary">' + di('emoji') + 'React to Post</span>' +
          '<span class="dc-btn secondary">' + di('bell') + 'Follow</span><span class="dc-btn secondary">' + ic('link') + '</span></div>' +
        (messages.length > 1 ? '<div class="fr-band"></div>' + messagesHTML(messages.slice(1)) : '') + '</div>' +
      '<div class="dc-compose open" aria-hidden="true">' + di('plus') + '<span>Send a message in "' + title + '"</span>' + di('emoji') + di('apps') + '</div></div>';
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
              topic: 'Every death on the server, coloured by whose side they were on.', open: true },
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
  log:      { icon: '🖥️', nm: 'ᴄᴏᴍᴍᴀɴᴅ-ʟᴏɢ',
              topic: 'Every command run, and every enemy the bot found on its own.' },
  notify:   { icon: '👑', nm: 'ɴᴏᴛɪғɪᴄᴀᴛɪᴏɴs', open: true,
              topic: 'The dashboard, cooldowns, roles to be pinged with, and the day after server save.' },
  spawns:   { icon: '📅', nm: 'sᴘᴀᴡɴs', forum: true,
              topic: "One post per respawn, showing who's on it and who's next. Every code is on the board post." }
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
   #deaths — TibiaBot.scala, presentation/DeathEmbeds.scala and
   ExivaList.scala, interactions/DeathPostApps.scala. What a member can do
   with a death is in its Apps menu: a right click, or the ⋯ of its
   toolbar.
   ------------------------------------------------------------------ */
/* The roles the reader wears, which #notifications hands out and a ping in
   here lights up for. */
var MY_ROLES = { 'Fullbless': false, 'Rare Boss': true, 'PVP': true };

/* An answer to the reader alone, at the foot of the channel. */
function privately(ref, text) { return { ago: 0, eph: true, ref: ref, embeds: [{ color: C.brand, desc: text }] }; }

Demos.deaths = (function () {
  /* 20 is the bot's own default for deaths_min. */
  var MIN = 20;
  var pool = [], cursor = 0;
  var exiva = { 2: true };
  var PING = { allypk: 'PVP', nemesis: 'Rare Boss', fullbless: 'Fullbless' };

  function make(i) {
    var r = rng(i * 7919 + 13);

    /* Every sixth death is one of yours, killed by players: the case the
       channel exists for, and too rare to leave to chance. */
    var allyPk = i % 6 === 2;
    var c = allyPk ? allyAt(i) : charAt(i * STRIDE.deaths);
    var lvl = Math.max(8, c.level + between(r, -6, 6));
    var pvp = allyPk || r() < 0.34;
    var boss = !pvp && r() < 0.08;
    var envr = !pvp && !boss && r() < 0.12;
    var suicide = !pvp && !boss && !envr && r() < 0.05;

    /* The inverse of #activity's colours: an enemy dying is green. */
    var col = c.side === 'ally' ? C.red
            : c.side === 'enemy' ? C.green
            : (c.guild ? C.greyGuild : C.brand);

    var killers, thumb, hunters = [];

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
      hunters = ks.map(function (x) { return x.name; });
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

    /* TibiaBot's notablePoke: which role is pinged. */
    var kind = pvp ? (c.side === 'ally' ? 'allypk' : '')
             : boss ? 'nemesis'
             : c.side === 'enemy' && lvl >= 250 ? 'fullbless' : '';

    return {
      /* tibia.com lists a death one to five minutes late. Its own
         generator, so the rest of the death is undisturbed. */
      lag: between(rng(i * 2749 + 61), 60, 300),
      lvl: lvl, col: col, voc: c.voc, name: c.name, thumb: thumb, hunters: hunters, role: PING[kind],
      desc: guildLine(c) + (pvp ? 'Killed' : 'Died') + ' <t:0:R> at level ' + lvl + '\nby ' + killers + '.'
    };
  }

  function fx(i) { if (!pool[i]) pool[i] = make(i); return pool[i]; }

  /* Deaths and the replies among them, oldest first, 5 to 10 seconds apart. */
  var posted = [], KEEP = 11;
  (function seed() {
    var r = rng(515151);
    var t = 5;
    for (var i = KEEP - 1; i >= 0; i--) {
      posted.unshift({ i: i, ago: t });
      t += between(r, 5, 10);
    }
    cursor = KEEP;
  })();

  function reply(ref, text) {
    posted = posted.filter(function (p) { return !p.reply; });
    posted.push({ reply: privately(ref, text), ago: 0 });
    return 'bottom';
  }
  function linked(f) { return '**[' + f.name + '](#features)**'; }

  return {
    ch: 'deaths',
    build: function () {
      return posted.filter(function (p) { return p.reply || fx(p.i).lvl >= MIN; }).map(function (p, n, all) {
        if (p.reply) { p.reply.ago = p.ago; return p.reply; }
        var f = fx(p.i), d = f.desc;
        if (exiva[p.i]) {
          f.hunters.forEach(function (name, k) {
            d += '\n' + (k ? '<:indent:>' : '<:exiva:>') + ' `exiva "' + name + '"`';
          });
        }
        return {
          ago: p.ago, join: n > 0 && !all[n - 1].reply, menu: 'd' + p.i,
          text: f.role ? '@' + WORLD + ' ' + f.role + '@' : null, ping: !!MY_ROLES[f.role],
          embeds: [{ color: f.col, title: vc(f.voc) + ' ' + f.name + ' ' + vc(f.voc), desc: d, thumb: f.thumb, tsAgo: p.ago + f.lag }]
        };
      });
    },
    apps: function (key) {
      var i = key.slice(1);
      return [{ label: 'Exiva list', act: 'exiva:' + i }, { label: 'Add screenshot or clip', act: 'form:' + i }];
    },
    act: function (a) {
      var parts = a.split(':'), i = parts[1];
      if (a === 'dismiss') { posted = posted.filter(function (p) { return !p.reply; }); return true; }
      if (!fx(i)) return false;
      if (parts[0] === 'exiva') {
        var f = fx(i), ref = { cmd: 'Exiva list' };
        if (exiva[i]) return reply(ref, '<:no:> The exiva list is already on ' + linked(f) + "'s death.");
        if (!f.hunters.length) return reply(ref, '<:no:> No player killed ' + linked(f) + ", so there's no one to exiva.");
        exiva[i] = true;
        return reply(ref, '<:yes:> Added the exiva list to ' + linked(f) + "'s death.");
      }
      if (parts[0] === 'form') return { form: { title: 'Add to ' + fx(i).name + "'s death", act: 'sent:' + i } };
      if (parts[0] === 'sent') {
        return reply({ cmd: 'Add screenshot or clip' }, '🎬 Nothing added. To add a Discord clip, share it to my DMs in the next 5 minutes.');
      }
      return false;
    },
    tick: function () {
      posted.forEach(function (p) { p.ago += 6; });
      posted.push({ i: cursor++, ago: 5 });
      while (posted.length > KEEP) posted.shift();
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
   and presentation/GuildActivity, WorldTransfers.
   ------------------------------------------------------------------ */
Demos.activity = (function () {
  var st = { kinds: { join: 1, leave: 1, swap: 1, rename: 1, transfer: 1, deleted: 1 } };
  var pool = [], cursor = 0;
  var TRACKED = ROSTER.filter(function (c) { return c.side !== 'neutral'; });

  var EV = 'assets/img/demo/events/';
  var THUMB = {
    join:     { ally: EV + 'guildjoingreen.png',  enemy: EV + 'guildjoinred.png' },
    swap:     { ally: EV + 'guildswapgreen.png',  enemy: EV + 'guildswapred.png',  neutral: EV + 'guildswapgrey.png' },
    leave:    { ally: EV + 'guildleaveyellow.png', enemy: EV + 'guildleaveyellow.png' },
    rename:   { ally: EV + 'namechange.png',      enemy: EV + 'namechange.png' },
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
    var kind = i % 9 === 4 ? 'deleted' : i % 5 === 2 ? 'transfer' : pick(r, ['join', 'join', 'leave', 'swap', 'rename']);
    /* Only a transfer is posted for anyone; the rest are of hunted and allied characters. */
    var c = kind === 'transfer' ? charAt(i * STRIDE.activity) : TRACKED[i * 5 % TRACKED.length];
    var lvl = Math.max(20, c.level + between(r, -4, 4));

    /* Hunted red, allied green: the opposite pairing to #deaths. A leave is
       yellow, and a swap goes by the guild joined. */
    var to = kind === 'swap' ? pick(r, ['neutral', 'neutral', c.side]) : c.side;
    var col = kind === 'leave' ? C.yellow : to === 'enemy' ? C.red : to === 'ally' ? C.green : kind === 'transfer' ? C.brand : C.yellow;
    var label = c.side === 'ally' ? 'allied' : 'hunted';
    var g = c.guild;

    var lead = vc(c.voc) + ' **' + lvl + '** — **[' + c.name + '](#features)**';
    var desc;
    if (kind === 'join')       desc = lead + ' joined the **' + label + '** guild **[' + g + '](#features)**.';
    else if (kind === 'leave') desc = lead + ' has left the **' + label + '** guild **[' + g + '](#features)**.';
    else if (kind === 'swap')  desc = lead + ' has left the **' + label + '** guild **[' + g +
                                      '](#features)** and joined the guild **[' +
                                      pick(r, GUILDS[to].filter(function (x) { return x !== g; })) + '](#features)**.';
    else if (kind === 'rename') {
      desc = lead + ' changed their name to **[' + pick(r, NEW_NAMES) + '](#features)**.';
    } else if (kind === 'deleted') {
      desc = lead + ' has been deleted. They were in the **' + label + '** guild **[' + g + '](#features)**.';
    } else {
      desc = lead + ' transferred in from **' + pick(r, OTHER_WORLDS) + '**.';
    }
    return { kind: kind, side: c.side, col: col, desc: desc, thumb: THUMB[kind][to] };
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
           (sideIcon(p) + (p.unicorn ? ' 🦄' : '') + ' ' + duration(p.dur)).trim() +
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
      var parts = [];

      if (st.mode === 'separate') {
        var grp = st.view === 'allies' ? a : st.view === 'enemies' ? e : n;
        if (!grp.length) return null;
        parts = grp.map(line);
      } else {
        /* OnlineListGrouping.combinedChannelBody + withHeaders */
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
      }
      /* OnlineListEmbeds.packMessages: an embed for each side and one more
         every 2950 characters, two of them to a message. */
      var embeds = [], rows = 0;
      parts.forEach(function (row) {
        var heads = row.indexOf('### ') === 0, side = heads && row.indexOf('### [') < 0;
        if (!embeds.length || side || rows >= 28 || (rows >= 26 && heads)) { embeds.push([]); rows = 0; }
        embeds[embeds.length - 1].push(row);
        rows++;
      });
      var msgs = [];
      embeds.forEach(function (lines, i) {
        var e = { color: C.brand, desc: lines.join('\n') };
        if (i === embeds.length - 1) e.foot = 'Last updated • ' + clock(40);
        if (i % 2) msgs[msgs.length - 1].embeds.push(e); else msgs.push({ ago: 40, join: i > 0, embeds: [e] });
      });
      return msgs;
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
   after server save: three cards closing on the pictures the bot draws,
   then the 📊 button, whose reply is StatisticsPanelCard.
   ------------------------------------------------------------------ */
Demos.stats = (function () {
  var st = { panel: false };

  var PIC = 'assets/img/demo/stats/';
  var SIZE = { sides: 320, 'exp-vocations': 174, pvp: 346, 'pvp-hours': 212, 'pvp-vocations': 174, kills: 350, specials: 52 };
  function pic(name) { return { t: 'gallery', src: PIC + name + '.webp', w: 566, h: SIZE[name] }; }

  /* StatLines.who — vocation, level, linked name, side icon. */
  function who(c) {
    var icon = sideIcon(c);
    return vc(c.voc) + ' **' + c.level + '** · **[' + c.name + '](#features)**' + (icon ? ' ' + icon : '');
  }
  function two(row, figure) { return row + '\n-# ' + figure; }
  function section(label, rows) {
    return ['-# **' + label.toUpperCase() + '**'].concat(rows).join('\n');
  }
  function num(n) { return n.toLocaleString('en-US'); }
  var XP_UP = '<:levelup:>', XP_DOWN = '<:lvldown:>';

  /* The posting morning, as StatisticsEmbeds.heading dates it. */
  var AGO = Math.max(60, SINCE_SAVE - 2400);
  var day = new Date(Date.now() - AGO * 1000).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '');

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
    for (var i = 0; i < 10; i++) {
      gains.push({ c: take(260), xp: xp });
      xp = Math.round(xp * (0.82 + r() * 0.1));
    }
    var lost = 11000000;
    for (var j = 0; j < 5; j++) {
      losses.push({ c: take(260), xp: lost });
      lost = Math.round(lost * 0.6);
    }
    return { gains: gains, losses: losses, skill: take(200),
             fraggers: [take(100, 'ally'), take(100, 'ally'), take(100, 'enemy')],
             repeat: take(100, 'enemy'), topKill: take(100, 'enemy'), allyKill: take(100, 'ally') };
  })();

  function gainLine(g, icon) { return two(who(g.c), icon + ' **' + num(g.xp) + '**'); }

  /* StatisticsEmbeds.build's rows, which the post and its reply share. */
  var DAY = [
    section('Top Experience Gained', board.gains.map(function (g) { return gainLine(g, XP_UP); })),
    section('Top Experience Lost', board.losses.map(function (g) { return gainLine(g, XP_DOWN); })),
    section('Top Skill Advancement', [two(who(board.skill), '<a:skillshield:> shielding level **121**')]),
    pic('sides'), pic('exp-vocations')
  ];

  /* blocks: markdown, or a picture. StatisticsCard: a lone heading has no
     divider before the picture under it. */
  function card(colour, blocks) {
    var items = [];
    blocks.forEach(function (b, i) {
      if (i > 1 || i && typeof b === 'string') items.push({ t: 'sep' });
      items.push(typeof b === 'string' ? { t: 'text', md: b } : b);
    });
    return { t: 'card', accent: colour, items: items };
  }

  function panel() {
    var c = card(C.green, ['## 📊 [Top Experience · Today](#features)\n-# Experience gained as of <t:-' + AGO + ':f>.'].concat(DAY));
    c.items.push({ t: 'sep' },
      { t: 'select', emoji: 'levelup', label: 'Exp' },
      { t: 'select', emoji: 'news', label: 'Today' },
      { t: 'select', glyph: '💀', label: 'Hunted & Allies' });
    return [c];
  }

  function build() {
    var world = card(C.green, ['## <a:news:> [' + day + '](#features)'].concat(DAY));

    var pvp = card(C.red, [
      '## :dagger: PVP',
      section('Most Kills', [3, 2, 2].map(function (n, i) { return two(who(board.fraggers[i]), ':crossed_swords: **' + n + ' kills**'); })),
      section('Most Deaths', [two(who(board.repeat), '💀 **3 deaths**')]),
      section('Most Exp Lost', [two(who(board.repeat), XP_DOWN + ' **38,412,880**')]),
      section('Top Enemy Killed', [who(board.topKill), '-# [view](#features)']),
      section('Top Ally Killed', [who(board.allyKill), '-# [view](#features)']),
      pic('pvp'), pic('pvp-hours'), pic('pvp-vocations')
    ]);

    var kills = card(C.yellow, ['## <:creature:> Kill Statistics', pic('kills'), pic('specials')]);

    var msgs = [{ ago: AGO, fresh: true, v2: [world, pvp, kills, { t: 'row', buttons: [{ emoji: 'bar_chart', act: 'more', name: 'More statistics' }] }] }];
    if (st.panel) msgs.push({ ago: 0, eph: true, ref: { post: day }, v2: panel() });
    return msgs;
  }

  return {
    ch: 'stats',
    fromTop: true,
    build: build,
    tick: null,
    act: function (a) {
      if (a === 'dismiss') { st.panel = false; return true; }
      if (a !== 'more') return false;
      st.panel = true;
      return 'reply';
    }
  };
})();

/* ---------------------------------------------------------------------
   #notifications — ChannelService.rebuildNotifications: DashboardCard,
   CooldownEmbeds.tracker, RoleCard.card and ServerSaveCard, the last posted
   again at every server save, with the alerts and 📈 buttons under it.
   ------------------------------------------------------------------ */
Demos.notify = (function () {
  /* reply: what the last button pressed answered with */
  var st = { reply: null, stamps: {}, said: null, undo: null, masslog: 0, muted: 0, lead: '', bounties: [] };

  /* NotifyEmbeds, NotifyButtons and NotifyModals: the two rows that open a form. */
  function masslogForm(act) {
    return { form: { title: 'Mass log alerts', act: act, fields: [
      { label: 'How many enemies need to log in?', help: "I'll DM you if this many enemies log in within 15 minutes.", value: st.masslog || 8, max: 3 }] } };
  }
  function masslogPanel() {
    var off = !st.masslog, n = st.masslog || st.was;
    return { ago: 0, eph: true, ref: { post: WORLD }, embeds: [{ color: '#2f3136',
      desc: '<:yes:> ' + st.lead + "\n\n<:masslog:> I'll DM you when **" + n + '** or more enemies log in on **' + WORLD + '** within **15** minutes.',
      foot: 'Notifications are on' }],
      buttons: off ? [{ style: 'success', label: 'Turn back on', act: 'masslog-again' }]
        : [{ style: 'danger', label: 'Remove', act: 'masslog-drop' }, st.muted > Date.now() ? { emoji: 'no_bell', label: 'Muted', act: 'masslog-mute' } : { emoji: 'bell', label: 'Mute', act: 'masslog-mute' },
           { style: 'primary', label: 'Alert at ' + n, act: 'masslog-at' }] };
  }
  /* domain/MuteScale */
  var MUTES = [[15, '15 minutes'], [30, '30 minutes'], [60, '1 hour'], [120, '2 hours'], [720, '12 hours'], [1440, '24 hours']];
  function muteForm() {
    return { form: { title: 'Quiet these alerts', act: 'masslog-muted', fields: [
      { label: 'Mute for', help: "You'll start hearing from me again after this.", placeholder: 'How long?',
        options: st.muted > Date.now() ? MUTES.concat([[0, 'Unmute now']]) : MUTES }] } };
  }
  function removeForm() {
    return { form: { title: 'Stop watching', act: 'bounty-cut', fields: [
      { label: 'Which bounties?', help: "Pick as many as you like — they'll stop alerting you on " + WORLD + '.', many: true,
        options: st.bounties.map(function (b) { return [b.name, b.name, b.mins + 'm cooldown']; }) }] } };
  }
  function bountyForm() {
    return { form: { title: 'Track a bounty', act: 'bounty-set', fields: [
      { label: 'Which character?', help: "I'll DM you when they log in on " + WORLD + '.', placeholder: 'Character name', max: 29 },
      { label: 'Cooldown between alerts (minutes)', help: 'Change this if your target relogs a lot.', value: 10, max: 4 }] } };
  }
  function bountyPanel(headline) {
    var held = st.bounties;
    return { ago: 0, eph: true, ref: { post: WORLD }, embeds: [{ color: '#2f3136', title: 'Bounties on ' + WORLD, plain: true,
      desc: headline + '\n\n' + (held.length ? held.map(function (b) {
        return '<:bounty:> **[' + b.name + '](#features)** — ' + b.mins + 'm cooldown';
      }).join('\n') : "*You aren't watching anyone on this world.*"),
      foot: held.length ? 'Notifications are on' : 'Nothing tracked here yet' }],
      buttons: [{ style: 'success', label: 'Add', act: 'bounty-add' },
                { style: 'danger', label: 'Remove', act: 'bounty-drop', disabled: !held.length }] };
  }
  /* parseBounded: a whole number between the two, or why not. */
  function bounded(raw, min, max, what) {
    raw = raw.trim();
    return !/^\d+$/.test(raw) ? 'That ' + what + ' needs to be a whole number.' : +raw < min ? 'The lowest ' + what + ' is **' + min + '**.'
      : +raw > max ? 'The highest ' + what + ' is **' + max + '**.' : null;
  }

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
    { id: 'satchel', emoji: 'satchel', pic: 'Galthens_Satchel', name: "Galthen's Satchel", days: 30, done: 'Collected',
      invite: "Let me know when you collect it and I'll message you when the cooldown expires." },
    { id: 'dragonhead', emoji: 'jadedragonhead', pic: 'Jade_Dragon_Head', name: 'Jade Dragon Head', days: 14, done: 'Used',
      invite: "Let me know when you use it and I'll message you when you can use it again." }
  ];

  function item(id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; }

  function trackerRows() {
    var out = [];
    ITEMS.forEach(function (it, i) {
      if (i) out.push({ t: 'sep' });
      out.push({ t: 'sec', md: '<:' + it.emoji + ':> **[' + it.name + '](#features)**\n-# ' + it.days + '-day cooldown\n-# ' + it.invite,
                 button: { style: 'primary', emoji: it.emoji, act: 'cd-open:' + it.id, name: it.name } });
    });
    return out;
  }

  /* CooldownEmbeds.whenChoices */
  var WHEN = [[0, 'Just now'], [1, 'Yesterday'], [2, '2 days ago'], [3, '3 days ago'], [4, '4 days ago'], [5, '5 days ago'],
              [6, '6 days ago'], [7, '1 week ago'], [14, '2 weeks ago'], [21, '3 weeks ago']];
  /* When each was collected, by character; your own is under ''. */
  function stamps(it) { return st.stamps[it.id] || (st.stamps[it.id] = {}); }

  /* ButtonHandler.markForm */
  function markForm(it) {
    var running = !!stamps(it)[''];
    return { form: { title: it.done + ' ' + (running ? 'for a character' : it.name), act: 'cd-set:' + it.id, fields: [
      { label: 'Character', help: running ? 'Yours is counting down, so this one is for a character.' : 'Leave it empty for yourself.',
        placeholder: running ? 'Character name' : 'Optional', max: 30, optional: !running },
      { label: 'When', options: WHEN.filter(function (w) { return w[0] < it.days; }) }] } };
  }
  function mark(it, name, days) {
    var held = stamps(it), when = WHEN.filter(function (w) { return w[0] === days; })[0][1];
    var old = Object.keys(held).filter(function (k) { return k.toLowerCase() === name.toLowerCase(); })[0];
    st.undo = { name: name, at: held[old] };
    delete held[old];
    held[name] = Date.now() - days * 86400000;
    st.said = '<:yes:> ' + it.done + (days ? ' ' + when.toLowerCase() : '') + ' for ' + (name ? '**' + name + '**' : 'you') +
              ': ready again <t:' + (it.days - days) * 86400 + ':R>.';
  }

  /* CooldownEmbeds.panel for one item, as the reply to its tracker button. */
  function cooldown(it) {
    var held = stamps(it);
    function left(name) { return it.days * 86400 - Math.round((Date.now() - held[name]) / 1000); }
    var others = Object.keys(held).filter(Boolean).sort(function (x, y) { return left(x) - left(y); });
    var items = !st.said ? [] : [
      st.undo ? { t: 'sec', md: st.said, button: { label: 'Undo', act: 'cd-undo:' + it.id } } : { t: 'text', md: st.said },
      { t: 'sep' }
    ];
    items.push({ t: 'sec', thumb: creatureImg(it.pic),
      md: '### <:' + it.emoji + ':> [' + it.name + '](#features)\n' +
          (held[''] ? 'Ready <t:' + left('') + ':R>, <t:' + left('') + ':D>' : 'Not tracked') + '\n-# ' + it.days + '-day cooldown' });
    if (others.length) {
      items.push({ t: 'sep' }, { t: 'text', md: others.map(function (n) { return '• **' + n + '** — ready <t:' + left(n) + ':R>'; }).join('\n') });
    }
    items.push({ t: 'sep' }, { t: 'row', buttons: [{ style: 'success', emoji: it.emoji, label: it.done, act: 'cd-mark:' + it.id }] });
    return [{ t: 'card', items: items }];
  }

  /* AlertsPanel.home, for somebody who has picked some. */
  function alerts() {
    var rows = [
      ['🐲 **Bosses**', '🔔 **Zushuka**, **Ocyakao**, **Furyosa**'],
      ['<a:echowarden:> **Echo Wardens**', '🔔 41 of 752 creatures · every world'],
      ['<:archfoe:> **Boosted Boss**', '🔔 Every boosted boss'],
      ['<:levelup:> **Boosted Creature**', ':no_bell: None'],
      ['📢 **Raids**', '🔔 12 of 128 raids'],
      ['🔭 **Events**', '🔔 Every event'],
      ['<:raid:> **Mini World Changes**', '🔔 **Fury Gates**']
    ];
    var items = [{ t: 'text', md: "### <:raid:> Server Save Alerts\n-# I'll DM you any Alerts you have configured below:" }];
    rows.forEach(function (r) {
      items.push({ t: 'sep' }, { t: 'sec', md: r[0] + '\n-# ' + r[1], button: { emoji: 'gear', name: 'Edit' } });
    });
    items.push({ t: 'row', buttons: [{ emoji: 'raid', label: '3 Active Today', act: 'today' }] });
    return [{ t: 'card', items: items }];
  }

  /* AlertsPages.today: the ones you asked for, then the rest by name. */
  function today() {
    function change(name, pic, text) { return { t: 'sec', thumb: creatureImg(pic), md: '**[' + name + '](#features)**' + text }; }
    return [{ t: 'card', items: [
      { t: 'text', md: '### <:raid:> Mini World Changes on <:ybe:> ' + WORLD + '\n-# Active until server save, <t:' + (86400 - SINCE_SAVE) +
                       ':R>. 🔔 is one you get a DM for.' },
      { t: 'sep' },
      change('Fury Gates', 'Furyosa', ' 🔔\n-# A gate to the Fury Dungeon opens in one of the cities, with Furyosa at its end.'),
      change('Oriental Trader', 'Yasir', '\n-# Yasir sails into one of three ports for the day and buys creature products no other trader takes.'),
      change('Thawing', 'Winterblossom', '\n-# The glacier north of Svargrond starts to thaw, and ice flowers can be harvested.'),
      { t: 'row', buttons: [{ emoji: 'gear', name: 'Edit' }, { label: '⤶ Back', act: 'alerts' }] }
    ] }];
  }

  /* BoostedKillsCard: the 📈 beside the alerts button. */
  function boosted() {
    var month = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    function pic(name, h) { return { t: 'gallery', src: 'assets/img/demo/stats/' + name + '.webp', w: 566, h: h }; }
    function label(t) { return { t: 'text', md: '-# **' + t.toUpperCase() + '**' }; }
    return [{ t: 'card', accent: C.yellow, items: [
      { t: 'text', md: '### <:ybe:> [' + WORLD + '](#features)' },
      { t: 'text', md: '## <:levelup:> Boosted\n-# Kills on **' + WORLD + '** as of <t:-' + SINCE_SAVE + ":f>. Today's come in tomorrow." },
      { t: 'sep' }, label('Today'), pic('boosted-today', 92),
      { t: 'sep' }, label('Boss kills'), pic('boosted-week', 161),
      { t: 'sep' }, label('December 2026'), pic('boosted-month', 327),
      { t: 'row', buttons: [{ label: '←' }, { label: 'December 2026', disabled: true }, { label: '→', disabled: month === 'December 2026' }] }
    ] }];
  }

  /* ServerSaveSchedule.rashidLocation, whose day turns over at server save. */
  var RASHID = { Monday: 'Svargrond', Tuesday: 'Liberty Bay', Wednesday: 'Port Hope', Thursday: 'Ankrahmun', Friday: 'Darashia', Saturday: 'Edron', Sunday: 'Carlin' };
  /* BotApp.serverSaveLayout */
  function serverSave() {
    var weekday = new Date(Date.now() - SINCE_SAVE * 1000).toLocaleDateString('en-GB', { timeZone: 'Europe/Berlin', weekday: 'long' });
    function block(label, mark, name, thumb) {
      return { t: 'sec', thumb: thumb, md: '-# ' + smallCaps(label) + '\n### <:indent:>' + mark + ' ' + name };
    }
    var items = [];
    [
      block('Boosted boss', '<:archfoe:>', '**[The Sandking](#features)**', creatureImg('The_Sandking')),
      block('Boosted creature', '<:levelup:>', '**[Death Blob](#features)**', creatureImg('Death_Blob')),
      block('Rashid can be found in', '<:gold:>', '**[' + RASHID[weekday] + '](#features)**', creatureImg('Rashid')),
      block('Yasir can be found in', '<:gold:>', '**[Liberty Bay](#features)**', creatureImg('Yasir')),
      block('Dream Courts boss in ' + WORLD, '<a:dreamscar:>', '**[Izcandar the Banished](#features)**', creatureImg('Izcandar_the_Banished')),
      block('Drome cycle ends', '<:drome:>', '<t:190000:R>', creatureImg('Phant'))
    ].forEach(function (b, i) { if (i) items.push({ t: 'sep' }); items.push(b); });
    return items;
  }

  return {
    ch: 'notify',
    build: function () {
      var setup = 8 * 86400;
      var msgs = [
        { ago: setup, v2: [{ t: 'card', items: [
            { t: 'gallery', src: 'assets/img/demo/dashboard-banner.webp', w: 1200, h: 400 },
            { t: 'sec', md: '-# Claim and book respawns from your browser or phone.\n-# Report Bosses and get alerts when they have been found.',
              button: { style: 'link', emoji: 'violentbot', href: '/dashboard', name: 'Dashboard' } }
          ] }] },
        { ago: setup, join: true, edited: true, v2: [{ t: 'card', items: trackerRows() }] },
        { ago: setup, join: true, edited: true, v2: [{ t: 'card', items: [
            { t: 'text', md: '### <:ybe:> [' + WORLD + '](#features)\n-# Assign yourself to roles to be notified for their related events' },
            { t: 'sep' }
          ].concat(ROLES.map(function (r) {
            return { t: 'sec', md: '@' + WORLD + ' ' + r.role + '@\n-# ' + r.line,
                     button: { style: r.style, emoji: r.emoji, act: 'role:' + r.id, name: r.role } };
          })) }] },
        { ago: Math.max(60, SINCE_SAVE), fresh: true, edited: true, v2: [
            { t: 'card', items: serverSave() },
            { t: 'row', buttons: [{ style: 'primary', emoji: 'raid', act: 'alerts', name: 'Alerts' },
                                  { style: 'primary', glyph: '📈', act: 'boosted', name: 'Boosted kills' }] }
          ] }
      ];
      return st.reply ? msgs.concat(st.reply()) : msgs;
    },
    tick: null,
    act: function (a, said) {
      var parts = a.split(':'), wrong;
      function show(panel) { st.reply = function () { return panel; }; return 'bottom'; }
      function answer(post, v2) {
        st.reply = function () { return { ago: 0, eph: true, ref: { post: post }, v2: v2() }; };
        return 'reply';
      }
      function say(text) {
        st.reply = function () { return privately({ post: WORLD }, text); };
        return 'bottom';
      }
      var daily = smallCaps('Boosted boss') + ' · The Sandking';
      if (a === 'dismiss') { st.reply = null; return true; }
      if (parts[0] === 'cd-open') {
        st.said = st.undo = null;
        return answer("Galthen's Satchel", function () { return cooldown(item(parts[1])); });
      }
      if (parts[0] === 'cd-mark') return markForm(item(parts[1]));
      if (parts[0] === 'cd-set') { mark(item(parts[1]), said[0].trim(), +said[1]); return true; }
      if (parts[0] === 'cd-undo') {
        var held = stamps(item(parts[1]));
        if (st.undo.at) held[st.undo.name] = st.undo.at; else delete held[st.undo.name];
        st.undo = null;
        st.said = '<:yes:> Undone.';
        return true;
      }
      if (parts[0] === 'alerts') return answer(daily, alerts);
      if (parts[0] === 'today') return answer(daily, today);
      if (parts[0] === 'boosted') return answer(daily, boosted);
      if (a === 'masslog-at') return masslogForm('masslog-adjust');
      if (a === 'masslog-set' || a === 'masslog-adjust') {
        if ((wrong = bounded(said[0], 5, 100, 'threshold'))) return say('<:no:> ' + wrong);
        st.masslog = +said[0];
        st.lead = a === 'masslog-set' ? "You're on the mass log alert list." : 'Updated.';
        return show(masslogPanel());
      }
      if (a === 'masslog-mute') return muteForm();
      if (a === 'masslog-muted') {
        var mins = +said[0], length = MUTES.filter(function (m) { return m[0] === mins; })[0];
        st.muted = Date.now() + mins * 60000;
        return show([masslogPanel(), privately({ post: 'Click to see attachment' }, length
          ? '<:yes:> Muted for **' + length[1] + '**, until <t:' + mins * 60 + ':t>.' : "<:yes:> Unmuted — you'll hear from me again.")]);
      }
      if (a === 'masslog-drop') { st.was = st.masslog; st.masslog = st.muted = 0; return show(masslogPanel()); }
      if (a === 'masslog-again') { st.masslog = st.was; return show(masslogPanel()); }
      if (a === 'bounty-add') return bountyForm();
      if (a === 'bounty-set') {
        var who = said[0].trim().replace(/\s+/g, ' ');
        wrong = !who ? 'That character name is empty.' : !/^[A-Za-z'\- ]+$/.test(who) ? "That doesn't look like a character name." : bounded(said[1], 1, 1440, 'cooldown');
        if (wrong) return say('<:no:> ' + wrong);
        st.bounties = st.bounties.filter(function (b) { return b.name.toLowerCase() !== who.toLowerCase(); }).concat({ name: who, mins: +said[1] });
        return show(bountyPanel("<:yes:> I'll DM you when **" + who + '** logs in.'));
      }
      if (a === 'bounty-drop') return removeForm();
      if (a === 'bounty-cut') {
        var gone = said[0].map(function (n) { return '**' + n + '**'; }), last = gone.pop();
        st.bounties = st.bounties.filter(function (b) { return said[0].indexOf(b.name) < 0; });
        return show(bountyPanel('<:yes:> No longer watching ' + (gone.length ? gone.join(', ') + ' and ' : '') + last + '.'));
      }
      if (parts[0] !== 'role') return false;
      var r = ROLES.filter(function (x) { return x.id === parts[1]; })[0];
      if (!r) return false;
      if (r.id === 'masslog') return masslogForm('masslog-set');
      if (r.id === 'bounty') {
        return show(bountyPanel(st.bounties.length ? "<:bounty:> Here's who you're watching on **" + WORLD + '**.'
          : '<:bounty:> Press **Add** to start watching someone on **' + WORLD + '**.'));
      }
      MY_ROLES[r.role] = !MY_ROLES[r.role];
      return say(':gear: You have been ' + (MY_ROLES[r.role] ? 'added to' : 'removed from') + ' the @' + WORLD + ' ' + r.role + '@ role.');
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

  var VICTIM = ALLIES[0], EARLIER_VICTIM = ALLIES[1];
  /* Nobody the bot had listed yet, so outside ROSTER, whose enemies all are. */
  var KILLERS = [
    { name: 'Corvin Ashlock', voc: 'knight', level: 412 },
    { name: 'Hollow Edric', voc: 'sorcerer', level: 365 },
    { name: 'Rasmus Thornfield', voc: 'druid', level: 388 }
  ];
  var EARLIER_KILLER = { name: 'Dusk Marauder', voc: 'paladin', level: 274 };
  var OPERATOR = MEMBERS[1];

  /* Names.user */
  function user(name) { return '**`' + name + '`**'; }
  function detected(k, victim) {
    return { color: C.yellow, title: ':robot: enemy automatically detected:', plain: true, thumb: creatureImg('Dark_Mage_Statue'),
      desc: user('Violent Bot') + ' added the player\n' + vc(k.voc) + ' **' + k.level + '** — **[' + k.name + '](#features)**\n' +
            'to the hunted list for **' + WORLD + '**\n*(they killed the allied player **[' + victim.name + '](#features)**)*.' };
  }
  function command(thumb, desc) {
    return { color: C.brand, title: ':gear: a command was run:', plain: true, thumb: creatureImg(thumb), desc: user(OPERATOR) + ' ' + desc };
  }

  var HISTORY = [
    { ago: 30000, embed: command('Stone_Coffin', 'added 1 to the hunted list:\n**[' + GUILDS.enemy[0] + '](#features)**.') },
    { ago: 24000, embed: command('Royal_Fanfare', 'changed the minimum level for the **deaths channel**\nto `20` for the world **' + WORLD + '**.') },
    { ago: 17000, embed: detected(EARLIER_KILLER, EARLIER_VICTIM) }
  ];

  return {
    ch: 'log',
    build: function () {
      var msgs = HISTORY.map(function (h) { return { ago: h.ago, embeds: [h.embed] }; });
      if (st.step >= 1) KILLERS.forEach(function (k, i) { msgs.push({ ago: 20 - i * 4, embeds: [detected(k, VICTIM)] }); });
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
  var st = { filter: null, open: null, reply: null };
  var DASH = { style: 'link', emoji: 'violentbot', href: '#dashboard', name: 'Dashboard' };

  /* RespawnThreads.boardComponents: the pinned post, with a Claim button
     for any code and the bot's own drawing of the code table. */
  var BOARD = [
    { t: 'card', accent: C.purple, items: [
      { t: 'sec', md: '### [Respawn Claims](#dashboard)\n-# Type a code to claim a spawn right now',
        button: { style: 'success', label: 'Claim', emoji: 'daily' } },
      { t: 'gallery', src: 'assets/img/demo/respawn-codes.webp', w: 1471, h: 2105 }
    ] },
    { t: 'row', buttons: [{ emoji: 'calendar', name: 'Book' }, { emoji: 'gear', name: 'Config' }, DASH] }
  ];

  /* RespawnEmbeds.personLabel: the character they claimed with, then them. */
  function person(m) { return '**' + CHARS_OF[m] + '** (**@' + m + '@**)'; }

  function label(text) { return '-# **' + text.toUpperCase() + '**'; }
  function duration(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    return h && m ? h + 'h ' + m + 'm' : h ? h + 'h' : m + 'm';
  }
  function now() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function held(s) { return SpawnState.isHeld(s.code); }
  function touched(s) {
    var row = SpawnState.get(s.code);
    return held(s) ? now() - row.start : row.idle || 0;
  }
  function tagOf(s) { return held(s) ? '🔴 Claimed' : '🟢 Free'; }
  function linked(code) {
    return '<#' + code + ' — ' + SPAWNS.filter(function (s) { return s.code === code; })[0].name + '>';
  }
  function title(s) { return esc(s.code + ' — ' + s.name); }

  function claimCard(s) {
    var row = SpawnState.get(s.code), c = held(s) ? row : null, parts;
    if (c) {
      parts = [
        { t: 'sec', md: label('Claimed by') + '\n' + person(c.who), button: { style: 'primary', label: 'Next', emoji: 'next_track', act: 'next:' + s.code } },
        { t: 'sec', md: '-# 🕕 **' + clockTime(c.start) + ' – ' + clockTime(c.start + c.mins) + '** ⏳ ends <t:' + c.left + ':R>',
          button: { style: 'danger', label: 'Leave', act: 'leave:' + s.code } }
      ];
      if (c.queue) {
        var queued = [];
        for (var q = 0; q < c.queue; q++) queued.push('`' + (q + 1) + '.` ' + person(MEMBERS[(q * 7 + 3) % MEMBERS.length]) + ' — 2h');
        parts.push({ t: 'sep' }, { t: 'text', md: label('👥 Queue ' + c.queue + ' of 3') + '\n' + queued.join('\n') });
      }
    } else {
      parts = [{ t: 'sec', md: '### <:yes:> Free', button: { style: 'success', label: 'Claim', emoji: 'daily', act: 'claim:' + s.code } }];
    }
    var booked = row.state === 'booked' || row.state === 'confirmed' ? [[row.start, row.mins, row.who]]
      : (row.next || []).map(function (start) { return [start, 120, 'you']; });
    if (booked.length) {
      parts.push({ t: 'sep' }, { t: 'text', md: label('Booked') + '\n' + booked.map(function (b) {
        var ahead = (b[0] - now()) * 60;
        return '▹ <t:' + ahead + ':s> **(<t:' + ahead + ':R>)** **·** ' + duration(b[1]) + ' **·** ' + person(b[2]);
      }).join('\n') });
    }
    parts.push({ t: 'gallery', src: creatureImg(s.creature), sprite: true },
               { t: 'gallery', src: 'assets/img/demo/spawns/' + s.code + '.webp', w: 1132, h: 340 });
    return [
      { t: 'card', accent: c ? C.red : C.free, items: parts },
      { t: 'row', buttons: [
        { style: 'primary', label: 'Bookings', emoji: 'calendar' },
        { label: 'Info', emoji: 'analytics' },
        { label: 'High Scores', glyph: '🏆' },
        { label: 'Config', emoji: 'gear' },
        DASH
      ] }
    ];
  }

  function panel() {
    if (st.open === 'board') return panelHTML(emo('📅 Respawn Claims'), [], [{ ago: 40 * 86400, edited: true, v2: BOARD }]);
    var s = SPAWNS.filter(function (x) { return x.code === st.open; })[0];
    if (!s) return '';
    var msgs = [{ ago: 40 * 86400, edited: true, v2: claimCard(s) }];
    if (st.reply) msgs.push({ ago: 0, eph: true, ref: { post: s.code + ' — ' + s.name }, v2: [{ t: 'card', items: [{ t: 'text', md: st.reply }] }] });
    return panelHTML(title(s), [tagOf(s)], msgs);
  }

  /* A post as the list shows it. Discord has no preview for a V2 card. */
  function row(key, top, title, mins, pic, cover) {
    return '<button type="button" class="fr-post' + (mins < 60 ? ' new' : '') + '" data-post="' + key + '" aria-expanded="' + (st.open === key) + '"><span class="l">' +
           top + '<span class="pt">' + title + '</span><span class="pv"><b>Violent Bot:</b> Click to see message</span>' +
           '<span class="fr-foot">' + di('bubble') + '0<i>•</i>' + shortAgo(mins) + '</span></span>' +
           '<img class="pic' + (cover ? ' cover' : '') + '" src="' + pic + '" alt="" data-fb=""></button>';
  }

  return {
    ch: 'spawns',
    forum: true,
    build: function () {
      /* Discord keeps a forum by its latest activity, pinned post first. */
      var shown = SPAWNS.filter(function (s) { return !st.filter || held(s) === (st.filter === 'claimed'); })
        .sort(function (x, y) { return touched(x) - touched(y); });
      function posts(list) {
        return list.map(function (s) { return row(s.code, pillsHTML([tagOf(s)]), title(s), touched(s), creatureImg(s.creature)); }).join('');
      }
      var older = shown.filter(function (s) { return touched(s) >= 1440; });
      var list = (st.filter ? '' : row('board', PIN, emo('📅 Respawn Claims'), 40 * 1440, 'assets/img/demo/respawn-codes.webp', true)) +
        posts(shown.filter(function (s) { return touched(s) < 1440; })) +
        (older.length ? '<div class="fr-older">Older Posts</div>' + posts(older) : '');
      return forumHTML({ id: 'spawns', filter: st.filter, tags: [['free', '🟢 Free'], ['claimed', '🔴 Claimed']],
                         list: '<div class="fr-list">' + list + '</div>', panel: panel() });
    },
    tick: null,
    act: function (a) {
      var parts = a.split(':'), code = parts[1];
      if (a === 'dismiss') { st.reply = null; return true; }
      if (a === 'close-post') { st.open = null; return true; }
      st.reply = null;
      if (parts[0] === 'claim') {
        st.reply = '<:yes:> ' + linked(code) + ' is yours until <t:' + 180 * 60 + ':R>.';
        SpawnState.claim(code);
        return 'reply';
      }
      if (parts[0] === 'next') {
        var row = SpawnState.get(code);
        if (row.mine) { st.reply = "<:no:> You're already on " + linked(code) + '.'; return 'reply'; }
        var next = row.next = row.next || [], start = row.start + row.mins + next.length * 120, from = (start - now()) * 60;
        next.push(start);
        st.reply = '<:yes:> ' + linked(code) + ' is taken, so the next **2h** on it is booked for you from <t:' + from + ':t> (<t:' + from + ":R>). I'll DM you before it starts.";
        return 'reply';
      }
      if (parts[0] === 'leave') {
        if (!SpawnState.get(code).mine) { st.reply = "<:no:> You aren't holding or queued for that respawn."; return 'reply'; }
        SpawnState.release(code);
        return true;
      }
      return false;
    },
    isOpen: function () { return !!st.open; },
    setFilter: function (f) { st.filter = st.filter === f ? null : f; },
    open: function (key) { st.open = key; st.reply = null; },
    show: function () { return SPAWNS.filter(held).sort(function (x, y) { return touched(x) - touched(y); })[0].code; }
  };
})();

/* ---------------------------------------------------------------------
   #raids — presentation/ObserverEmbeds (areaCard, subareaCard,
   startedCard). One message per raid, edited as it unfolds: the area, then
   the place, then the start with its creatures and broadcasts. Opening the
   channel plays that on the newest one.
   ------------------------------------------------------------------ */
Demos.raids = (function () {
  var st = { stage: 0 }, run = 0;

  function label(t) { return '-# **' + t.toUpperCase() + '**'; }
  function bullet(name, when) { return '• [' + name + '](#features)' + (when ? ' ' + when : ''); }
  function hhmm(ago) { return '<t:-' + ago + ':t>'; }

  /* raidtypes.json 229, once it had run its course. */
  function finished() {
    var ago = 41 * 60;
    return { ago: ago, edited: true, v2: [{ t: 'card', accent: C.yellow, items: [
      { t: 'sec', thumb: creatureImg('Giant_Spider'),
        md: label('Raid started') + '\n### <:raid:> [Giant Spiders on Plains of Havoc](#features)\n' +
            '-# **🗺️ Plains of Havoc**\n-# **Raid started:** <t:-' + ago + ':R>' },
      { t: 'sep' },
      { t: 'text', md: label('Creatures') + '\n' + bullet('Giant Spider') },
      { t: 'sep' },
      { t: 'text', md: label('Broadcasts') + '\n' +
          hhmm(ago) + ' **The mating season of the giant spiders is at hand. Leave the plains of havoc as fast as you can.**\n' +
          hhmm(ago - 540) + ' **Giant spiders have gathered on the plains of havoc for their mating season. Beware!**' }
    ] }] };
  }

  /* raidtypes.json 55 */
  function live() {
    var items;
    if (st.stage === 0) {
      items = [{ t: 'text', md: label('Imminent raid') + '\n### <:raid:> Vandura\n-# **Subarea reveals:** <t:2580:R>' }];
    } else if (st.stage === 1) {
      items = [{ t: 'text', md: label('Subarea revealed') + '\n### <:raid:> Kharos\n-# **Raid starts:** <t:840:R>' }];
    } else {
      items = [
        { t: 'sec', thumb: creatureImg('Ferumbras'),
          md: label('Raid started') + '\n### <:raid:> [Ferumbras in the Citadel](#features)\n' +
              '-# **🗺️ Kharos**\n-# **Raid started:** <t:-8:R>' },
        { t: 'sep' },
        { t: 'text', md: label('Creatures') + '\n' + bullet('Ferumbras', '<t:1192:R>') },
        { t: 'sep' },
        { t: 'text', md: label('Broadcasts') + '\n' + hhmm(8) +
            " **The seals on Ferumbras' old citadel are glowing. Prepare for HIS return, mortals.**" }
      ];
    }
    return { ago: 20, fresh: true, edited: st.stage > 0, v2: [{ t: 'card', accent: C.yellow, items: items }] };
  }

  return {
    ch: 'raids',
    build: function () {
      return [
        { ago: 6 * 86400, embeds: [{ color: C.brand, desc:
            '💬 This channel shows raids as they are announced and start on this world.\n\n' +
            'Raids are pooled from every member who has linked their Tibia Observer with the **`/observer`** command.' }] },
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
   BossTilePicture, interactions/BossForumButtons. A forum per world, in
   Discord's gallery view: a post per boss under its Bosses Due tile, and
   Bosses Due itself pinned. The bot draws the tile as a picture; here it is
   drawn in CSS from the same parts.
   ------------------------------------------------------------------ */
Demos.bosses = (function () {
  /* reply: what the last button pressed on the open post answered with */
  var st = { filter: null, open: null, reply: null, looks: {}, found: {}, ended: {}, alerts: { Zushuka: 1, Ocyakao: 1, Furyosa: 1 } };
  var PIC = 'assets/img/demo/bossforum/';
  var STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.75l-6.17 3.24 1.18-6.87-5-4.87 6.9-1 3.09-6.25 3.09 6.25 6.9 1-5 4.87 1.18 6.87z"/></svg>';

  /* Rows from bosses.json, with made-up odds. `looks` is [minutes ago, who];
     `route` and `rides` are what the bot writes under its route picture.
     Ferumbras is in his window: #raids shows his raid arriving. */
  var LIST = [
    { n: 'Arachir the Ancient One', cat: 'Vampire Lords', city: 'Darashia', win: [6, 8], band: 'high', odds: 74, killed: 7,
      looks: [[20, 'brasslatch'], [65, 'fernwick'], [120, 'copperseam']],
      route: 'Start at the Darashia boat · 453 squares · 9 floor changes' },
    { n: 'Grandfather Tridian', cat: 'Other', city: 'Liberty Bay', win: [6, 8], band: 'high', odds: 61, killed: 7,
      found: { at: 35, by: 'tallowdrip' },
      route: 'Start at the Liberty Bay boat · 376 squares · 4 floor changes · 1 teleport', rides: { 4: 'the teleport at 32407, 32794' } },
    { n: 'Zushuka', cat: 'Profitable', city: 'Svargrond', win: [19, 28], band: 'high', odds: 58, killed: 31,
      route: 'Start at the Svargrond boat · 405 squares · 2 floor changes · 1 boat ride', rides: { 2: "Svargrond's other boat" } },
    { n: 'Ocyakao', cat: 'Profitable', city: 'Svargrond', win: [16, 25], band: 'high', odds: 52, killed: 21, looks: [[48, 'paperwolf']],
      route: 'Start at the Svargrond boat · 91 squares · 0 floor changes · 1 boat ride', rides: { 2: 'the passage to Nibelor' } },
    { n: 'Furyosa', cat: 'Profitable', city: 'Fury Gate', win: [14, 28], band: 'mwc', chance: 'high', odds: 38, killed: 16, mwc: 'Fury Gate near Carlin',
      route: 'Start at the Carlin boat · 203 squares · 0 floor changes · 1 teleport', rides: { 2: 'the Fury Gate near Carlin' } },
    { n: 'Ferumbras', cat: 'World Bosses', city: 'Liberty Bay', win: [162, 174], band: 'low', odds: 22, killed: 168,
      route: 'Start at the Goroma boat · 376 squares · 8 floor changes · 3 teleports',
      rides: { 5: "Goroma's teleporter", 6: "Goroma's second teleporter", 7: "Goroma's third teleporter" } },
    { n: 'The Old Whopper', cat: 'Stealth Ring', city: 'Edron', win: [5, 9], band: 'low', odds: 20, killed: 6,
      route: 'Start at the Edron boat · 503 squares · 6 floor changes · 1 boat ride', rides: { 2: 'the boat to Grimvale' } },
    { n: 'The Pale Count', cat: 'Profitable', city: 'Darashia', win: [17, 29], band: 'low', odds: 12, killed: 18,
      route: 'Start at the Darashia boat · 450 squares · 11 floor changes' },
    { n: 'Dracola', cat: 'POI', city: 'Pits of Inferno', win: [14, 20], band: 'low', odds: 7, killed: 15,
      route: 'Start at the Thais boat · 425 squares · 3 floor changes · 3 teleports',
      rides: { 2: 'the teleporter north of Thais', 6: 'the teleport behind the door', 7: 'the Throne of Decay teleport' } },
    { n: 'Omrafir', cat: 'Profitable', city: 'Roshamuul', win: [14, 27], band: 'none', odds: 0, killed: 8, dueIn: 6,
      route: 'Start at the Roshamuul boat · 645 squares · 9 floor changes' }
  ];
  LIST.forEach(function (b) { b.f = b.n.replace(/ /g, '_'); });

  var EDGE = { found: '#f0c75e', high: '#3ecf8e', low: '#e0563e', mwc: '#5b8cff', none: '#7c8698' };
  var TAGS = { found: '⭐ Found today', high: '🟢 High chance', low: '🔴 Low chance', mwc: '🌐 Mini world change' };
  var INFO_H = { Arachir_the_Ancient_One: 388, Dracola: 480, Ferumbras: 1032, Furyosa: 572, Grandfather_Tridian: 480, Ocyakao: 480, Omrafir: 664, The_Old_Whopper: 388, The_Pale_Count: 664, Zushuka: 664 };
  var CATS = LIST.map(function (b) { return b.cat; }).filter(function (c, i, all) { return all.indexOf(c) === i; });
  var DASH = { style: 'link', emoji: 'violentbot', href: '#dashboard', name: 'Dashboard' };

  /* The bot moves every due boss up the forum at server save. */
  var saveAgo = SINCE_SAVE / 60;

  function foundOf(b) { return st.found[b.n] || b.found || null; }
  function bandOf(b) { return foundOf(b) ? 'found' : b.band; }
  function looksOf(b) { return (st.looks[b.n] || []).concat(b.looks || []); }
  /* A find moves its post up at once; the rest moved at server save, least
     likely first, so the likeliest is the most recent. */
  function activity(b) {
    var f = foundOf(b);
    if (f) return Math.min(f.at, saveAgo);
    return b.band === 'none' ? saveAgo + 2 * 1440 : saveAgo;
  }
  function ordered() {
    return LIST.slice().sort(function (x, y) { return (foundOf(y) ? 1 : 0) - (foundOf(x) ? 1 : 0) || y.odds - x.odds; });
  }

  function status(b) {
    if (foundOf(b)) return '<span class="st found">' + STAR + 'found</span>';
    if (looksOf(b).length) return '<span class="st">🔍 checked</span>';
    if (b.mwc) return '<span class="st">' + esc(b.mwc) + '</span>';
    if (b.dueIn) {
      return '<span class="st">due ' + new Date(Date.now() + b.dueIn * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</span>';
    }
    return '';
  }
  /* BossTilePicture: chance, the boss, what is known, and the band's edge. */
  function tile(b) {
    var band = bandOf(b);
    return '<div class="bt-pic' + (band === 'none' ? ' quiet' : band === 'found' ? ' found' : '') + '" style="--edge:' + EDGE[band] + '">' +
           '<span class="pchip ' + band + '">' + (band === 'found' ? STAR : b.odds + '%') + '</span>' +
           '<div class="tspr"><img src="' + creatureImg(b.f) + '" alt="" data-fb=""></div>' + status(b) + '<i class="edge"></i></div>';
  }
  /* BossTilePicture.dashboardCard: Bosses Due's own tile. */
  var DASH_TILE = '<div class="bt-pic dash" style="--edge:#b072ff"><img class="face" src="assets/img/avatar.png" alt="">' +
                  '<span class="k">violentbot.xyz</span><span class="t">Bosses Due</span>' +
                  '<span class="s">Every boss, where to look<br>and what it drops</span><i class="edge"></i></div>';

  function tagsOf(b) {
    var band = bandOf(b);
    return (band === 'found' ? [TAGS.found] : band === 'mwc' ? [TAGS.mwc, TAGS[b.chance]] : TAGS[band] ? [TAGS[band]] : []).concat(b.cat);
  }

  function gallery() {
    var shown = ordered().filter(function (b) { return !st.filter || tagsOf(b).indexOf(TAGS[st.filter] || st.filter) >= 0; });
    function card(key, pic, title, tags, said) {
      return '<button type="button" class="bt" data-post="' + key + '" aria-expanded="' + (st.open === key) + '">' +
             '<span class="by"><b>Violent Bot</b>Posted 30d ago</span><span class="ttl">' + title + '</span>' +
             '<span class="media">' + pic + (tags ? pillsHTML(tags) : '') + '</span>' +
             '<span class="fr-foot">' + di('bubble') + said + '</span></button>';
    }
    return '<div class="bt-grid">' +
      (st.filter ? '' : card('pinned', DASH_TILE, emo('🐲 Boss Check System') + PIN, null, 0)) +
      shown.map(function (b) { return card(String(LIST.indexOf(b)), tile(b), esc(b.n), tagsOf(b), 1); }).join('') + '</div>';
  }

  /* BossForumCards.post, then .info: the tile's card, and under it where
     the boss stands, what it is and drops, and who has looked. */
  function post(b) {
    var i = LIST.indexOf(b), f = foundOf(b), gone = st.ended[b.n], band = bandOf(b);
    var lead = f
      ? '⭐ **Found** <t:-' + (f.at * 60 || 5) + ':R> by @' + f.by + '@' +
        (gone ? '\n' + (gone === 'killed' ? '💀 **Killed**' : '💨 **Despawned**') + ' <t:-5:R> by @you@' : '')
      : '**' + b.odds + '%** today · killed <t:-' + b.killed * 86400 + ':R>' + (b.dueIn ? ' · due <t:' + b.dueIn * 86400 + ':R>' : '');
    var head = { t: 'card', accent: EDGE[band], items: [
      { t: 'sec', side: '<div class="tn">' + tile(b) + '</div>',
        md: '### <:boss:> ' + b.n + '\n' + lead + '\n-# every ' + b.win[0] + '–' + b.win[1] + ' days' + (b.mwc ? '\n-# 🌐 ' + b.mwc : '') }
    ] };
    var items = [
      { t: 'sec', md: '### 📍 ' + b.city, button: DASH },
      { t: 'gallery', src: PIC + 'spot-' + b.f + '.webp', w: 1028, h: 580 },
      { t: 'sep' },
      { t: 'gallery', src: PIC + 'info-' + b.f + '.webp', w: 1028, h: INFO_H[b.f] }
    ];
    if (!f) {
      var looks = looksOf(b), more = looks.length - 5;
      items.push({ t: 'sep' }, { t: 'text', md: '**Checked since server save**\n' + (looks.length
        ? looks.slice(0, 5).map(function (l) { return '🔍 <t:-' + (l[0] * 60 || 5) + ':R> · @' + l[1] + '@'; }).join('\n') +
          (more > 0 ? '\n-# and ' + more + ' earlier' : '')
        : '-# No checks since server save') });
    }
    var buttons = (f
      ? [{ glyph: '💨', label: 'Despawned', act: 'end:' + i + ':despawned', disabled: !!gone },
         { style: 'success', glyph: '💀', label: 'Boss killed', act: 'end:' + i + ':killed', disabled: !!gone }]
      : [{ glyph: '🔍', label: 'Not there', act: 'look:' + i },
         { style: 'success', glyph: '📢', label: 'Boss found', act: 'found:' + i }]).concat([
      { glyph: '🗺️', act: 'route:' + i, name: 'Route' },
      { glyph: '⭐', act: 'alert:' + i, name: 'Alert' },
      { emoji: 'gear', act: 'mod:' + i, name: 'Moderators' }
    ]);
    var msgs = [
      { ago: 30 * 86400, edited: true, v2: [head] },
      { ago: activity(b) * 60, edited: true, v2: [{ t: 'card', accent: EDGE[band], items: items }, { t: 'row', buttons: buttons }] }
    ];
    if (st.reply) {
      var reply = st.reply(b, i);
      msgs.push({ ago: 0, eph: true, ref: { post: '📍 ' + b.city }, text: reply.text, buttons: reply.buttons, v2: reply.v2 });
    }
    return panelHTML(esc(b.n), tagsOf(b), msgs);
  }

  var BACK_BTN = { label: '⤶ Back', act: 'dismiss' };
  function thanks(what) {
    return function (b) { return { text: '<:yes:> Thanks — **' + b.n + '** marked ' + what + ' at <t:0:t>. The card is updated.' }; };
  }
  /* BossForumButtons.routeReply */
  function route(b) {
    return { v2: [
      { t: 'sec', md: '🗺️ **Route to ' + b.n + '**', button: { style: 'link', glyph: '🧭', href: '#features', name: 'Open on tibiamaps.io' } },
      { t: 'gallery', src: PIC + 'route-' + b.f + '.webp', w: 1028, h: 580 },
      { t: 'text', md: '-# ' + b.route + Object.keys(b.rides || {}).map(function (n) { return '\n-# **' + n + '** Take ' + b.rides[n]; }).join('') }
    ] };
  }
  function alert(b, i) {
    var on = st.alerts[b.n];
    return {
      text: on ? "Alert on: you'll get a DM when <:nemesis:> **" + b.n + '** is reported as found.' : 'Alert off for <:nemesis:> **' + b.n + '**.',
      buttons: [on ? { glyph: '⭐', act: 'flip:' + i, name: 'Alert off' } : { label: '☆', act: 'flip:' + i }, { style: 'danger', label: 'Alert All Bosses', act: 'every:' + i }]
    };
  }

  /* BossForumCards.pinned: the world, then every boss found or due, each a
     link to its post. */
  function pinned() {
    function row(b) { return '<:boss:> **[' + b.n + '](#boss-' + LIST.indexOf(b) + ')**'; }
    var found = LIST.filter(foundOf), due = ordered().filter(function (b) { return !foundOf(b) && b.band !== 'none'; });
    function group(chance, title) {
      return title + '\n' + due.filter(function (b) { return (b.chance || b.band) === chance; }).map(function (b) {
        return row(b) + ' · **' + b.odds + '%**' + (b.mwc ? ' · 🌐 ' + b.mwc : '');
      }).join('\n');
    }
    return panelHTML(emo('🐲 Boss Check System'), [], [{ ago: 30 * 86400, edited: true, v2: [
      { t: 'card', accent: C.purple, items: [
        { t: 'sec', side: '<div class="tn">' + DASH_TILE + '</div>',
          md: '### Bosses Due\n<:ybe:> **' + WORLD + '**\n' + (found.length
            ? '**⭐ Found today:**\n' + found.map(function (b) {
                var gone = st.ended[b.n];
                return row(b) + ' <t:-' + (foundOf(b).at * 60 || 5) + ':R>' + (gone ? gone === 'killed' ? ' · 💀 killed' : ' · 💨 despawned' : '');
              }).join('\n')
            : '-# Nothing found yet today.') },
        { t: 'sep' }, { t: 'text', md: group('high', '🟢 **High chance**') },
        { t: 'sep' }, { t: 'text', md: group('low', '🔴 **Low chance**') +
          '\n-# Chances are for today.\n-# Posts in boss threads will ruin ordering until next refresh at server save.' }
      ] },
      { t: 'row', buttons: [DASH] }
    ] }]);
  }

  return {
    ch: 'bosses',
    forum: true,
    build: function () {
      return forumHTML({
        id: 'bosses', filter: st.filter, list: gallery(),
        tags: Object.keys(TAGS).map(function (k) { return [k, TAGS[k]]; }).concat(CATS.map(function (c) { return [c, c]; })),
        panel: st.open === 'pinned' ? pinned() : LIST[st.open] ? post(LIST[st.open]) : ''
      });
    },
    tick: null,
    act: function (a) {
      var parts = a.split(':'), b = LIST[parts[1]];
      if (a === 'close-post') { st.open = null; return true; }
      if (a === 'dismiss') { st.reply = null; return true; }
      if (!b) return false;
      if (parts[0] === 'look') { (st.looks[b.n] = st.looks[b.n] || []).unshift([0, 'you']); st.reply = thanks('not there'); }
      if (parts[0] === 'found') {
        st.reply = function (boss, i) {
          return { text: 'Report **' + boss.n + '** as **up**?\n-# This DMs the **6** members here who asked about it.',
                   buttons: [{ style: 'success', label: 'Boss found — tell them', act: 'up:' + i }, BACK_BTN] };
        };
      }
      if (parts[0] === 'up') { st.found[b.n] = { at: 0, by: 'you' }; st.reply = thanks('up'); }
      if (parts[0] === 'end') {
        st.reply = function (boss, i) {
          return { text: 'Mark **' + boss.n + '** as **' + parts[2] + '**?\n-# Only a moderator can undo it.',
                   buttons: [{ style: 'primary', glyph: parts[2] === 'killed' ? '💀' : '💨', label: parts[2] === 'killed' ? 'Killed' : 'Despawned',
                               act: 'ended:' + i + ':' + parts[2] }, BACK_BTN] };
        };
      }
      if (parts[0] === 'ended') {
        st.ended[b.n] = parts[2];
        st.reply = function (boss) { return { text: '<:yes:> **' + boss.n + '** marked ' + parts[2] + '. The post is updated.' }; };
      }
      if (parts[0] === 'route') st.reply = route;
      if (parts[0] === 'alert') st.reply = alert;
      if (parts[0] === 'flip') { st.alerts[b.n] = !st.alerts[b.n]; st.reply = alert; }
      if (parts[0] === 'every') { LIST.forEach(function (x) { st.alerts[x.n] = 1; }); st.reply = alert; }
      if (parts[0] === 'mod') st.reply = function () { return { text: '<:no:> Only moderators can undo a check or clear a report.' }; };
      return 'reply';
    },
    isOpen: function () { return st.open !== null; },
    setFilter: function (f) { st.filter = st.filter === f ? null : f; },
    open: function (key) { st.open = String(key); st.reply = null; },
    show: function () { return '0'; }
  };
})();

/* =====================================================================
   9. SHELL
   ===================================================================== */
var Shell = (function () {
  var el = {}, active = 'deaths', timer = null, atBottom = true;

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

  var CARET = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function iconFor(id) { return CH[id].forum ? FORUM : HASH; }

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
      if (typeof x !== 'string') return '<div class="dc-cat"><span>' + emo(x.cat()) + '</span>' + CARET + '</div>';
      var u = unread[x];
      return '<button type="button" class="dc-chan' + (u ? ' unread' : '') + '" data-id="' + x + '" aria-current="' + (x === active) + '">' +
               iconFor(x) + '<span class="nm">' + emo(chanName(x)) + '</span>' +
               (u && u.pings ? '<span class="ping" aria-label="' + u.pings + ' mentions">' + u.pings + '</span>' : '') +
             '</button>';
    }).join('');
  }

  function demoFor(id) {
    if (id === 'allies' || id === 'enemies' || id === 'neutrals') return Demos.online;
    return Demos[id];
  }

  /* ------------------------------------------------------------- tour
     Left alone, the client steps through its own channels, so a visitor
     who never clicks still sees more than #deaths, and opens a post in
     each forum it lands on. It runs only while the client is on screen,
     and the first click or key inside the client stops it for the rest of
     the visit: a channel changing under a reader would be the page taking
     the wheel back. */
  var TOUR = [
    { id: 'deaths', ms: 7000 },
    { id: 'online', ms: 7000 },
    { id: 'bosses', ms: 9000 },
    { id: 'raids',  ms: 9000 },
    { id: 'spawns', ms: 9000 },
    { id: 'stats',  ms: 8000 }
  ];
  var tour = { i: 0, elapsed: 0, stopped: false, seen: false };

  function tourTick() {
    if (tour.stopped || !tour.seen || document.hidden) return;
    tour.elapsed += 250;
    var d = demoFor(active);
    if (tour.elapsed === 2500 && d.show && !d.isOpen()) { openPost(d.show()); return; }
    if (tour.elapsed < TOUR[tour.i].ms) return;
    if (d.isOpen && d.isOpen()) d.act('close-post');
    tour.i = (tour.i + 1) % TOUR.length;
    tour.elapsed = 0;
    select(TOUR[tour.i].id);
  }

  /* The member list beside a text channel on a wide screen: the same
     members who hold the spawns and check the bosses. */
  function members() {
    var HUES = ['#3ba55d', '#e0a93e', '#d23369', '#22a6b3', '#8b5cf6', '#e06c3e', '#5b8cff'];
    function row(name, k, cls) {
      return '<div class="dc-mem' + (cls ? ' ' + cls : '') + '"><span class="a" style="--c:' + HUES[k % HUES.length] + '">' + CLYDE +
             '</span><span class="n">' + esc(name) + '</span></div>';
    }
    var on = ['you'].concat(MEMBERS.slice(0, 7)).sort(), off = MEMBERS.slice(7).sort();
    el.members.innerHTML =
      '<h5>Violent Bot — 1</h5>' +
      '<div class="dc-mem bot"><span class="a"><img src="' + AVATAR + '" alt=""></span><span class="n">Violent Bot</span>' + APP + '</div>' +
      '<h5>Online — ' + on.length + '</h5>' +
      on.map(function (n, k) { return n === 'you' ? row(n, 6) : row(n, k); }).join('') +
      '<h5>Offline — ' + off.length + '</h5>' +
      off.map(function (n, k) { return row(n, k + 3, 'off'); }).join('');
  }

  /* What scrolls: the channel, or in a forum its list and the open post. */
  function keeps() {
    var out = { feed: el.feed.scrollTop };
    [].forEach.call(el.feed.querySelectorAll('[data-keep]'), function (n) { out[n.dataset.keep] = n.scrollTop; });
    return out;
  }
  function restore(k) {
    el.feed.scrollTop = k.feed;
    [].forEach.call(el.feed.querySelectorAll('[data-keep]'), function (n) { n.scrollTop = k[n.dataset.keep] || 0; });
  }
  function scroller() { return el.feed.querySelector('[data-keep="post"]') || el.feed; }

  function render(flash) {
    var d = demoFor(active);
    el.main.setAttribute('data-kind', d.forum ? 'forum' : 'text');
    if (d.forum) {
      if (d.isOpen()) el.main.setAttribute('data-post', 'open'); else el.main.removeAttribute('data-post');
      el.feed.innerHTML = d.build();
      fitTags();
    } else {
      el.main.removeAttribute('data-post');
      el.name.innerHTML = emo(chanName(active));
      el.topic.textContent = CH[active].topic;
      el.hash.innerHTML = iconFor(active);
      el.compose.className = 'dc-compose' + (CH[active].open ? ' open' : '');
      el.compose.querySelector('span').innerHTML = CH[active].open
        ? 'Message #' + emo(chanName(active)) : 'You do not have permission to send messages in this channel.';
      if (active === 'allies' || active === 'enemies' || active === 'neutrals') Demos.online.setView(active);
      var msgs = d.build();
      el.feed.innerHTML = msgs && msgs.length ? messagesHTML(msgs, flash) : d.empty();
    }
    fallbacks();
  }

  /* Discord shows the tags that fit on one line, then All. */
  function fitTags() {
    var bar = el.feed.querySelector('.fr-bar');
    if (!bar) return;
    var tags = [].slice.call(bar.querySelectorAll('.fr-tag'));
    tags.forEach(function (t) { t.hidden = false; });
    while (tags.length && bar.scrollWidth > bar.clientWidth) tags.pop().hidden = true;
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

  /* A handler answers true for a change in place, 'bottom' for a message
     at the foot of the channel, 'reply' for one to read from its top. */
  function redraw(how) {
    var k = keeps();
    render(false);
    restore(k);
    if (how === 'bottom') bottom();
    if (how === 'reply') {
      var host = scroller(), reply = host.querySelector('.msg.eph');
      atBottom = false;
      if (reply) {
        var by = reply.getBoundingClientRect().top - host.getBoundingClientRect().top;
        host.scrollTop += by / (host.getBoundingClientRect().height / host.offsetHeight || 1) - 24;
      }
    }
  }
  function openPost(key) {
    demoFor(active).open(key);
    var k = keeps();
    k.post = 0;
    render(false);
    restore(k);
  }

  function autoplay() {
    if (timer) { clearInterval(timer); timer = null; }
    var d = demoFor(active);
    if (d.tick && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(function () {
        /* Nothing arrives under an open menu or form. */
        if (el.over.innerHTML) return;
        d.tick();
        var follow = atBottom, keep = el.feed.scrollTop;
        render(!d.fromTop);
        if (follow) bottom(); else el.feed.scrollTop = keep;
        sidebar();
      }, active === 'online' || active === 'allies' ? 4000 : 6000);
    }
  }

  function select(id) {
    if (!CH[id]) return;
    active = id;
    delete unread[id];
    close();
    el.client.removeAttribute('data-screen');
    sidebar();
    render(false);
    /* Restart the fade, so every switch reads as the client changing
       channel rather than as the page swapping a block of HTML. */
    el.feed.classList.remove('swap');
    void el.feed.offsetWidth;
    el.feed.classList.add('swap');
    if (demoFor(id).fromTop || demoFor(id).forum) { el.feed.scrollTop = 0; atBottom = false; }
    else bottom();
    autoplay();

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

  /* --------------------------------------------- the menu and the form */
  function close() { el.over.innerHTML = ''; [].forEach.call(el.feed.querySelectorAll('.msg.menu'), function (m) { m.classList.remove('menu'); }); }

  function menu(msg, x, y) {
    close();
    msg.classList.add('menu');
    var box = el.client.getBoundingClientRect(), scale = box.width / el.client.offsetWidth || 1;
    function item(label, icon) { return '<span>' + label + ic(icon) + '</span>'; }
    var apps = demoFor(active).apps(msg.dataset.menu);
    el.over.innerHTML = '<div class="dc-veil" data-close></div><div class="dc-ctx">' +
      item('Add Reaction', 'chevron-right') + '<hr>' + item('Reply', 'arrow-back-up') + item('Forward', 'arrow-forward-up') + item('Create Thread', 'message') +
      '<button type="button" data-apps aria-expanded="false">Apps' + ic('chevron-right') + '</button><hr>' +
      item('Mark Unread', 'mail') + item('Copy Text', 'copy') + item('Copy Message Link', 'link') + '</div>' +
      '<div class="dc-ctx" data-sub hidden>' + apps.map(function (a) {
        return '<button type="button" data-act="' + a.act + '">' + a.label + '<img src="' + AVATAR + '" alt=""></button>';
      }).join('') + '</div>';
    var main = el.over.querySelector('.dc-ctx');
    var left = Math.min((x - box.left) / scale, el.client.offsetWidth - main.offsetWidth - 228);
    var top = Math.min((y - box.top) / scale, el.client.offsetHeight - main.offsetHeight - 12);
    main.style.left = Math.max(8, left) + 'px';
    main.style.top = Math.max(40, top) + 'px';
    main.querySelector('button').focus({ preventScroll: true });
  }
  function submenu() {
    var main = el.over.querySelector('.dc-ctx'), sub = el.over.querySelector('[data-sub]'), row = main.querySelector('[data-apps]');
    row.setAttribute('aria-expanded', 'true');
    sub.hidden = false;
    sub.style.left = main.offsetLeft + main.offsetWidth + 4 + 'px';
    sub.style.top = main.offsetTop + row.offsetTop - 9 + 'px';
  }

  /* x: label, help, optional, and max for text, options as [value, label, description], many to pick several */
  function field(x) {
    var need = ' data-field' + (x.optional ? '' : ' data-need');
    var head = esc(x.label) + (x.optional ? '' : '<b>*</b>') + '<small>' + esc(x.help || '') + '</small>';
    if (x.many) {
      return '<div class="f" role="group" aria-label="' + esc(x.label) + '">' + head + '<div class="opts"' + need + '>' + x.options.map(function (o) {
        return '<label><span>' + esc(o[1]) + '<i>' + esc(o[2]) + '</i></span><input type="checkbox" value="' + esc(o[0]) + '"></label>';
      }).join('') + '</div></div>';
    }
    return '<label class="f">' + head + (x.options
      ? '<span class="pick"><select' + need + '>' + (x.placeholder ? '<option value="" disabled selected>' + x.placeholder + '</option>' : '') +
        x.options.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select>' + ic('chevron-down') + '</span>'
      : '<input type="text"' + need + ' maxlength="' + x.max + '" value="' + (x.value || '') + '" placeholder="' + (x.placeholder || '') + '">') + '</label>';
  }
  function form(f) {
    close();
    el.over.innerHTML = '<div class="dc-modal"><div class="dc-form" role="dialog" aria-label="' + esc(f.title) + '">' +
      '<header><img src="' + AVATAR + '" alt="">' + esc(f.title) + '<button type="button" data-close aria-label="Close">' + ic('x') + '</button></header>' +
      '<div class="b">' + (f.fields ? f.fields.map(field).join('')
        : '<label class="f">Screenshot<small>A picture from your computer.</small><span class="drop">' + ic('upload') + 'Drop a file here or browse</span></label>' +
          "<label class=\"f\">Or a clip's link<small>On Medal, Twitch, Kick or YouTube.</small><input type=\"text\" placeholder=\"https://…\"></label>" +
          '<div class="sub">🎬 A Discord clip: share it to my DMs in the next 5 minutes.</div>') + '</div>' +
      '<footer><button type="button" class="dc-btn secondary" data-close>Cancel</button>' +
      '<button type="button" class="dc-btn primary" data-act="' + f.act + '">Submit</button></footer></div></div>';
    var first = el.over.querySelector('input[data-field], select[data-field], [data-field] input');
    if (first) first.focus({ preventScroll: true });
  }

  function act(a) {
    var fields = [].slice.call(el.over.querySelectorAll('[data-field]'));
    var said = fields.map(function (x) {
      return x.matches('.opts') ? [].map.call(x.querySelectorAll(':checked'), function (c) { return c.value; }) : x.value;
    });
    /* Discord won't send a form with something it needs left empty. */
    var empty = fields.filter(function (x, i) { return x.hasAttribute('data-need') && !said[i].length; })[0];
    if (empty) { (empty.querySelector('input') || empty).focus(); return true; }
    var d = demoFor(active), done = d.act && d.act(a, said);
    if (!done) return false;
    close();
    if (done.form) form(done.form); else redraw(done);
    return true;
  }

  return {
    init: function () {
      el.chans = document.getElementById('chans');
      el.feed = document.getElementById('feed');
      el.name = document.getElementById('chName');
      el.topic = document.getElementById('chTopic');
      el.hash = document.getElementById('chHash');
      el.compose = document.getElementById('compose');
      el.over = document.getElementById('over');
      el.main = el.feed.closest('.dc-main');
      el.client = el.feed.closest('.dc');
      el.zoom = document.getElementById('dcZoom');
      el.members = document.getElementById('members');
      members();

      /* Reading is not driving: a wheel over the feed only buys the step
         more time. A click rather than a press, because on a phone a press
         is also how a swipe past the client begins. */
      tour.stopped = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function takeOver() { tour.stopped = true; }
      el.client.addEventListener('click', takeOver, true);
      el.client.addEventListener('contextmenu', takeOver, true);
      el.client.addEventListener('keydown', takeOver);
      el.feed.addEventListener('wheel', function () {
        tour.elapsed = Math.min(tour.elapsed, TOUR[tour.i].ms - 4000);
      }, { passive: true });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          tour.seen = entries[entries.length - 1].isIntersecting;
        }, { threshold: 0.4 }).observe(el.client);
      } else {
        tour.seen = true;
      }
      setInterval(tourTick, 250);

      el.feed.addEventListener('scroll', function () {
        atBottom = el.feed.scrollHeight - el.feed.scrollTop - el.feed.clientHeight < 40;
      });

      el.chans.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-id]');
        if (b) select(b.dataset.id);
      });

      el.main.addEventListener('click', function (ev) {
        var d = demoFor(active);

        /* On a phone the channels are their own screen. */
        if (ev.target.closest('[data-nav]')) { el.client.setAttribute('data-screen', 'list'); return; }

        /* A picture the bot drew opens full size, as Discord's does. */
        var pic = ev.target.closest('img[data-zoom]');
        if (pic) { zoom(pic.src); return; }

        /* Character and guild links have nowhere to go in a demo; a name on
           the pinned Bosses Due post opens that boss's. */
        var a = ev.target.closest('a[href^="#boss-"], a[href="#features"]');
        if (a) {
          ev.preventDefault();
          if (a.getAttribute('href') !== '#features') openPost(a.getAttribute('href').slice(6));
          return;
        }

        var more = ev.target.closest('[data-more]');
        if (more) {
          var at = more.getBoundingClientRect();
          menu(more.closest('.msg'), at.left - 180, at.bottom + 4);
          return;
        }
        var b = ev.target.closest('[data-act]');
        if (b) { if (!b.disabled) act(b.dataset.act); return; }
        if (!d.forum) return;
        var tag = ev.target.closest('.fr-tag');
        if (tag) { d.setFilter(tag.dataset.tag); redraw(true); return; }
        var post = ev.target.closest('[data-post]:not(.dc-main)');
        if (post) openPost(post.dataset.post);
      });
      el.feed.addEventListener('contextmenu', function (ev) {
        var msg = ev.target.closest('.msg[data-menu]');
        if (!msg) return;
        ev.preventDefault();
        menu(msg, ev.clientX, ev.clientY);
      });

      el.over.addEventListener('click', function (ev) {
        if (ev.target.closest('[data-close]')) { close(); return; }
        if (ev.target.closest('[data-apps]')) { submenu(); return; }
        var b = ev.target.closest('[data-act]');
        if (b) act(b.dataset.act);
      });
      el.over.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && ev.target.matches('input[data-field]')) el.over.querySelector('footer [data-act]').click();
      });
      el.over.addEventListener('mouseover', function (ev) { if (ev.target.closest('[data-apps]')) submenu(); });
      el.over.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });

      function zoom(src) {
        el.zoom.querySelector('img').src = src;
        el.zoom.hidden = false;
      }
      el.zoom.addEventListener('click', function () { el.zoom.hidden = true; });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') { el.zoom.hidden = true; close(); }
      });

      setInterval(murmur, 9000);
      window.addEventListener('resize', fitTags);

      /* The dashboard writes to the same board this forum draws, so a
         claim made down there is a change up here. */
      SpawnState.subscribe(function () {
        if (active === 'spawns') redraw(true);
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
  CHARS_OF: CHARS_OF,
  creatureImg: creatureImg,
  clockTime: clockTime,
  esc: esc
};

document.addEventListener('DOMContentLoaded', function () { Shell.init(); });
})();
