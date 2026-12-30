/* =====================================================================
   The dashboard's Alerts page, as the bot serves it at
   /dashboard/g/<server>/notifications/<world>.

   Ported from tibia-bot/src/main/resources/web/alerts.html, alerts.css
   and alerts.js. The bosses are twenty of the hundred the real page
   lists, picked to show every kind of day a boss can have: likely,
   unlikely, not due yet, never seen, no fixed cycle, brought by a mini
   world change, already found. Their places and coordinates are the
   catalogue's (bosses.json), their stats TibiaWiki's (bosswiki.json), the
   raids raidtypes.json's.

   What is left out, and why:
     the map    a still of the minimap around each spot
                (assets/img/demo/maps/<x>_<y>_<z>.webp, a pixel a square),
                so it zooms in and drags but doesn't roam or change floor.
     the loot   each boss's loot is a picture only the bot serves.
     the cards  only a boss opens; wardens, raids and boosted tiles don't.

   The buttons work on this page's own copy: a check, a find or an alert
   lasts until the page is reloaded, and nobody is told.
   ===================================================================== */
(function () {
'use strict';

var D = window.VBDemo;
if (!D) return;

var esc = D.esc, creatureImg = D.creatureImg, MEMBERS = D.MEMBERS;
var IMG = 'assets/img/demo/bosses/', EMOJI = 'assets/img/demo/emoji/', MAPS = 'assets/img/demo/maps/';
var ICONS = { boss: EMOJI + 'nemesis.png', creature: EMOJI + 'charm.png' };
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
     up on a day the Fury Gate was open, and it is reached from Carlin. */
  { name: 'Furyosa', sprite: 'Furyosa', category: 'Profitable', window: [14, 28],
    spots: [[33303, 31829, 14, 'Fury Gate']], band: 'mwc', chance: 'high', odds: 0.38, seen: 16,
    change: { on: true, text: 'Fury Gate near Carlin' },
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
  { name: 'The Pale Count', sprite: 'The_Pale_Count', category: 'Profitable', window: [17, 29],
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
    spots: [[33098, 31101, 14, 'Farmine'], [33044, 31089, 14, 'Farmine']], band: 'none', odds: 0, dueIn: 2, seen: 4, hidden: true,
    wiki: { hp: 18000, exp: 10000, invis: true, kills: null, el: [90, 70, 0, 90, 0, 100, 0, 100, 0],
            unsure: ['drown'], prot: [['death', 'Death Ball on itself', '350-505']] } },
  { name: 'Ferumbras', sprite: 'Ferumbras', category: 'World Bosses', window: [162, 174],
    spots: [[32121, 32686, 7, 'Liberty Bay']], band: 'low', odds: 0.22, seen: 168,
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

/* Reported up today: one by a member and still up, one by the death feed
   and killed since. */
var FOUND = [
  { boss: 'Grandfather Tridian', ago: 35, by: C },
  { boss: 'Zevelon Duskbringer', ago: 130, by: null, end: 'killed' }
];

/* MostEfficient.areas, as the mockup has it: [boss, spot, places, likely]. */
var EFFICIENT = [
  { area: 'Svargrond', entries: [['Zushuka', 0, [], 0.58], ['Ocyakao', 0, [], 0.52], ['Yeti', 1, [], 0.09]] },
  { area: 'Darashia', entries: [['Arachir the Ancient One', 0, [], 0.37], ['Tyrn', 0, ['Drefia Wyrm Lair'], 0.21],
                                ['The Pale Count', 0, [], 0.12], ['Rotworm Queen', 0, ['Darashia'], 0.04]] },
  { area: 'Liberty Bay', entries: [['Ferumbras', 0, [], 0.22], ['Tyrn', 1, ['Vandura Wyrm Cave'], 0.21], ['Rotworm Queen', 2, ['Liberty Bay'], 0.04]] },
  { area: 'Carlin', entries: [['Furyosa', 0, [], 0.38]] },
  { area: 'Farmine', entries: [['Battlemaster Zunzu', 0, ['West', 'East'], 0.33]] },
  { area: 'Edron', entries: [['The Old Whopper', 0, [], 0.2]] }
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

var bosses = [], found = [];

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
  found = FOUND.map(function (f) { return { boss: f.boss, at: now - squeeze(f.ago), by: f.by, end: f.end }; });
}

/* ---------------------------------------------------------------------
   WORDS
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
function spotName(b, s, n) {
  if (!s.place) return b.spots.length > 1 ? 'Spot ' + (n + 1) : s.area;
  var same = b.spots.filter(function (t) { return t.place === s.place; });
  return same.length > 1 ? s.place + ' ' + (same.indexOf(s) + 1) : s.place;
}
/* ---------------------------------------------------------------------
   PIECES
   ------------------------------------------------------------------ */
function ic(name, cls) {
  return '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
}
var STAR_PATH = '<path d="M12 17.75l-6.17 3.24 1.18-6.87-5-4.87 6.9-1 3.09-6.25 3.09 6.25 6.9 1-5 4.87 1.18 6.87z" fill="currentColor"/>';
var STAR = '<svg class="star" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' + STAR_PATH + '</svg>';
var EDGE = { high: 'var(--high)', low: 'var(--bad)', mwc: 'var(--accent)', none: 'rgba(124,134,152,0.4)', unseen: 'transparent', unpredictable: 'transparent' };
var RANK = { high: 0, low: 1, none: 2, unseen: 3, unpredictable: 4 };
var HID_TAG = '<span class="hid-tag" title="Hidden from your list: the search, My Alerts and the day it\'s found still show it">' +
              ic('eye-off') + 'hidden</span>';

function order(a, b) {
  return (foundOf(b.name) ? 1 : 0) - (foundOf(a.name) ? 1 : 0) || rank(a) - rank(b) ||
         (b.odds == null ? -1 : b.odds) - (a.odds == null ? -1 : a.odds) || a.name.localeCompare(b.name);
}
function rank(b) { return b.band === 'mwc' ? RANK[b.chance] : RANK[b.band]; }
function foundOf(name) { return found.filter(function (f) { return f.boss === name; })[0] || null; }
function byName(name) { return bosses.filter(function (b) { return b.name === name; })[0]; }
function icon(creature) {
  return '<img class="bemo" src="' + (creature ? ICONS.creature : ICONS.boss) + '" alt="">';
}
function hideButton(b) {
  var label = b.hidden ? 'Show ' + b.name + ' on your list again' : 'Hide ' + b.name + ' from your list on this server';
  return '<button class="hbtn" type="button" data-hide data-key="' + esc(b.name) + '" title="' + esc(label) + '" aria-label="' + esc(label) + '">' + ic(b.hidden ? 'eye' : 'eye-off') + '</button>';
}

/* A chance is green from 20%, red from 8% and grey under that. */
function toneOf(b) {
  if (b.band !== 'high' && b.band !== 'low') return b.band;
  return b.odds >= 0.2 ? 'high' : b.odds >= 0.08 ? 'low' : 'none';
}
function edgeOf(b, f) { return f ? 'var(--gold)' : EDGE[toneOf(b)]; }
function chipOf(b) {
  if (b.odds === null) {
    return '<span class="pchip unseen" title="' + (b.band === 'unpredictable' ? 'No fixed spawn cycle to predict' : 'No kill on record yet') + '">—</span>';
  }
  return '<span class="pchip ' + toneOf(b) + '"' + (b.band === 'mwc' ? ' title="How often it turned up on a day its world change was on"' : '') + '>' + percent(b.odds) + '</span>';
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
  if (f && f.end === 'seen') return '<span class="st">' + ic('wind') + 'despawned</span>';
  if (f) return '<span class="st found">' + STAR + 'found ' + (f.end ? 'today' : time(f.at)) + '</span>';
  var l = b.looked[0];
  if (l) {
    return '<span class="st" title="' + esc('Last checked' + (l.place ? ' at ' + l.place : '') + ': ' + exact(l.at) + ' by ' + l.by) + '">' +
           ic('search') + (l.place ? esc(l.place) + ' ' : '') + esc(shortAgo(l.at)) + '</span>';
  }
  if (b.change) return '<span class="st">' + ic('world') + esc(b.change.text) + '</span>';
  var due = dueText(b);
  return due ? '<span class="st">' + due + '</span>' : '';
}

/* ---------------------------------------------------------------------
   THE OTHER LISTS
   ------------------------------------------------------------------ */
/* What a warden of each difficulty is worth in charm points. */
var CHARMS = { Trivial: 2, Easy: 5, Medium: 10, Hard: 15, Challenging: 30 };
var CREATURES = [
  ['Behemoth', 'Medium'], ['Blood Beast', 'Medium'], ['Burning Book', 'Hard'], ['Burster Spectre', 'Hard'], ['Choking Fear', 'Hard'],
  ['Cobra Assassin', 'Hard'], ['Cursed Book', 'Hard'], ['Cyclops', 'Easy'], ['Dark Torturer', 'Hard'], ['Death Blob', 'Medium'],
  ['Demon Skeleton', 'Medium'], ['Destroyer', 'Medium'], ['Dragon Lord', 'Medium'], ['Falcon Knight', 'Hard'], ['Flimsy Lost Soul', 'Hard'],
  ['Frost Dragon', 'Medium'], ['Ghoul', 'Easy'], ['Giant Spider', 'Medium'], ['Grim Reaper', 'Hard'], ['Guzzlemaw', 'Hard'], ['Harpy', 'Hard'],
  ['Hellflayer', 'Hard'], ['Hellhound', 'Hard'], ['Hydra', 'Medium'], ['Infernalist', 'Hard'], ['Juggernaut', 'Hard'], ['Lava Golem', 'Hard'],
  ['Lavafungus', 'Hard'], ['Lizard Chosen', 'Medium'], ['Medusa', 'Hard'], ['Minotaur Mage', 'Easy'], ['Mutated Rat', 'Medium'],
  ['Nightmare', 'Medium'], ['Orc Berserker', 'Medium'], ['Pirate Ghost', 'Easy'], ['Quara Raider', 'Hard'], ['Rotten Golem', 'Challenging'],
  ['Rotworm', 'Easy'], ['Serpent Spawn', 'Medium'], ['Silencer', 'Medium'], ['True Dawnfire Asura', 'Hard'], ['Undead Dragon', 'Hard'],
  ['Vampire Viscount', 'Medium'], ['Vexclaw', 'Hard'], ['Warlock', 'Medium'], ['Wasp', 'Trivial'], ['Weakened Frazzlemaw', 'Medium'],
  ['Werelioness', 'Hard']
];

/* [name, creature, where, times seen, group]: the first group's are named by their boss. */
var WITH_BOSS = 'Raids with a boss';
var RAIDS = [
  ['Ferumbras', 'Ferumbras', 'Vandura', 14, WITH_BOSS], ['The Pale Count', 'The Pale Count', 'Northern Darama', 13, WITH_BOSS],
  ['Orshabaal', 'Orshabaal', 'Edron', 19, WITH_BOSS], ['Morgaroth', 'Morgaroth', 'Vandura', 5, WITH_BOSS],
  ['Ghazbaran', 'Ghazbaran', 'Hrodmir', 4, WITH_BOSS], ['Zulazza the Corruptor', 'Zulazza the Corruptor', 'Zao', 9, WITH_BOSS],
  ["Dragon Lords in Thais Knight's Guild arena", 'Dragon Lord', 'Thais', 7, 'Thais'], ['Orcs in Thais', 'Orc Berserker', 'Thais', 16, 'Thais'],
  ['Wasps south of Thais', 'Wasp', 'Thais', 21, 'Thais'], ['Cyclops under Mount Sternum', 'Cyclops', 'Thais', 12, 'Thais'],
  ['Giant Spiders on Plains of Havoc', 'Giant Spider', 'Venore', 11, 'Venore'], ['Undead on Plains of Havoc', 'Ghoul', 'Venore', 8, 'Venore'],
  ['Monks and Warlocks near Edron', 'Warlock', 'Edron', 15, 'Edron'], ['Orc Berserkers in Edron orc cave', 'Orc Berserker', 'Edron', 10, 'Edron'],
  ['Serpent Spawns in Deeper Banuta', 'Serpent Spawn', 'Port Hope', 6, 'Port Hope']
];

var wants = {
  echo: ['Dragon Lord', 'Grim Reaper', 'Hydra', 'Rotten Golem', 'Vexclaw'],
  raids: ['Ferumbras', 'Orshabaal', 'Morgaroth', 'Ghazbaran', 'Giant Spiders on Plains of Havoc'],
  creature: ['Cobra Assassin', 'Falcon Knight', 'Werelioness'],
  boss: ['Ferumbras', 'Furyosa', 'Ocyakao', 'Omrafir', 'The Pale Count', 'Tyrn', 'Zushuka']
};

/* What is on right now. */
var WARDEN = { name: 'Dragon Lord', place: 'Dragonblaze Peaks', spot: { x: 33229, y: 31310, z: 5 }, by: B, note: 'north side, past the lava', ago: 3, left: 7, going: [[A, 2]] };
var RAID = { name: 'Giant Spiders on Plains of Havoc', sprite: 'Giant Spider', place: 'Plains of Havoc', spot: { x: 32803, y: 32294, z: 7 }, ago: 41 };
var IMMINENT = { area: 'Vandura', left: 43, could: ['Ferumbras', 'Morgaroth'] };

/* ---------------------------------------------------------------------
   THE PAGE
   ------------------------------------------------------------------ */
var TABS = [
  { k: 'bosses', name: 'Bosses', icon: 'nemesis.png', title: 'Bosses', world: true, ph: 'A boss', every: 'Every boss' },
  { k: 'echo', name: 'Wardens', icon: 'echowarden.gif', title: 'Echo Wardens', ph: 'A creature or place', every: 'Every warden', badge: 1 },
  { k: 'raids', name: 'Raids', emoji: '📢', title: 'Raids', world: true, ph: 'Find a raid, boss or place…', every: 'Every raid' },
  { k: 'creature', name: 'Boosted creature', icon: 'levelup.png', title: 'Boosted Creature', ph: 'Find a creature…', every: 'Every boosted creature', sep: true },
  { k: 'boss', name: 'Boosted boss', icon: 'archfoe.png', title: 'Boosted Boss', ph: 'Find a boss…', every: 'Every boosted boss' }
];

var el = {};
var tab = 'bosses', mine = {}, asked = {}, hard = {}, suggested = false, foldOpen = false, size = 2;
var opened = null;   // { name, spot }
var reply = null;    // { ok, message }, for the open boss
var zoom = 2, pan = { x: 0, y: 0 };
var going = false, started = Date.now();

function tabOf(k) { return TABS.filter(function (t) { return t.k === k; })[0]; }
function query() { return (asked[tab] || '').trim().toLowerCase(); }
function away(b) { return b.hidden && !foundOf(b.name); }
function upNow(b) { var f = foundOf(b.name); return !!f && !f.end; }
function minutes(n) { return n + (n === 1 ? ' minute' : ' minutes'); }

function glyph(on) { return '<span class="ab" aria-hidden="true">' + (on ? '🔔' : '🔕') + '</span>'; }
function bell(list, key, on, cls) {
  var label = list === 'bosses' ? (on ? 'Alert on for ' + key : 'A DM when ' + key + ' is found') : key;
  return '<button type="button" class="' + (cls || 'astar') + (on ? ' on' : '') + '" data-bell="' + list + '" data-key="' + esc(key) + '" aria-pressed="' + !!on +
         '" aria-label="' + esc(label) + '" title="' + esc(on ? 'On your list' : 'Not on your list') + '">' + glyph(on) + '</button>';
}
function emo(name) { return '<img class="mp-ico" src="' + EMOJI + name + '" alt="">'; }
function sprite(name) { return '<img class="art" src="' + creatureImg(name.replace(/ /g, '_')) + '" alt="" loading="lazy">'; }
function sec(head, body, cls) { return '<section class="bm-sec' + (cls ? ' ' + cls : '') + '">' + (head ? '<h4>' + head + '</h4>' : '') + body + '</section>'; }
function num(n) { return '<span class="mp-n">' + n + '</span>'; }
function mapOf(s) { return MAPS + s.x + '_' + s.y + '_' + s.z + '.webp'; }
function floorShort(z) { return z === 7 ? '0' : z < 7 ? '+' + (7 - z) : '−' + (z - 7); }
function floorName(z) { return z === 7 ? 'Ground floor' : 'Floor ' + floorShort(z); }

/* ---- Tiles ---- */
function tile(o) {
  return '<div class="tile' + (o.cls || '') + '"' + (o.open ? ' role="button" tabindex="0" data-open="' + esc(o.open) + '"' + (o.spot ? ' data-spot="' + o.spot + '"' : '') : '') +
      (o.edge ? ' style="--edge:' + o.edge + '"' : '') + (o.found ? ' data-found' : '') + '>' +
    '<div class="tt">' + (o.tag || '') + '<span class="t-acts">' + (o.hide || '') + o.bell + '</span></div>' +
    '<div class="tspr">' + sprite(o.sprite) + '</div>' +
    '<div class="tname" title="' + esc(o.name) + '">' + (o.icon || '') + '<span class="bname">' + esc(o.name) + '</span>' + (o.hid || '') + '</div>' +
    (o.line === undefined ? '' : '<div class="st-line">' + o.line + '</div>') +
  '</div>';
}
function grid(tiles) { return '<div class="tgrid">' + tiles.join('') + '</div>'; }

function bossTile(b, spot) {
  var f = foundOf(b.name);
  var quiet = !f && ['none', 'unseen', 'unpredictable'].indexOf(b.band) > -1;
  return tile({ name: b.name, sprite: b.sprite, open: b.name, spot: spot, found: !!f, edge: edgeOf(b, f), icon: icon(b.creature), tag: tagOf(b, f),
    cls: ' mg' + (quiet ? ' quiet' : '') + (b.hidden ? ' is-hidden' : ''), hide: hideButton(b), bell: bell('bosses', b.name, b.alert),
    hid: b.hidden ? HID_TAG : '', line: statusOf(b, f) });
}

/* The strip a live thing gets: who, over a piece of the map it is on. */
function ribbon(o) {
  return '<div class="tile rt-ribbon"' + (o.open ? ' role="button" tabindex="0" data-open="' + esc(o.open) + '"' : '') + '>' +
    '<div class="rt-who"><div class="tspr">' + (o.pic || sprite(o.sprite)) + '</div><div class="rt-tx">' + o.chip +
      '<div class="tname" title="' + esc(o.name) + '">' + (o.icon || '') + '<span class="bname">' + esc(o.name) + '</span></div>' +
      '<div class="st-line">' + o.line + '</div></div></div>' +
    (o.spot
      ? '<div class="rt-map"><span class="rt-ink" style="background-image:url(' + mapOf(o.spot) + ')"></span><i class="rt-at"></i>' +
        '<span class="rt-lab"><b>' + esc(o.place) + '</b><span title="' + floorName(o.spot.z) + '">' + floorShort(o.spot.z) + '</span></span></div>'
      : o.say) +
    (o.bell ? '<span class="t-acts rt-bell">' + o.bell + '</span>' : '') + '</div>';
}

/* ---- Bosses ---- */
function foundPart(live) {
  var strips = live.map(function (b) {
    var f = foundOf(b.name), s = b.spots[0];
    return ribbon({ name: b.name, sprite: b.sprite, open: b.name, icon: icon(b.creature), spot: s, place: s.place || s.area,
      chip: '<span class="st found">' + STAR + time(f.at) + '</span>', line: '<span class="st">' + byLine(f, esc(f.by || '')) + '</span>',
      bell: bell('bosses', b.name, b.alert) });
  });
  if (live.length > 1) return sec(STAR + 'Found today' + num(live.length), '<div class="rt-live">' + strips.join('') + '</div>', 'rt-now');
  var b = live[0], f = foundOf(b.name);
  return sec(STAR + 'Found today' + num(1),
    '<div class="ln-a">' + strips[0] +
      '<div class="ln-rep"><div class="ln-top"><span class="ln-state">' + STAR + 'Found ' + time(f.at) + '</span><span class="ln-by">' + byLine(f, '<b>' + esc(f.by || '') + '</b>') + '</span></div>' +
        '<ol class="ln-lines"><li>' + ic('skull') + 'Last kill <b>' + esc(killedAgo(b.seen)) + '</b></li></ol>' +
        '<div class="ln-acts">' + reportButtons(b, f) + '</div></div></div>', 'rt-now');
}
function byLine(f, who) { return f.by ? 'by ' + ic('brand-discord', 'lr-dc') + who : ''; }

function reportButtons(b, f) {
  var k = ' data-key="' + esc(b.name) + '"';
  if (!f) {
    return '<button class="cbtn" type="button" data-check' + k + '>' + ic('search') + 'Not there</button>' +
           '<button class="cbtn found" type="button" data-up' + k + '>' + ic('speakerphone') + 'Boss found</button>';
  }
  var off = f.end ? ' disabled' : '';
  return '<button class="cbtn' + (f.end === 'seen' ? ' done' : '') + '" type="button" data-end="seen"' + k + off + '>' + ic('wind') + 'Despawned</button>' +
         '<button class="cbtn found' + (f.end === 'killed' ? ' done' : '') + '" type="button" data-end="killed"' + k + off + '>' + ic('skull') + 'Boss killed</button>';
}

function bossList(q) {
  var only = mine.bosses;
  var list = bosses.filter(function (b) {
    return (q ? (b.name + ' ' + b.category).toLowerCase().indexOf(q) > -1 : !upNow(b)) && (!only || b.alert);
  });
  var kept = list.filter(function (b) { return !away(b); }).sort(order), hidden = list.filter(away).sort(order);
  var live = q ? [] : bosses.filter(upNow);
  var html = live.length ? foundPart(live) : '';
  if (suggested) {
    var showing = {};
    kept.forEach(function (b) { showing[b.name] = b; });
    html += EFFICIENT.map(function (a) {
      var entries = a.entries.filter(function (e) { return showing[e[0]]; });
      if (!entries.length) return '';
      var up = entries.reduce(function (t, e) { return t + e[3]; }, 0);
      return sec(esc(a.area) + num((up < 0.05 ? '&lt; 0.1' : '≈ ' + up.toFixed(1)) + ' likely up'),
        grid(entries.map(function (e) { return bossTile(showing[e[0]], e[1]); })));
    }).join('');
  } else if (kept.length) {
    html += sec('', grid(kept.map(function (b) { return bossTile(b); })));
  }
  if (hidden.length) {
    var open = foldOpen || !!q || only;
    html += sec('<button type="button" class="mp-fold" data-fold aria-expanded="' + !!open + '">' + ic('eye-off') + 'Hidden' + num(hidden.length) + ic('chevron-down', 'chev') + '</button>',
      open ? grid(hidden.map(function (b) { return bossTile(b); })) : '');
  }
  if (!html) html = none(q ? 'Nothing matches “' + esc(asked.bosses.trim()) + '”.' : suggested ? (only ? 'None of your alerts has a chance today.' : 'No boss has a chance today.')
    : 'You have no alerts yet. Press the 🔕 beside a boss to be sent a DM when it is reported as found.');
  var awaiting = bosses.filter(function (b) { return b.band === 'unseen'; }).length;
  return html + '<div class="foot2">' + awaiting + ' boss' + (awaiting === 1 ? ' is' : 'es are') + ' not predicted yet: no kill of them on record on ' + WORLD + '.</div>';
}
function none(text) { return '<div class="db-empty">' + text + '</div>'; }

/* ---- Wardens, raids and the boosted lists ---- */
function itemsOf(k) {
  if (k === 'raids') return RAIDS.map(function (r) { return { name: r[0], sprite: r[1], find: r.slice(0, 3).join(' '), tag: r[3] + '×', group: r[4], line: r[4] === WITH_BOSS ? undefined : esc(r[2]) }; });
  if (k === 'boss') return bosses.map(function (b) { return { name: b.name, sprite: b.sprite, find: b.name }; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
  return CREATURES.map(function (c) {
    return { name: c[0], sprite: c[0], find: c[0], hard: c[1],
      line: c[1] + (k === 'echo' ? ' <span class="cp"><img src="' + EMOJI + 'charm.png" alt="charm points">' + CHARMS[c[1]] + '</span>' : '') };
  });
}
function wanted(k, name) { return wants[k].indexOf(name) > -1; }

function pickList(k, q) {
  var items = itemsOf(k).filter(function (i) {
    return i.find.toLowerCase().indexOf(q) > -1 && (!mine[k] || wanted(k, i.name)) && (!hard[k] || i.hard === hard[k]) && !(k === 'echo' && !q && i.name === WARDEN.name);
  });
  var groups = [], by = {};
  items.forEach(function (i) {
    var g = i.group || '';
    if (!by[g]) { by[g] = []; groups.push(g); }
    by[g].push(tile({ name: i.name, sprite: i.sprite, tag: i.tag ? '<span class="lvl">' + i.tag + '</span>' : '', line: i.line === undefined ? undefined : '<span class="lvl">' + i.line + '</span>',
      cls: k !== 'echo' && !wanted(k, i.name) ? ' off' : '', bell: bell(k, i.name, wanted(k, i.name)) }));
  });
  var top = q || mine[k] ? '' : k === 'echo' ? wardenPart() : k === 'raids' ? raidPart() : '';
  return top + (groups.length ? groups.map(function (g) {
    var on = items.filter(function (i) { return (i.group || '') === g && wanted(k, i.name); }).length;
    return sec(g ? glyph(on) + esc(g) + '<span class="mp-of">' + on + ' of ' + by[g].length + '</span>' : '', grid(by[g]));
  }).join('') : none('Nothing matches.'));
}

function wardenPart() {
  var w = WARDEN, since = Math.round((Date.now() - started) / MIN), left = Math.max(1, w.left - since);
  var people = w.going.map(function (g) { return [esc(g[0]), 'is on the way', g[1] + since + 'm ago']; });
  if (going) people.push(['You', 'are on the way', 'just now']);
  var strip = ribbon({ name: w.name, sprite: w.name, spot: w.spot, place: w.place, chip: '<span class="bm-ago">' + ic('hourglass') + left + 'm</span>',
    line: '<span class="lvl">Medium <span class="cp"><img src="' + EMOJI + 'charm.png" alt="charm points">10</span></span>' });
  return sec(ic('speakerphone') + 'Reported now<span class="lr-end">' + bell('echo', w.name, wanted('echo', w.name)) + '</span>',
    '<div class="ln-a">' + strip +
      '<div class="lr"><div class="lr-top"><div class="lr-head"><span class="lr-place">' + ic('map-pin') + '<b>' + esc(w.place) + '</b></span><span class="lr-fl">' + floorName(w.spot.z) + '</span></div>' +
        '<p class="lr-by"><span>Reported by ' + ic('brand-discord', 'lr-dc') + '<b>' + esc(w.by) + '</b></span><time>' + (w.ago + since) + 'm ago</time></p></div>' +
        '<p class="lr-lead">' + esc(w.note) + '</p>' +
        '<ol class="lr-tl">' + people.map(function (p) { return '<li><span class="lr-dot">🏃</span><span class="lr-tx"><b>' + p[0] + '</b> ' + p[1] + '</span><time>' + p[2] + '</time></li>'; }).join('') + '</ol>' +
        '<div class="lr-acts"><button type="button" class="lr-b" data-go' + (going ? ' disabled' : '') + '><span aria-hidden="true">🏃</span>' + (going ? 'On your way' : 'On my way') + '</button></div></div></div>', 'rt-now');
}

function raidPart() {
  var since = Math.round((Date.now() - started) / MIN);
  return sec('<span class="uemo">📢</span>Now on ' + WORLD + num(2), '<div class="rt-live">' +
    ribbon({ name: RAID.name, sprite: RAID.sprite, spot: RAID.spot, place: RAID.place, chip: '<span class="rt-stage">Raid started</span>',
      line: '<span class="lvl">started ' + minutes(RAID.ago + since) + ' ago</span>', bell: bell('raids', RAID.name, wanted('raids', RAID.name)) }) +
    ribbon({ name: IMMINENT.area, pic: '<span class="rt-emo">📢</span>', chip: '<span class="rt-stage">Imminent raid</span>',
      line: '<span class="lvl">subarea in ' + minutes(Math.max(1, IMMINENT.left - since)) + '</span>',
      say: '<span class="rt-could"><span>Could be</span><span>' + IMMINENT.could.map(function (n) { return '<span title="' + n + '"><img src="' + creatureImg(n) + '" alt="' + n + '"></span>'; }).join('') + '</span></span>' }) +
    '</div>', 'rt-now');
}

/* ---- The head ---- */
function onCount(k) { return k === 'bosses' ? bosses.filter(function (b) { return b.alert; }).length : wants[k].length; }
function allCount(k) { return k === 'bosses' ? bosses.length : itemsOf(k).length; }

function head() {
  var t = tabOf(tab), all = allCount(tab), on = onCount(tab), every = on === all;
  var seg = function (v, inner) { return '<button type="button" data-show="' + v + '" aria-pressed="' + (!!mine[tab] === (v === 'mine')) + '">' + inner + '</button>'; };
  var levels = tab === 'echo' || tab === 'creature'
    ? '<label class="fbtn fsel">Difficulty <b>' + (hard[tab] || 'Any') + '</b>' + ic('chevron-down') + '<select data-hard aria-label="Difficulty">' +
        [''].concat(Object.keys(CHARMS)).map(function (d) { return '<option value="' + d + '"' + ((hard[tab] || '') === d ? ' selected' : '') + '>' + (d || 'Any') + '</option>'; }).join('') + '</select></label>'
    : '';
  return '<span class="pt-title">' + (t.icon ? emo(t.icon) : '<span class="uemo">' + t.emoji + '</span>') + t.title + (t.world ? '<span class="on-w"> on ' + WORLD + '</span>' : '') + '</span>' +
    '<span class="pt-lead"><span class="seg2" role="group" aria-label="Show">' + seg('all', 'All <span class="n">' + all + '</span>') +
      seg('mine', '🔔 <span class="lb">My Alerts </span><span class="n">' + on + '</span>') + '</span>' +
      (tab === 'bosses' ? '<button type="button" class="fbtn suggest" data-suggest aria-pressed="' + suggested + '" title="The bosses worth a look today, under the area you travel to">' + ic('route') + 'Suggested Checks</button>' : levels) + '</span>' +
    '<span class="pt-end"><span class="tsize"><button type="button" data-step="-1" aria-label="Smaller" title="Smaller">' + ic('list-details') + '</button>' +
      '<input type="range" min="0" max="3" step="1" value="' + size + '" data-size aria-label="Layout" style="--t:' + size / 3 + '">' +
      '<button type="button" data-step="1" aria-label="Bigger" title="Bigger">' + ic('layout-grid') + '</button></span>' +
      '<button type="button" class="fbtn every' + (every ? ' on' : '') + '" data-every aria-pressed="' + every + '" aria-label="' + t.every + '">' + glyph(every) + '<span class="lb">' + t.every + '</span></button></span>';
}

/* ---- A boss, opened: its card beside its map ---- */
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
  return '<section class="card-stats" aria-label="' + esc(b.name) + ', from TibiaWiki">' +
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

function card(b) {
  var f = foundOf(b.name);
  var said = statusOf(b, f) || '<span class="st">' + (b.seen != null ? 'killed ' + esc(killedAgo(b.seen)) : 'No kill on record') + '</span>';
  return '<div class="mp-card"><div class="mp-hero"><span class="mp-stage">' + sprite(b.sprite) + '</span>' +
      '<div class="mp-hero-t">' + tagOf(b, f) + '<h3>' + esc(b.name) + '</h3>' + said + '</div>' + bell('bosses', b.name, b.alert) + '</div>' +
    sec(ic('map-pin') + 'Where' + num(b.spots.length), b.spots.map(function (s, n) {
      return '<button type="button" class="mp-row' + (b.spots.length > 1 && n === opened.spot ? ' on' : '') + '" data-place="' + n + '"><span class="bm-tx"><b>' + esc(spotName(b, s, n)) + '</b>' +
        '<span class="bm-sub">' + (s.place && s.area !== s.place ? esc(s.area) + ', ' : '') + floorName(s.z) + '</span></span>' + ic('chevron-right', 'chev') + '</button>';
    }).join('')) +
    bossInfo(b) +
    '<div class="mp-foot">' + (reply ? '<div class="f-status" role="status">' + ic('circle-check') + '<span>' + esc(reply) + '</span></div>' : '') +
      '<div class="f-bottom"><button class="cbtn" type="button" data-back>⤶ Back</button><span class="f-btns">' + reportButtons(b, f) + '</span></div></div></div>';
}

function drawMap(b) {
  var f = foundOf(b.name), s = b.spots[opened.spot];
  el.map.classList.toggle('sea', s.z === 7);
  el.map.innerHTML = '<div class="tm-layer"><img src="' + mapOf(s) + '" alt="The map around ' + esc(b.name) + '\'s spot" draggable="false">' +
      '<span class="tm-here">' + sprite(b.sprite) + tagOf(b, f) + '</span></div>' +
    '<span class="tm-pill tm-zoom"><button type="button" data-zoom="1" aria-label="Zoom in">' + ic('plus') + '</button><button type="button" data-zoom="-1" aria-label="Zoom out">' + ic('minus') + '</button></span>' +
    '<a class="tm-pill tm-link" href="https://tibiamaps.io/map#' + s.x + ',' + s.y + ',' + s.z + ':2" target="_blank" rel="noopener">TibiaMaps ' + ic('external-link') + '</a>' +
    '<span class="tm-pill tm-floor" title="' + floorName(s.z) + '">' + floorShort(s.z) + '</span>';
  place();
}
/* The still is 440 by 376 squares around the spot, and is never dragged past its own edge. */
function place() {
  var layer = el.map.querySelector('.tm-layer');
  if (!layer) return;
  var w = 440 * zoom, h = 376 * zoom, mx = Math.max(0, (w - el.map.clientWidth) / 2), my = Math.max(0, (h - el.map.clientHeight) / 2);
  pan.x = Math.max(-mx, Math.min(mx, pan.x));
  pan.y = Math.max(-my, Math.min(my, pan.y));
  layer.style.cssText = 'width:' + w + 'px;height:' + h + 'px;transform:translate(calc(-50% + ' + Math.round(pan.x) + 'px), calc(-50% + ' + Math.round(pan.y) + 'px))';
  el.map.querySelector('[data-zoom="1"]').disabled = zoom === 6;
  el.map.querySelector('[data-zoom="-1"]').disabled = zoom === 2;
}

/* ---- Drawing ---- */
function rail() {
  el.rail.innerHTML = TABS.map(function (t) {
    return (t.sep ? '<hr class="mp-sep">' : '') + '<button type="button" class="mp-tab' + (t.k === tab ? ' on' : '') + '" data-tab="' + t.k + '" aria-pressed="' + (t.k === tab) + '" title="' + t.title + '">' +
      (t.icon ? emo(t.icon) : '<span class="uemo">' + t.emoji + '</span>') + '<span>' + t.name + '</span>' +
      (t.badge ? '<b class="mp-badge" title="Reported in the last ten minutes">' + t.badge + '</b>' : '') + '</button>';
  }).join('');
}

function render() {
  var b = opened && byName(opened.name);
  el.mp.classList.toggle('open', !!b);
  el.db.classList.toggle('boss-open', !!b);
  if (b) {
    var was = el.side.querySelector('.mp-card'), at = was ? was.scrollTop : 0;
    el.side.innerHTML = card(b);
    el.side.querySelector('.mp-card').scrollTop = at;
    drawMap(b);
  } else {
    var list = el.side.querySelector('.mp-list'), top = list && list.dataset.tab === tab ? list.scrollTop : 0, q = query();
    el.side.innerHTML = '<div class="db-panel-title shead">' + head() + '</div><div class="mp-list" data-tab="' + tab + '">' + (tab === 'bosses' ? bossList(q) : pickList(tab, q)) + '</div>';
    el.side.querySelector('.mp-list').scrollTop = top;
    el.map.innerHTML = '';
  }
  fitAll();
}

/* A whole number of device pixels to a sprite pixel, so the creatures keep
   their real sizes beside each other and stay hard-edged. */
function fitArt(img) {
  var w = img.naturalWidth, h = img.naturalHeight;
  if (!w || !h) return;
  var dpr = window.devicePixelRatio || 1;
  var times = img.closest('.mp-stage, .tm-here') || size < 2 ? 1 : size;
  var n = Math.max(1, Math.round(times * dpr));
  img.style.width = (w * n / dpr) + 'px';
  img.style.height = (h * n / dpr) + 'px';
  img.classList.add('fit');
}
function fitAll() {
  el.mp.querySelectorAll('img.art').forEach(function (img) { if (img.complete && img.naturalWidth) fitArt(img); });
}

function setSize(n) {
  size = Math.max(0, Math.min(3, n));
  el.mp.dataset.size = size;
  var slider = el.side.querySelector('input[data-size]');
  if (slider) { slider.value = size; slider.style.setProperty('--t', size / 3); }
  fitAll();
}

function openBoss(name, spot, from) {
  opened = { name: name, spot: +spot || 0 };
  reply = null;
  zoom = 2; pan = { x: 0, y: 0 };
  el.kept = el.side.querySelector('.mp-list').scrollTop;
  render();
  el.side.querySelector('[data-back]').focus({ preventScroll: true });
}
function closeBoss() {
  if (!opened) return;
  var name = opened.name;
  opened = null;
  render();
  el.side.querySelector('.mp-list').scrollTop = el.kept || 0;
  var to = el.side.querySelector('[data-open="' + name + '"]');
  if (to) to.focus({ preventScroll: true });
}

function goTab(k) {
  tab = k;
  opened = null;
  el.filter.value = asked[k] || '';
  el.filter.placeholder = tabOf(k).ph;
  el.filter.setAttribute('aria-label', tabOf(k).ph.replace('…', ''));
  rail();
  render();
}

/* ---------------------------------------------------------------------
   ACTIONS
   ------------------------------------------------------------------ */
function press(button) {
  var d = button.dataset, b = d.key && byName(d.key);
  if (d.tab) { goTab(d.tab); el.rail.querySelector('.on').focus({ preventScroll: true }); return; }
  if (d.back !== undefined) { closeBoss(); return; }
  if (d.step) { setSize(size + +d.step); return; }
  if (d.zoom) { zoom = Math.max(2, Math.min(6, zoom + +d.zoom)); place(); return; }
  if (d.bell === 'bosses') {
    b.alert = !b.alert;
    reply = b.alert ? 'Alert on: you\'ll get a DM when ' + b.name + ' is reported as found.' : 'Alert off for ' + b.name + '.';
  } else if (d.bell) {
    var at = wants[d.bell].indexOf(d.key);
    if (at > -1) wants[d.bell].splice(at, 1); else wants[d.bell].push(d.key);
  } else if (d.every !== undefined) {
    var on = d.every !== undefined && button.getAttribute('aria-pressed') !== 'true';
    if (tab === 'bosses') bosses.forEach(function (x) { x.alert = on; });
    else wants[tab] = on ? itemsOf(tab).map(function (i) { return i.name; }) : [];
  } else if (d.show) {
    mine[tab] = d.show === 'mine';
  } else if (d.suggest !== undefined) {
    suggested = !suggested;
  } else if (d.fold !== undefined) {
    foldOpen = !foldOpen;
  } else if (d.hide !== undefined) {
    b.hidden = !b.hidden;
  } else if (d.go !== undefined) {
    going = true;
  } else if (d.place) {
    opened.spot = +d.place;
    pan = { x: 0, y: 0 };
  } else if (d.check !== undefined) {
    var place = opened && b.places.length ? b.spots[opened.spot].place : null;
    b.looked.unshift({ at: Date.now(), by: 'you', place: place });
    reply = 'Noted: ' + b.name + ' ' + (place ? 'at ' + place + ' ' : '') + 'wasn\'t there.';
  } else if (d.up !== undefined) {
    found.unshift({ boss: b.name, at: Date.now(), by: 'you' });
    reply = b.name + ' reported as found. Everyone with an alert for it is being told.';
  } else if (d.end) {
    foundOf(b.name).end = d.end;
    reply = b.name + ' marked ' + (d.end === 'killed' ? 'killed.' : 'despawned.');
  } else {
    return;
  }
  render();
  refocus(d);
}

/* Every press redraws what it was pressed in, the button with it: this
   puts the keyboard back on the same button in the new drawing. */
function refocus(d) {
  var to = null;
  Object.keys(d).some(function (k) {
    var attr = 'data-' + k;
    to = Array.prototype.filter.call(el.side.querySelectorAll('[' + attr + ']'), function (x) {
      return Object.keys(d).every(function (j) { return x.dataset[j] === d[j]; });
    })[0];
    return !!to;
  });
  if (!to || to.disabled) to = el.side.querySelector('[data-back]') || el.side.querySelector('[data-show]');
  if (to) to.focus({ preventScroll: true });
}

/* ---------------------------------------------------------------------
   WIRING
   ------------------------------------------------------------------ */
function start() {
  el.db = document.getElementById('db');
  el.mp = document.getElementById('db-alerts');
  if (!el.db || !el.mp) return;
  el.rail = document.getElementById('db-rail');
  el.side = document.getElementById('db-side');
  el.map = document.getElementById('db-map');
  el.filter = document.getElementById('db-afilter');

  init();

  /* load doesn't bubble, so the page listens while capturing; a sprite is
     hidden until it has been sized. */
  el.mp.addEventListener('load', function (ev) {
    if (ev.target.classList && ev.target.classList.contains('art')) fitArt(ev.target);
  }, true);

  el.mp.addEventListener('click', function (ev) {
    var button = ev.target.closest('button');
    if (button) { press(button); return; }
    var card = ev.target.closest('[data-open]');
    if (card) openBoss(card.dataset.open, card.dataset.spot);
  });
  el.mp.addEventListener('keydown', function (ev) {
    if (ev.target.dataset && ev.target.dataset.open && (ev.key === 'Enter' || ev.key === ' ')) {
      ev.preventDefault();
      openBoss(ev.target.dataset.open, ev.target.dataset.spot);
    }
  });
  el.mp.addEventListener('input', function (ev) {
    if (ev.target.dataset.size !== undefined) setSize(+ev.target.value);
  });
  el.mp.addEventListener('change', function (ev) {
    if (ev.target.dataset.hard !== undefined) { hard[tab] = ev.target.value; render(); }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && opened && el.db.contains(document.activeElement)) closeBoss();
  });
  el.filter.addEventListener('input', function () { asked[tab] = el.filter.value; render(); });

  var held = null;
  el.map.addEventListener('pointerdown', function (ev) {
    if (ev.target.closest('.tm-pill')) return;
    held = { x: ev.clientX - pan.x, y: ev.clientY - pan.y };
    el.map.setPointerCapture(ev.pointerId);
  });
  el.map.addEventListener('pointermove', function (ev) {
    if (!held) return;
    pan = { x: ev.clientX - held.x, y: ev.clientY - held.y };
    place();
  });
  ['pointerup', 'pointercancel'].forEach(function (k) { el.map.addEventListener(k, function () { held = null; }); });

  /* A tab back onto this page redraws it, so "20 minutes ago" is still
     true; so does a minute passing while it is the page on screen. */
  el.db.querySelectorAll('.db-tabs [data-page]').forEach(function (b) {
    b.addEventListener('click', function () { if (b.dataset.page === 'alerts') render(); });
  });
  setInterval(function () {
    if (el.db.dataset.page === 'alerts' && document.visibilityState === 'visible' && !el.mp.contains(document.activeElement)) render();
  }, 60000);

  setSize(size);
  goTab(tab);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
})();
