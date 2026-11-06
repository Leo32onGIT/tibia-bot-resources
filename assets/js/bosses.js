/* =====================================================================
   Bosses Due, as the bot serves it at /dashboard/g/<server>/bosses.

   Ported from tibia-bot/src/main/resources/web/bosses.html, bosses.css
   and bosses.js. The bosses and their day are the ones the bot repo's
   docs/mockups/bosses.html draws: twenty of the hundred the real page
   lists, picked there to show every kind of day a boss can have — likely,
   unlikely, not due yet, never seen, no fixed cycle, brought by a mini
   world change, already found. Their places and coordinates are the
   catalogue's (bosses.json), their stats TibiaWiki's (bosswiki.json).

   What is left out, and why:
     the map    its tiles are served by the bot (/dashboard/tiles/), and a
                map without them is an empty box. The window shows the boss
                where the map would put it and says where that is, with the
                same TibiaMaps link the map's foot has.
     the loot   each boss's loot is a picture the bot builds; that too is
                served only by the bot.
     the side   from 1000px up the real page opens a boss beside the list.
                This column is 776px, the width at which the real page
                opens a boss in a window instead — so that is what it does.
     the size   the tile size slider. Medium only.

   Everything else behaves as it does there. The buttons work on this
   page's own copy: a check, a find or an alert lasts until the page is
   reloaded, and nobody is told.
   ===================================================================== */
(function () {
'use strict';

var D = window.VBDemo;
if (!D) return;

var esc = D.esc, creatureImg = D.creatureImg, MEMBERS = D.MEMBERS;
var IMG = 'assets/img/demo/bosses/';
var ICONS = { boss: 'assets/img/demo/emoji/boss.png', creature: 'assets/img/demo/emoji/creature.png' };
var WORLD = 'Antica';
var MIN = 60000, HOUR = 3600000, DAY = 86400000;

/* Three of the made-up handles, as the people who check bosses on this
   server. The mockup's own names are not used for the same reason
   demo.js gives for MEMBERS. */
var A = MEMBERS[4], B = MEMBERS[6], C = MEMBERS[8];

/* ---------------------------------------------------------------------
   THE BOSSES

   One object per boss, in the shape BossesJson.page answers with, cut to
   what this page draws. Times are minutes before now; init() turns them
   into instants squeezed in after today's server save.

     window    the catalogue's spawn window in days, or null for no cycle
     spots     [x, y, z, area, place] — the catalogue's
     band      high | low | none | unseen | unpredictable | mwc
     seen      days since the kill statistics last had one
     looked    [minutes ago, who, place] — checks since server save
     el        TibiaWiki's damage taken, in ELEMENTS order: 100 is
               neutral, more is weak, less is strong, 0 is immune
   ------------------------------------------------------------------ */
var ELEMENTS = ['physical', 'fire', 'earth', 'energy', 'ice', 'holy', 'death', 'drown', 'lifedrain'];
var ALL_UNSURE = ELEMENTS.slice();

var BOSSES = [
  { name: 'Arachir the Ancient One', sprite: 'Arachir_the_Ancient_One', category: 'Vampire Lords', window: [6, 8],
    spots: [[32965, 32404, 12, 'Darashia']], band: 'high', odds: 0.74, seen: 7,
    looked: [[20, A], [65, B], [120, C], [190, A], [300, B], [360, C]],
    wiki: { hp: 1600, exp: 1800, invis: true, kills: 106, el: [99, 101, 0, 95, 95, 105, 0, 100, 100],
            unsure: ['physical', 'fire', 'holy', 'drown', 'lifedrain'], prot: [] } },
  { name: 'Battlemaster Zunzu', sprite: 'Battlemaster_Zunzu', category: 'Zao', window: [6, 9], places: ['West', 'East'],
    spots: [[33205, 31239, 7, 'Farmine', 'West'], [33271, 31237, 7, 'Farmine', 'East']], band: 'high', odds: 0.66, seen: 7,
    looked: [[25, C, 'West'], [50, B, 'East'], [180, B, 'West']],
    wiki: { hp: 4000, exp: 2500, invis: true, kills: 21, el: [85, 75, 0, 80, 85, 100, 90, 100, 100],
            unsure: ['drown', 'lifedrain'], prot: [] } },
  { name: 'Zushuka', sprite: 'Zushuka', category: 'Profitable', window: [19, 28],
    spots: [[31943, 31386, 9, 'Svargrond']], band: 'high', odds: 0.58, seen: 31, alert: true,
    wiki: { hp: 15000, exp: 9000, kills: 19, el: [100, 50, 50, 110, 0, 70, 110, 100, 100],
            unsure: ['drown', 'lifedrain'], prot: [['ice', 'Ice Beam', '750+']] },
    own: { elements: ['ice'], by: B } },
  { name: 'Ocyakao', sprite: 'Ocyakao', category: 'Profitable', window: [16, 25],
    spots: [[32352, 31050, 7, 'Svargrond']], band: 'high', odds: 0.52, seen: 21, alert: true,
    wiki: { hp: 700, exp: 490, invis: true, kills: 15, el: [100, 90, 100, 110, 0, 100, 50, 100, 100],
            unsure: ['physical', 'fire', 'earth', 'energy', 'holy', 'death', 'drown', 'lifedrain'], prot: [] } },
  { name: 'Midnight Panther', sprite: 'Midnight_Panther', creature: true, category: 'Other', window: [3, 3],
    spots: [[32872, 32717, 7, 'Port Hope'], [32847, 32697, 7, 'Port Hope'], [32857, 32738, 7, 'Port Hope']],
    band: 'high', odds: 0.44, seen: 5,
    wiki: { hp: 1200, exp: 900, invis: true, kills: 37, el: [100, 80, 100, 0, 100, 100, 105, 100, 100], unsure: [], prot: [] } },
  /* Brought by today's mini world change: its odds are how often it turned
     up on a day the Fury Gate was open, and it is reached from Venore. */
  { name: 'Furyosa', sprite: 'Furyosa', category: 'Profitable', window: [14, 28],
    spots: [[33303, 31829, 14, 'Fury Gate']], band: 'mwc', chance: 'high', odds: 0.38, seen: 16,
    areaToday: 'Venore', change: { on: true, text: 'Fury Gate near Venore' },
    wiki: { hp: 25000, exp: 11500, kills: 8, el: [90, 0, 100, 90, 60, 60, 90, 100, 100],
            unsure: ['death', 'drown', 'lifedrain'], prot: [['death', 'Blood Beam', '300-800']] } },
  { name: 'Tyrn', sprite: 'Tyrn', category: 'Profitable', window: [11, 22], places: ['Drefia Wyrm Lair', 'Vandura Wyrm Cave'],
    spots: [[33056, 32393, 14, 'Darashia', 'Drefia Wyrm Lair'], [32439, 32838, 9, 'Liberty Bay', 'Vandura Wyrm Cave']],
    band: 'low', odds: 0.21, seen: 14,
    wiki: { hp: 12000, exp: 6900, invis: true, kills: 23, el: [100, 70, 20, 0, 100, 100, 100, 100, 100],
            unsure: ['earth', 'holy', 'death', 'drown', 'lifedrain'], prot: [['energy']] } },
  { name: 'Yeti', sprite: 'Yeti', creature: true, category: 'Profitable', window: [18, 24],
    spots: [[32006, 31596, 7, 'Carlin', 'Folda'], [32076, 31029, 3, 'Svargrond', 'Chyllfroest']], band: 'low', odds: 0.18, seen: 20,
    wiki: { hp: 950, exp: 460, invis: true, kills: 117, el: [100, 110, 100, 108, 100, 100, 100, 100, 100],
            unsure: ['drown', 'lifedrain'], prot: [] } },
  { name: 'Rotworm Queen', sprite: 'Rotworm_Queen', category: 'Stealth Ring', window: [12, 24],
    places: ['Darashia', 'Edron', 'Liberty Bay', 'Hellgate'],
    spots: [[33061, 32370, 9, 'Darashia', 'Darashia'], [33238, 31841, 9, 'Edron', 'Edron'],
            [32263, 32689, 10, 'Liberty Bay', 'Liberty Bay'], [32774, 31601, 12, "Ab'Dendriel", 'Hellgate']],
    band: 'low', odds: 0.15, seen: 15,
    looked: [[40, A, 'Edron'], [70, C, 'Darashia'], [300, B, 'Liberty Bay']],
    wiki: { hp: 105, exp: 75, invis: false, kills: 75, el: [100, 120, 60, 100, 100, 100, 100, 100, 100],
            unsure: ['drown', 'lifedrain'], prot: [] } },
  { name: 'The Pale Count', sprite: 'The_Pale_Count', category: 'Profitable', window: [16, 29],
    spots: [[32965, 32423, 14, 'Darashia']], band: 'low', odds: 0.12, seen: 18, alert: true,
    wiki: { hp: 50000, exp: 28000, invis: true, kills: 37, el: [100, 85, 100, 70, 70, 110, 0, 100, 100],
            unsure: ['physical', 'drown', 'lifedrain'], prot: [] } },
  { name: 'Zevelon Duskbringer', sprite: 'Zevelon_Duskbringer', category: 'Vampire Lords', window: [6, 9],
    spots: [[32766, 31578, 11, "Ab'Dendriel"]], band: 'low', odds: 0.09, seen: 7,
    wiki: { hp: 1400, exp: 1800, invis: true, kills: 129, el: [50, 100, 0, 100, 100, 105, 0, 100, 100],
            unsure: ['physical', 'drown', 'lifedrain'], prot: [] } },
  { name: 'Dracola', sprite: 'Dracola', category: 'POI', window: [14, 20],
    spots: [[32835, 32309, 15, 'Pits of Inferno']], band: 'low', odds: 0.07, seen: 15,
    wiki: { hp: 16200, exp: 11000, invis: true, kills: 23, el: [100, 0, 0, 100, 0, 110, 0, 0, 100],
            unsure: ['physical', 'lifedrain'],
            prot: [['lifedrain', 'Life Drain Wave', '1000+'], ['earth', 'Poison Wave', '0-751+'], ['death', 'Death Strike', '0-750']] } },
  { name: 'Omrafir', sprite: 'Omrafir', category: 'Profitable', window: [14, 27],
    spots: [[33591, 32380, 12, 'Roshamuul']], band: 'none', odds: 0, dueIn: 6, seen: 8,
    wiki: { hp: 322000, exp: null, invis: true, kills: 16, el: [50, 0, 50, 50, 50, 50, 50, 100, 100], unsure: [], prot: [] } },
  { name: 'Hatebreeder', sprite: 'Hatebreeder', category: 'Zao', window: [6, 8],
    spots: [[33098, 31101, 14, 'Farmine'], [33044, 31089, 14, 'Farmine']], band: 'none', odds: 0, dueIn: 2, seen: 4,
    wiki: { hp: 18000, exp: 10000, invis: true, kills: null, el: [90, 70, 0, 90, 0, 100, 0, 100, 0],
            unsure: ['drown'], prot: [['death', 'Death Ball on itself', '350-505']] } },
  { name: 'Ferumbras', sprite: 'Ferumbras', category: 'World Bosses', window: [162, 174],
    spots: [[32121, 32686, 7, 'Liberty Bay']], band: 'none', odds: 0, dueIn: 101, seen: 61, hidden: true,
    wiki: { hp: 90000, exp: 35000, invis: true, kills: 143, el: [95, 10, 10, 10, 80, 80, 95, 100, 0],
            unsure: ['drown'], prot: [['lifedrain', 'Life Drain Beam', '50-850'], ['fire', 'Burning Bomb', '']] } },
  { name: 'Morgaroth', sprite: 'Morgaroth', category: 'World Bosses', window: [168, 174],
    spots: [[32063, 32609, 14, 'Liberty Bay']], band: 'none', odds: 0, dueIn: 88, seen: 80, hidden: true,
    wiki: { hp: 55000, exp: 15000, invis: true, kills: 49, el: [50, 0, 0, 20, 105, 105, 20, 100, 100],
            unsure: ['physical', 'death', 'drown', 'lifedrain'], prot: [['fire', 'Fire Ball', '100-900'], ['death', 'Armageddon', '500-800']] } },
  { name: 'White Pale', sprite: 'White_Pale', category: 'Stealth Ring', window: [12, 24], places: ['Edron', 'Darashia', 'Liberty Bay'],
    spots: [[33268, 31870, 11, 'Edron', 'Edron'], [33130, 32431, 9, 'Darashia', 'Darashia'], [32226, 32760, 10, 'Liberty Bay', 'Liberty Bay']],
    band: 'unseen', odds: null, seen: null,
    wiki: { hp: 500, exp: 390, invis: true, kills: 17, el: [100, 100, 0, 100, 100, 100, 100, 100, 100],
            unsure: ['physical', 'fire', 'energy', 'ice', 'holy', 'death', 'drown', 'lifedrain'], prot: [] } },
  { name: 'Albino Dragon', sprite: 'Albino_Dragon', creature: true, category: 'Other', window: null,
    places: ['Ankrahmun', 'Dragonblaze Peaks', 'Pits of Inferno', 'Goroma', 'Fenrock'],
    spots: [[33091, 32591, 5, 'Ankrahmun', 'Ankrahmun'], [33147, 31269, 5, 'Farmine', 'Dragonblaze Peaks'],
            [32770, 32312, 12, 'Pits of Inferno', 'Pits of Inferno'], [32094, 32566, 14, 'Liberty Bay', 'Goroma'],
            [32586, 31375, 15, 'Yalahar', 'Fenrock']],
    band: 'unpredictable', odds: null, seen: 4,
    wiki: { hp: 5000, exp: 2250, invis: true, kills: 74, el: [100, 0, 20, 80, 110, 100, 100, 100, 100], unsure: [], prot: [] } },
  { name: 'Grandfather Tridian', sprite: 'Grandfather_Tridian', category: 'Other', window: [6, 8],
    spots: [[32412, 32778, 11, 'Liberty Bay']], band: 'high', odds: 0.61, seen: 7,
    looked: [[50, A], [95, B], [150, C], [240, A], [330, B], [420, C]],
    wiki: { hp: 1800, exp: 1400, invis: true, kills: 12, el: [65, 75, 80, 95, 100, 100, 100, 100, 100],
            unsure: ALL_UNSURE, prot: [] } },
  { name: 'The Old Whopper', sprite: 'The_Old_Whopper', category: 'Stealth Ring', window: [5, 9],
    spots: [[33314, 31666, 11, 'Edron']], band: 'low', odds: 0.2, seen: 6,
    wiki: { hp: 785, exp: 750, invis: true, kills: 20, el: [100, 100, 100, 100, 100, 100, 100, 100, 100],
            unsure: ALL_UNSURE, prot: [] } }
];

/* Reported up today: one by a member, one by the death feed — somebody
   died to it, which is how the bot knows without being told. */
var FOUND = [
  { boss: 'Grandfather Tridian', ago: 35, by: C },
  { boss: 'The Old Whopper', ago: 130, by: null }
];

/* MostEfficient.areas, as the mockup has it: [boss, spot, places, likely]. */
var EFFICIENT = [
  { area: 'Svargrond', entries: [['Zushuka', 0, [], 0.58], ['Ocyakao', 0, [], 0.52], ['Yeti', 1, [], 0.09]] },
  { area: 'Darashia', entries: [['Arachir the Ancient One', 0, [], 0.37], ['Tyrn', 0, ['Drefia Wyrm Lair'], 0.21],
                                ['The Pale Count', 0, [], 0.12], ['Rotworm Queen', 0, ['Darashia'], 0.04]] },
  { area: 'Venore', entries: [['Furyosa', 0, [], 0.38]] },
  { area: 'Farmine', entries: [['Battlemaster Zunzu', 0, ['West', 'East'], 0.33]] },
  { area: 'Liberty Bay', entries: [['Tyrn', 1, ['Vandura Wyrm Cave'], 0.21], ['Rotworm Queen', 2, ['Liberty Bay'], 0.04]] }
];

/* ---------------------------------------------------------------------
   THE DAY

   Everything on this page is "since server save": 10:00 in Berlin,
   wherever the reader is. The checks above are spread over seven and a
   half hours; read soon after a save, they are squeezed into the time
   there has been since, so none of them lands on yesterday.
   ------------------------------------------------------------------ */
function lastServerSave(now) {
  var p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', hour12: false, hour: 'numeric', minute: 'numeric' })
    .formatToParts(now).forEach(function (x) { p[x.type] = x.value; });
  var since = ((+p.hour % 24) - 10) * 60 + (+p.minute);
  if (since < 0) since += 1440;
  return now.getTime() - since * MIN - now.getSeconds() * 1000 - now.getMilliseconds();
}

var bosses = [], found = [], viewer = { moderator: true, mayReport: true };

function init() {
  var now = Date.now();
  var save = lastServerSave(new Date(now));
  var squeeze = function (mins) { return mins * MIN * Math.min(1, (now - save) * 0.95 / (7.5 * HOUR)); };
  bosses = BOSSES.map(function (b) {
    var out = {};
    for (var k in b) out[k] = b[k];
    out.places = b.places || [];
    out.spots = b.spots.map(function (s) { return { x: s[0], y: s[1], z: s[2], area: s[3], place: s[4] || null }; });
    out.looked = (b.looked || []).map(function (l) { return { at: now - squeeze(l[0]), by: l[1], place: l[2] || null }; })
      .sort(function (x, y) { return y.at - x.at; });
    out.alert = !!b.alert;
    out.hidden = !!b.hidden;
    return out;
  });
  found = FOUND.map(function (f) { return { boss: f.boss, place: null, at: now - squeeze(f.ago), by: f.by }; });
}

/* ---------------------------------------------------------------------
   WORDS — bosses.js's, unchanged
   ------------------------------------------------------------------ */
var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat('en', { numeric: 'auto' }) : null;

function rel(at) {
  var s = (at - Date.now()) / 1000, a = Math.abs(s);
  if (a < 45) return s < 0 ? 'just now' : 'in a moment';
  if (!rtf) return shortAgo(at);
  if (a < 2700) return rtf.format(Math.round(s / 60), 'minute');
  if (a < 79200) return rtf.format(Math.round(s / 3600), 'hour');
  return rtf.format(Math.round(s / 86400), 'day');
}
function exact(at) {
  return new Date(at).toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}
function time(at) { return '<span class="t" title="' + esc(exact(at)) + '">' + esc(rel(at)) + '</span>'; }
function shortAgo(at) {
  var m = Math.round((Date.now() - at) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return m + 'm ago';
  if (m < 1440) return Math.floor(m / 60) + 'h' + (m % 60 ? (m % 60) + 'm' : '') + ' ago';
  return Math.round(m / 1440) + 'd ago';
}
function percent(odds) {
  var whole = Math.round(odds * 100);
  return whole <= 0 && odds > 0 ? '<1%' : Math.max(0, Math.min(100, whole)) + '%';
}
function killedAgo(days) {
  if (days == null) return '—';
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 60) return days + ' days ago';
  return Math.round(days / 30.4) + ' months ago';
}
function floorOf(z) { return z === 7 ? 'ground floor' : z < 7 ? 'floor +' + (7 - z) : 'floor −' + (z - 7); }
function spotName(b, s, n) {
  if (!s.place) return b.spots.length > 1 ? 'Spot ' + (n + 1) : s.area;
  var same = b.spots.filter(function (t) { return t.place === s.place; });
  return same.length > 1 ? s.place + ' ' + (same.indexOf(s) + 1) : s.place;
}
function whereOf(b, s, n) {
  return b.areaToday ? spotName(b, s, n) + ' · from ' + b.areaToday : (b.spots.length > 1 ? s.area : spotName(b, s, n));
}

/* ---------------------------------------------------------------------
   PIECES
   ------------------------------------------------------------------ */
function ic(name, cls) {
  return '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
}
var STAR_PATH = '<path d="M12 17.75l-6.17 3.24 1.18-6.87-5-4.87 6.9-1 3.09-6.25 3.09 6.25 6.9 1-5 4.87 1.18 6.87z" fill="currentColor"/>';
var STAR = '<svg class="star" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' + STAR_PATH + '</svg>';
var STARS = ic('star', 'star-off') + '<svg class="star-on" viewBox="0 0 24 24" aria-hidden="true">' + STAR_PATH + '</svg>';
var EDGE = { high: 'var(--high)', low: 'var(--bad)', mwc: 'var(--accent)', shut: 'rgba(124,134,152,0.4)',
             none: 'rgba(124,134,152,0.4)', unseen: 'transparent', unpredictable: 'transparent' };
var RANK = { high: 0, low: 1, shut: 2, none: 3, unseen: 4, unpredictable: 5 };
var HID_TAG = '<span class="hid-tag" title="Hidden from your list: the search, My Alerts and the day it\'s found still show it">' +
              ic('eye-off') + 'hidden</span>';

function rank(b) { return b.band === 'mwc' ? RANK[b.chance] : RANK[b.band]; }
function foundOf(name) { return found.filter(function (f) { return f.boss === name; })[0] || null; }
function byName(name) { return bosses.filter(function (b) { return b.name === name; })[0]; }
function named(name) { return '<span class="bname">' + esc(name) + '</span>'; }

function icon(creature) {
  return '<img class="bemo" src="' + (creature ? ICONS.creature : ICONS.boss) + '" alt="">';
}
function alertStar(b, i, cls) {
  var title = b.alert ? 'Alert on: you get a DM when it\'s reported as found. Press to turn it off.'
                      : 'Get a DM when someone reports the Boss as found';
  var label = b.alert ? 'Alert on for ' + b.name + ': turn it off' : 'Get a DM when someone reports ' + b.name + ' as found';
  return '<button class="' + (cls || 'astar') + (b.alert ? ' on' : '') + '" type="button" data-astar="' + i + '" aria-pressed="' + b.alert + '"' +
         ' aria-label="' + esc(label) + '" title="' + esc(title) + '">' + STARS + '</button>';
}
function hideButton(b, i, cls) {
  return '<button class="' + cls + (b.hidden ? ' on' : '') + '" type="button" data-hide="' + i + '"' +
         ' title="' + esc(b.hidden ? 'Show ' + b.name + ' on your list again' : 'Hide ' + b.name + ' from your list on this server') + '"' +
         ' aria-label="' + esc(b.hidden ? 'Show ' + b.name + ' again' : 'Hide ' + b.name) + '">' + ic(b.hidden ? 'eye' : 'eye-off') + '</button>';
}

function chipOf(b) {
  if (b.band === 'shut') return '<span class="pchip shut">' + ic('lock') + '</span>';
  if (b.band === 'mwc') {
    return '<span class="pchip mwc" title="How often it turned up on a day its mini world change was on">' + percent(b.odds) + '</span>';
  }
  if (b.odds === null) {
    return '<span class="pchip unseen" title="' + (b.band === 'unpredictable' ? 'No fixed spawn cycle to predict' : 'No kill on record yet') + '">—</span>';
  }
  return '<span class="pchip ' + b.band + '">' + percent(b.odds) + '</span>';
}
function tagOf(b, f) { return f ? '<span class="pchip found" title="Reported as found today">' + STAR + '</span>' : chipOf(b); }

function dueText(b) {
  if (b.dueIn) return 'due ' + (b.dueIn === 1 ? 'tomorrow' : 'in ' + b.dueIn + ' days');
  if (b.band === 'unseen' && b.window) return 'every ' + b.window[0] + '–' + b.window[1] + ' days';
  if (b.band === 'unpredictable') return 'no fixed cycle';
  return '';
}
/* One line: found, else the last check, else the mini world change, else
   when it's due. */
function statusOf(b, f) {
  if (f) return '<span class="st found">' + STAR + 'found ' + time(f.at) + '</span>';
  var l = b.looked[0];
  if (l) {
    return '<span class="st" title="' + esc('Last checked' + (l.place ? ' at ' + l.place : '') + ': ' + exact(l.at) + ' by ' + l.by) + '">' +
           ic('search') + (l.place ? esc(l.place) + ' ' : '') + esc(shortAgo(l.at)) + '</span>';
  }
  if (b.change) return '<span class="st">' + ic(b.change.on ? 'world' : 'lock') + esc(b.change.text) + '</span>';
  var due = dueText(b);
  return due ? '<span class="st">' + due + '</span>' : '';
}

/* ---------------------------------------------------------------------
   THE LIST
   ------------------------------------------------------------------ */
var el = {};
var show = 'all', route = false, layout = 'tiles', foldOpen = false;
var shown = [];

function query() { return el.filter.value.trim().toLowerCase(); }
function away(b) { return b.hidden && !foundOf(b.name); }

function visible() {
  var q = query();
  return bosses
    .filter(function (b) { return show !== 'mine' || b.alert; })
    .filter(function (b) { return !b.hidden || !!foundOf(b.name) || !!q || show === 'mine'; })
    .filter(function (b) { return !q || b.name.toLowerCase().indexOf(q) > -1 || b.category.toLowerCase().indexOf(q) > -1; })
    .sort(function (a, b) {
      return (foundOf(b.name) ? 1 : 0) - (foundOf(a.name) ? 1 : 0) || rank(a) - rank(b) ||
             (b.odds == null ? -1 : b.odds) - (a.odds == null ? -1 : a.odds) || a.name.localeCompare(b.name);
    });
}

/* Suggested Checks: the areas worth a trip, each over the bosses in it. */
function efficient(list) {
  var showing = {};
  list.forEach(function (b) { showing[b.name] = true; });
  var out = [];
  EFFICIENT.forEach(function (a) {
    var entries = a.entries.filter(function (e) { return showing[e[0]]; }).map(function (e) {
      return { b: byName(e[0]), area: a.area, spot: e[1], places: e[2], likely: e[3] };
    });
    if (!entries.length) return;
    out.push({ head: a.area, count: entries.length, up: entries.reduce(function (t, e) { return t + e.likely; }, 0) });
    out.push.apply(out, entries);
  });
  return out;
}

function areaHead(e) {
  return '<span class="ahead">' + ic('map-pin') + '<b>' + esc(e.head) + '</b>' +
         '<span class="acount">' + e.count + ' boss' + (e.count === 1 ? '' : 'es') + '</span>' +
         '<span class="aup" title="How many of its bosses are likely up today, their chances added together">' +
           (e.up < 0.05 ? '&lt; 0.1' : '≈ ' + e.up.toFixed(1)) + ' likely up</span></span>';
}
function foldHead(e) {
  return '<button class="hfold-btn" type="button" data-hidefold aria-expanded="' + foldOpen + '">' + ic('eye-off') +
         'Hidden<span class="acount">' + e.count + ' boss' + (e.count === 1 ? '' : 'es') + '</span>' +
         ic('chevron-down', 'chev') + '</button>';
}

function showLabel(s) {
  return s === 'all'
    ? ic('skull') + 'All'
    : ic('star') + 'My Alerts <span class="fcount">' + bosses.filter(function (b) { return b.alert; }).length + '</span>';
}

function render() {
  var hiddenN = bosses.filter(away).length;
  el.sub.textContent = bosses.length + ' bosses' + (hiddenN ? ' · ' + hiddenN + ' hidden' : '');
  if (show === 'mine' && bosses.every(function (b) { return b.alert; })) show = 'all';
  el.show.innerHTML = '<span class="show-label">' + showLabel(show) + '</span>' + ic('chevron-down', 'chev');
  el.route.setAttribute('aria-pressed', String(route));

  var list = visible();
  var entries = route ? efficient(list) : list.map(function (b) { return { b: b, spot: 0, places: [] }; });
  if (show === 'all' && !route && !query()) {
    var folded = bosses.filter(away).sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (folded.length) {
      entries.push({ fold: true, count: folded.length });
      if (foldOpen) folded.forEach(function (b) { entries.push({ b: b, spot: 0, places: [] }); });
    }
  }
  shown = entries;

  var none = show === 'mine' && !route
    ? 'You have no alerts yet. Press the ☆ beside a boss to be sent a DM when it is reported as found, or tick Alert me for every boss in the menu above.'
    : route && !query() ? (show === 'mine' ? 'None of your alerts has a chance today.' : 'No boss has a chance today.')
    : 'No boss matches.';

  var tiles = [], rows = [];
  entries.forEach(function (e, k) {
    if (e.head) {
      tiles.push('<div class="aband">' + areaHead(e) + '</div>');
      rows.push('<tr class="area"><td colspan="4">' + areaHead(e) + '</td></tr>');
      return;
    }
    if (e.fold) {
      tiles.push('<div class="aband hfold">' + foldHead(e) + '</div>');
      rows.push('<tr class="hfold"><td colspan="4">' + foldHead(e) + '</td></tr>');
      return;
    }
    var b = e.b, i = bosses.indexOf(b), f = foundOf(b.name);
    var hid = b.hidden ? HID_TAG : '';
    var tag = tagOf(b, f);
    var edge = f ? 'var(--gold)' : EDGE[b.band];
    var status = statusOf(b, f);
    var quiet = !f && ['none', 'unseen', 'unpredictable', 'shut'].indexOf(b.band) > -1;
    var spawns = e.places.length ? ' <span class="xn">· ' + esc(e.places.join(', ')) + '</span>' : '';
    var img = '<img src="' + creatureImg(b.sprite) + '" alt="">';
    tiles.push(
      '<div class="tile' + (quiet ? ' quiet' : '') + (b.hidden ? ' is-hidden' : '') + '" data-card="' + k + '" tabindex="0" role="button"' +
        ' aria-label="' + esc(b.name) + '" style="--edge:' + edge + '"' + (f ? ' data-found' : '') + '>' +
        '<div class="tt">' + tag + '<span class="t-acts">' + hideButton(b, i, 'hbtn') + alertStar(b, i) + '</span></div>' +
        '<div class="tspr">' + img + '</div>' +
        '<div class="tname">' + icon(b.creature) + named(b.name) + hid + '</div>' +
        '<div class="st-line">' + status + '</div>' +
      '</div>');
    rows.push(
      '<tr style="--edge:' + edge + '" data-card="' + k + '" tabindex="0" class="' + (f ? 'found ' : '') + (b.hidden ? 'is-hidden' : '') + '">' +
        '<td class="bcell"><img class="wm" src="' + creatureImg(b.sprite) + '" alt="">' +
          '<div class="bline">' + icon(b.creature) + '<span>' + named(b.name) + hid + spawns + status + '</span></div></td>' +
        '<td class="r">' + tag + '</td>' +
        '<td class="k"><span class="seen">' + esc(killedAgo(b.seen)) + '</span></td>' +
        '<td class="al"><span class="al-in">' + hideButton(b, i, 'hbtn') + alertStar(b, i) + '</span></td>' +
      '</tr>');
  });

  el.tiles.innerHTML = tiles.length ? '<div class="tgrid">' + tiles.join('') + '</div>' : '<div class="empty-rows">' + esc(none) + '</div>';
  el.rows.innerHTML = rows.length ? rows.join('') : '<tr><td colspan="4" class="empty-rows">' + esc(none) + '</td></tr>';
  fitAll(el.panel);

  var awaiting = bosses.filter(function (b) { return b.band === 'unseen'; }).length;
  el.foot.textContent = 'Chances are for today, until the next server save, from this world\'s kill statistics and this server\'s checks.' +
    (awaiting ? ' ' + awaiting + ' boss' + (awaiting === 1 ? ' is' : 'es are') + ' not predicted yet: no kill of them on record on ' + WORLD + '.' : '');

  if (opened) renderWindow();
}

/* fitArt, cut down: one whole number of device pixels per sprite pixel,
   about twice over, so the creatures keep their real sizes and stay
   hard-edged. Every sprite here fits a 64px canvas, so the real page's
   check against the box never has anything to say. */
function fitArt(img) {
  var w = img.naturalWidth, h = img.naturalHeight;
  if (!w || !h) return;
  var dpr = window.devicePixelRatio || 1;
  var n = Math.max(1, Math.round(2 * dpr));
  img.style.width = (w * n / dpr) + 'px';
  img.style.height = (h * n / dpr) + 'px';
  img.classList.add('fit');
}
function fitAll(root) {
  root.querySelectorAll('.tspr img, img.wm, .bspot img').forEach(function (img) {
    if (img.complete && img.naturalWidth) fitArt(img);
  });
}

/* ---------------------------------------------------------------------
   THE WINDOW — a boss, opened
   ------------------------------------------------------------------ */
var opened = null;   // { name, spot }
var reply = null;    // { ok, message }, for the open boss
var openedFrom = null;

var ELEMENT_NAME = { physical: 'Physical', fire: 'Fire', earth: 'Earth', energy: 'Energy', ice: 'Ice',
                     holy: 'Holy', death: 'Death', drown: 'Drown', lifedrain: 'Life drain' };
var PROTECTION_ITEM = { lifedrain: 'Greater Garlic Necklace', fire: 'Powerful Dragon Hide Scroll', ice: 'Powerful Quara Scale Scroll',
  earth: 'Powerful Snake Skin Scroll', energy: 'Powerful Cloud Fabric Scroll', death: 'Powerful Lich Shroud Scroll',
  holy: 'Powerful Demon Presence Scroll', physical: 'Physical protection' };

function elementIcon(k, title) {
  return '<img class="wi" src="' + IMG + 'el-' + k + '.png" alt="' + esc(ELEMENT_NAME[k]) + '" title="' + esc(title) + '">';
}
function protectionIcon(k, title) {
  var src = k === 'physical' ? IMG + 'el-physical.png' : IMG + 'prot-' + k + '.png';
  return '<img class="ws-scroll' + (k === 'physical' ? ' fist' : '') + '" src="' + src + '" alt="' + esc(ELEMENT_NAME[k]) + '" title="' + esc(title) + '">';
}

/* Grouped by what each element does to it: weak first, strongest last. */
function elementChips(w) {
  var said = function (v) { return v > 100 ? '+' + (v - 100) + '%' : v === 100 ? '' : v > 0 ? '−' + (100 - v) + '%' : v === 0 ? 'immune' : 'heals'; };
  var unsure = function (k) { return w.unsure.indexOf(k) > -1; };
  var groups = {}, order = [];
  ELEMENTS.forEach(function (k, n) {
    var v = w.el[n];
    if (!(v in groups)) { groups[v] = []; order.push(v); }
    groups[v].push(k);
  });
  var rankOf = function (v) { return v > 100 ? [0, -v] : v === 100 ? [1, 0] : v > 0 ? [2, -v] : v === 0 ? [3, 0] : [4, 0]; };
  order.sort(function (a, b) { var x = rankOf(a), y = rankOf(b); return x[0] - y[0] || x[1] - y[1]; });
  return order.map(function (v) {
    var keys = groups[v];
    var cls = v > 100 ? 'weak' : v === 100 ? '' : v > 0 ? 'strong' : 'immune';
    var icons = keys.map(function (k) { return elementIcon(k, ELEMENT_NAME[k] + ' ' + (said(v) || '±0') + (unsure(k) ? ', unsure' : '')); }).join('');
    var word = said(v) ? said(v) + (keys.some(unsure) ? '?' : '') : '';
    return '<span class="el ' + cls + '">' + icons + word + '</span>';
  }).join('') + (w.invis ? '<img class="noinvis" src="' + IMG + 'no-stealth.png" alt="Sees invisible" title="Sees invisible: a stealth ring won\'t hide you">' : '');
}

function protectionTile(b) {
  var list = b.own ? b.own.elements.map(function (e) { return [e]; }) : b.wiki.prot;
  var icons = list.length
    ? list.map(function (p) {
        return protectionIcon(p[0], ELEMENT_NAME[p[0]] + ': ' + PROTECTION_ITEM[p[0]] + (p[1] ? ' — ' + p[1] + (p[2] ? ' (' + p[2] + ')' : '') : ''));
      }).join('')
    : '<span class="ws-noprot" title="TibiaWiki lists no attack there is protection against">—</span>';
  var whose = b.own ? '<span class="ws-own" title="Set for this server by ' + esc(b.own.by) + '"><span>this server\'s</span></span>' : '';
  return '<div class="ws-prot"><em><span class="ws-long">Suggested&nbsp;</span>protection ' + whose + '</em><span class="ws-scrolls">' + icons + '</span></div>';
}

function bossInfo(b) {
  var w = b.wiki;
  var num = function (n) { return n == null ? '?' : n.toLocaleString('en-US'); };
  var page = 'https://tibia.fandom.com/wiki/' + encodeURIComponent(b.name.replace(/ /g, '_'));
  return '<section class="bcard card-stats" aria-label="' + esc(b.name) + ', from TibiaWiki">' +
    '<div class="ws-tiles">' +
      '<div><em><img class="ws-i9" src="' + IMG + 'wiki-hp.png" alt="">HP</em><b>' + num(w.hp) + '</b></div>' +
      '<div><em><img class="ws-i9" src="' + IMG + 'wiki-exp.png" alt="">Exp</em><b>' + num(w.exp) + '</b></div>' +
      protectionTile(b) +
    '</div>' +
    '<div class="ws-lab">Elements</div>' +
    '<div class="ws-els">' + elementChips(w) + '</div>' +
    '<div class="ws-foot"><a href="' + page + '" target="_blank" rel="noopener">' +
      (w.kills ? w.kills.toLocaleString('en-US') + ' kills · ' : '') + 'TibiaWiki ' + ic('external-link') + '</a></div>' +
  '</section>';
}

function lookLine(b, l, k) {
  return '<div class="look">' + ic('search') + ' ' + (l.place ? esc(l.place) + ' ' : '') + time(l.at) +
    ' ' + ic('brand-discord', 'look-dc') + '<span class="at-name">' + esc(l.by) + '</span>' +
    (viewer.moderator ? '<button class="undo" type="button" data-uncheck="' + bosses.indexOf(b) + ':' + k + '" title="Undo this check"' +
      ' aria-label="Undo ' + esc(l.by) + '\'s check">' + ic('arrow-back-up') + '</button>' : '') +
  '</div>';
}
function checksPart(b) {
  if (foundOf(b.name)) return '';
  var shownLooks = b.looked.slice(0, 5), more = b.looked.length - shownLooks.length;
  var list = shownLooks.length
    ? shownLooks.map(function (l, k) { return lookLine(b, l, k); }).join('') + (more > 0 ? '<div class="look more">and ' + more + ' earlier</div>' : '')
    : '<span class="look none">No checks since server save</span>';
  return '<span class="sw-label">Checked since server save</span><div class="side-checks">' + list + '</div>';
}

function renderWindow() {
  var b = byName(opened.name);
  var i = bosses.indexOf(b), f = foundOf(b.name);
  var n = Math.min(opened.spot, b.spots.length - 1), s = b.spots[n];
  var edge = f ? 'var(--gold)' : EDGE[b.band];
  var status = statusOf(b, f);
  var tabs = b.spots.length > 1
    ? '<div class="mtabs">' + b.spots.map(function (t, m) {
        return '<button class="mtab' + (m === n ? ' on' : '') + '" type="button" data-spot="' + m + '">' + esc(spotName(b, t, m)) + '</button>';
      }).join('') + '</div>'
    : '';
  var where = '<div class="card-mapfoot"><span>' + esc(whereOf(b, s, n)) + ' · ' + s.x + ', ' + s.y + ' · ' + floorOf(s.z) + '</span>' +
    '<a href="https://tibiamaps.io/map#' + s.x + ',' + s.y + ',' + s.z + ':2" target="_blank" rel="noopener">TibiaMaps ' + ic('external-link') + '</a></div>';
  var done = f ? ' done' : '';
  var off = f ? ' disabled title="Already reported found today"' : '';
  var buttons =
    '<button class="cbtn' + done + '" type="button" data-check="' + i + '"' + off + '>' + ic('search') + 'Not there</button>' +
    '<button class="cbtn found' + done + '" type="button" data-up="' + i + '"' + off + '>' + ic('speakerphone') + 'Boss found</button>' +
    hideButton(b, i, 'cbtn hide-btn') + alertStar(b, i, 'cbtn astar-btn astar');
  var clear = f && viewer.moderator ? '<button class="cbtn wide" type="button" data-clear="' + i + '">' + ic('x') + 'Clear report</button>' : '';
  var said = reply ? '<div class="reply-line ' + (reply.ok ? 'ok' : 'no') + '" role="status">' + ic(reply.ok ? 'circle-check' : 'x') +
    '<span>' + esc(reply.message) + '</span></div>' : '';

  var keep = el.win.querySelector('.bwin-body');
  var scroll = keep && el.win.dataset.boss === b.name ? keep.scrollTop : 0;
  el.win.dataset.boss = b.name;
  el.win.setAttribute('aria-label', b.name);
  el.win.innerHTML =
    '<div class="bwin-box" style="--edge:' + edge + '">' +
      '<div class="bwin-head">' +
        '<button class="bwin-back" type="button" data-close aria-label="Back to the bosses" title="Back">' + ic('chevron-left') + '</button>' +
        tagOf(b, f) + icon(b.creature) + named(b.name) + (b.hidden ? HID_TAG : '') +
      '</div>' +
      '<div class="bwin-body">' +
        '<div class="card-state"><span class="killed">' + (b.seen != null ? 'killed ' + esc(killedAgo(b.seen)) : 'no kill on record') + '</span></div>' +
        (status ? '<div class="st-line">' + status + '</div>' : '') +
        '<div class="card-open">' + tabs +
          '<div class="bspot"><span class="ring"></span><img src="' + creatureImg(b.sprite) + '" alt=""></div>' + where +
          bossInfo(b) +
          '<section class="card-i" aria-label="' + esc(b.name) + ' checks and actions">' + checksPart(b) +
            '<div class="card-do">' + buttons + clear + '</div>' + said +
          '</section>' +
        '</div>' +
      '</div>' +
    '</div>';
  fitAll(el.win);
  if (scroll) el.win.querySelector('.bwin-body').scrollTop = scroll;
}

function openBoss(e, from) {
  if (!e || !e.b) return;
  opened = { name: e.b.name, spot: e.spot || 0 };
  openedFrom = from || null;
  reply = null;
  el.win.hidden = false;
  renderWindow();
  var back = el.win.querySelector('.bwin-back');
  if (back) back.focus({ preventScroll: true });
}
/* Back to the tile or row it was opened from — or, if a press in the
   window has redrawn the list since, to the one for the same boss. */
function closeBoss() {
  if (!opened) return;
  var name = opened.name, to = openedFrom && document.contains(openedFrom) ? openedFrom : null;
  opened = null;
  reply = null;
  el.win.hidden = true;
  el.win.innerHTML = '';
  el.win.dataset.boss = '';
  for (var k = 0; !to && k < shown.length; k++) {
    if (shown[k].b && shown[k].b.name === name) to = shownIn(el.panel, '[data-card="' + k + '"]');
  }
  if (to) to.focus({ preventScroll: true });
}

/* ---------------------------------------------------------------------
   ACTIONS — on this page's copy only
   ------------------------------------------------------------------ */
var bubbleTimer = null;
/* The real page's reply-bubble: a word beside the button pressed, for the
   presses that happen in the list rather than in a boss's window. */
function bubble(button, text) {
  var old = el.db.querySelector('.reply-bubble');
  if (old) old.remove();
  clearTimeout(bubbleTimer);
  var box = el.db.getBoundingClientRect(), at = button.getBoundingClientRect();
  var b = document.createElement('div');
  b.className = 'reply-bubble';
  b.setAttribute('role', 'status');
  b.innerHTML = ic('circle-check') + '<span>' + esc(text) + '</span>';
  el.db.appendChild(b);
  var left = at.left - box.left - b.offsetWidth - 10;
  if (left < 8) {
    b.style.left = Math.max(8, at.right - box.left - b.offsetWidth) + 'px';
    b.style.top = (at.bottom - box.top + 8) + 'px';
  } else {
    b.style.left = left + 'px';
    b.style.top = (at.top - box.top + at.height / 2 - b.offsetHeight / 2) + 'px';
  }
  bubbleTimer = setTimeout(function () { b.remove(); }, 2000);
}

/* Tiles and rows are both drawn, one of them hidden: the one on screen. */
function shownIn(root, selector) {
  var all = root.querySelectorAll(selector);
  for (var n = 0; n < all.length; n++) if (all[n].getClientRects().length) return all[n];
  return null;
}

function act(button) {
  var d = button.dataset;
  var inWindow = !!button.closest('.db-bwin');
  var b, i;
  if (d.astar !== undefined) {
    b = bosses[+d.astar];
    b.alert = !b.alert;
    if (inWindow) reply = { ok: true, message: b.alert ? 'Alert on: you\'ll get a DM when ' + b.name + ' is reported as found.' : 'Alert off for ' + b.name + '.' };
    render();
    if (!inWindow) {
      var again = shownIn(el.panel, '[data-astar="' + d.astar + '"]');
      if (again) bubble(again, b.alert ? 'Alert on' : 'Alert off');
    }
  } else if (d.hide !== undefined) {
    b = bosses[+d.hide];
    b.hidden = !b.hidden;
    if (inWindow) reply = { ok: true, message: b.hidden ? b.name + ' is hidden from your list on this server.' : b.name + ' is back on your list.' };
    render();
    /* Hidden, it goes to the fold at the foot of the list, usually shut:
       the word goes by the show menu instead of beside a button that has
       just gone. */
    if (!inWindow) {
      bubble(shownIn(el.panel, '[data-hide="' + d.hide + '"]') || el.show,
             b.hidden ? b.name + ' hidden · at the foot of All' : b.name + ' is back');
    }
  } else if (d.check !== undefined) {
    b = bosses[+d.check];
    var place = b.places.length ? b.spots[Math.min(opened.spot, b.spots.length - 1)].place : null;
    b.looked.unshift({ at: Date.now(), by: 'you', place: place });
    reply = { ok: true, message: 'Noted: ' + b.name + ' ' + (place ? 'at ' + place + ' ' : '') + 'wasn\'t there.' };
    render();
  } else if (d.up !== undefined) {
    b = bosses[+d.up];
    found.unshift({ boss: b.name, place: null, at: Date.now(), by: 'you' });
    reply = { ok: true, message: b.name + ' reported as found. Everyone with an alert for it is being told.' };
    render();
  } else if (d.clear !== undefined) {
    b = bosses[+d.clear];
    found = found.filter(function (f) { return f.boss !== b.name; });
    reply = { ok: true, message: 'Cleared ' + b.name + '.' };
    render();
  } else if (d.uncheck !== undefined) {
    var at = d.uncheck.split(':');
    b = bosses[+at[0]]; i = +at[1];
    var l = b.looked.splice(i, 1)[0];
    reply = { ok: true, message: 'Check of ' + b.name + (l && l.place ? ' at ' + l.place : '') + ' undone.' };
    render();
  } else if (d.spot !== undefined) {
    opened.spot = +d.spot;
    renderWindow();
  } else if (d.hidefold !== undefined) {
    foldOpen = !foldOpen;
    render();
  } else if (d.close !== undefined) {
    closeBoss();
    return;
  }
  refocus(button, inWindow);
}

/* Every press redraws what it was pressed in, and the button pressed goes
   with it, taking the keyboard's place to the top of the page. This puts
   it back on the same button in the new drawing — or, where that one is
   gone or now disabled, on the nearest thing that still makes sense. */
var KEYS = ['astar', 'hide', 'check', 'up', 'clear', 'uncheck', 'spot', 'hidefold'];
function refocus(button, inWindow) {
  if (document.contains(button)) return;
  var root = inWindow ? el.win : el.panel, to = null;
  KEYS.forEach(function (k) {
    if (!to && button.dataset[k] !== undefined) to = shownIn(root, '[data-' + k + '="' + button.dataset[k] + '"]');
  });
  if (!to || to.disabled) {
    to = inWindow
      ? root.querySelector('[data-clear]') || root.querySelector('[data-up]:not([disabled])') || root.querySelector('.bwin-back')
      : el.show;
  }
  if (to) to.focus({ preventScroll: true });
}

/* ---------------------------------------------------------------------
   THE SHOW MENU — All, My Alerts, and Alert me for every boss
   ------------------------------------------------------------------ */
function openMenu() {
  var every = bosses.every(function (b) { return b.alert; });
  var item = function (s) {
    return '<button class="mitem' + (s === show ? ' on' : '') + '" type="button" data-to="' + s + '" role="menuitemradio" aria-checked="' + (s === show) + '">' +
           showLabel(s).replace('class="fcount"', 'class="mcount"') + '</button>';
  };
  el.menu.innerHTML = item('all') + (every ? '' : item('mine')) + '<div class="msep"></div>' +
    '<button class="mitem mcheck' + (every ? ' on' : '') + '" type="button" data-every="' + !every + '" role="menuitemcheckbox" aria-checked="' + every + '">' +
      '<span class="cbox">' + (every ? ic('check') : '') + '</span>' +
      '<span class="mlines"><span>Alert me for every boss</span><small>' +
        (every ? 'Turning it off clears your stars' : 'A DM when any is reported as found') + '</small></span></button>';
  el.menu.hidden = false;
  var box = el.db.getBoundingClientRect(), at = el.show.getBoundingClientRect();
  el.menu.style.left = (at.left - box.left) + 'px';
  el.menu.style.top = (at.bottom - box.top + 6) + 'px';
  el.show.setAttribute('aria-expanded', 'true');
  var first = el.menu.querySelector('button');
  if (first) first.focus({ preventScroll: true });
}
function closeMenu() {
  el.menu.hidden = true;
  el.show.setAttribute('aria-expanded', 'false');
}

/* ---------------------------------------------------------------------
   WIRING
   ------------------------------------------------------------------ */
function start() {
  el.db = document.getElementById('db');
  el.panel = document.getElementById('db-bosses');
  if (!el.db || !el.panel) return;
  el.sub = document.getElementById('db-bsub');
  el.tiles = document.getElementById('db-btiles');
  el.rows = document.getElementById('db-brows');
  el.foot = document.getElementById('db-bfoot');
  el.filter = document.getElementById('db-bfilter');
  el.show = document.getElementById('db-bshow');
  el.route = document.getElementById('db-broute');
  el.menu = document.getElementById('db-bmenu');
  el.win = document.getElementById('db-bwin');

  init();

  /* load doesn't bubble, so the list and the window both listen while
     capturing; a sprite is hidden until it has been sized. */
  [el.panel, el.win].forEach(function (root) {
    root.addEventListener('load', function (ev) {
      if (ev.target.matches && ev.target.matches('.tspr img, img.wm, .bspot img')) fitArt(ev.target);
    }, true);
  });

  el.panel.addEventListener('click', function (ev) {
    var button = ev.target.closest('button');
    if (button && el.panel.contains(button)) {
      if (button.dataset.blayout || button === el.show || button === el.route) return;
      act(button);
      return;
    }
    var card = ev.target.closest('[data-card]');
    if (card) openBoss(shown[+card.dataset.card], card);
  });
  el.panel.addEventListener('keydown', function (ev) {
    var card = ev.target.closest && ev.target.closest('[data-card]');
    if (card && card === ev.target && (ev.key === 'Enter' || ev.key === ' ')) {
      ev.preventDefault();
      openBoss(shown[+card.dataset.card], card);
    }
  });

  el.win.addEventListener('click', function (ev) {
    if (ev.target === el.win) { closeBoss(); return; }
    var button = ev.target.closest('button');
    if (button) act(button);
  });

  el.show.addEventListener('click', function () {
    if (!el.menu.hidden) { closeMenu(); return; }
    openMenu();
  });
  el.menu.addEventListener('click', function (ev) {
    var item = ev.target.closest('[data-to], [data-every]');
    if (!item) return;
    closeMenu();
    if (item.dataset.every) {
      var on = item.dataset.every === 'true';
      bosses.forEach(function (b) { b.alert = on; });
      render();
      bubble(el.show, on ? 'Every alert on' : 'Every alert off');
      return;
    }
    show = item.dataset.to;
    if (show === 'all') route = false;
    render();
  });
  document.addEventListener('click', function (ev) {
    if (!el.menu.hidden && !el.menu.contains(ev.target) && !el.show.contains(ev.target)) closeMenu();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (!el.menu.hidden) { closeMenu(); el.show.focus(); return; }
    if (opened) closeBoss();
  });

  el.route.addEventListener('click', function () {
    route = !route;
    render();
  });
  el.panel.querySelectorAll('[data-blayout]').forEach(function (b) {
    b.addEventListener('click', function () {
      layout = b.dataset.blayout;
      el.panel.classList.toggle('as-rows', layout === 'rows');
      el.panel.querySelectorAll('[data-blayout]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x.dataset.blayout === layout));
      });
      fitAll(el.panel);
    });
  });
  el.filter.addEventListener('input', render);

  /* A tab back onto this page redraws it, so "20 minutes ago" is still
     true; so does a minute passing while it is the page on screen. */
  el.db.querySelectorAll('.db-tabs [data-page]').forEach(function (b) {
    b.addEventListener('click', function () { if (b.dataset.page === 'bosses') render(); });
  });
  setInterval(function () {
    if (el.db.dataset.page === 'bosses' && document.visibilityState === 'visible') render();
  }, 60000);

  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
})();
