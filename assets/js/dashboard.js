/* =====================================================================
   The respawn dashboard, as the bot serves it at /dashboard.

   Ported from tibia-bot/src/main/resources/web/board.html.

   Display only. Every button here is a button the real page has, doing
   nothing — claiming and booking need a booking model behind them, and
   the round trip is already proved in #spawns above. The board is still
   READ from the shared SpawnState, so a claim made in Discord shows here.

   Where the two surfaces disagree is the point: Discord forum tags can
   only say Free or Claimed, so a spawn booked for tonight is tagged Free
   up there with the booking relegated to a field. Down here it is a blue
   card, and the week says exactly which evening it is.
   ===================================================================== */
(function () {
'use strict';

var D = window.VBDemo;
if (!D) return;

var SpawnState = D.SpawnState, SPAWNS = D.SPAWNS;
var creatureImg = D.creatureImg, clockTime = D.clockTime, esc = D.esc;

var DOT = '·';

/* The Discord mark, verbatim from board.html. A claimant is a Discord
   account rather than a Tibia character, and on a board where every other
   name is a character that distinction has to be visible. Filled with the
   claimant colour rather than currentColor: the mark sits outside the
   name plate, where currentColor is the muted grey of the line. */
var DISCORD_MARK = '<svg class="d-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>';

var el = {}, filter = '', open = null, drawn = null, timer = null, view = 'cards';

/* board.js shownSpawns: hunted first by when it ends, then booked by when
   it starts, then free by how recently anyone was on it. */
function tier(row) {
  if (row.state === 'claimed') return 0;
  return row.state === 'free' ? 2 : 1;
}

function shown() {
  var words = filter.toLowerCase().split(/\s+/).filter(Boolean);
  var list = SPAWNS.filter(function (s) {
    var hay = (s.code + ' ' + s.name + ' ' + s.creature.replace(/_/g, ' ')).toLowerCase();
    return words.every(function (w) { return hay.indexOf(w) > -1; });
  });
  return list.slice().sort(function (a, b) {
    var ra = SpawnState.get(a.code), rb = SpawnState.get(b.code);
    var ta = tier(ra), tb = tier(rb);
    if (ta !== tb) return ta - tb;
    if (ta === 0) return ra.left - rb.left;
    if (ta === 1) return ra.start - rb.start;
    return (ra.idle == null ? Infinity : ra.idle) - (rb.idle == null ? Infinity : rb.idle);
  });
}

function fmtDur(mins) {
  if (mins < 1) return 'now';
  if (mins < 60) return mins + 'm';
  var h = Math.floor(mins / 60), m = mins % 60;
  return h + 'h' + (m ? ' ' + m + 'm' : '');
}

/* board.js FADE: a card dims and greys the longer nobody has been on it. */
var FADE = [
  { maxHours: 1,        opacity: 1.00, drain: 0.00 },
  { maxHours: 24,       opacity: 0.88, drain: 0.15 },
  { maxHours: 72,       opacity: 0.68, drain: 0.40 },
  { maxHours: 168,      opacity: 0.50, drain: 0.65 },
  { maxHours: 720,      opacity: 0.34, drain: 0.85 },
  { maxHours: Infinity, opacity: 0.20, drain: 1.00 }
];
function fadeFor(row) {
  if (row.state === 'claimed') return FADE[0];
  var hours = row.idle == null ? Infinity : row.idle / 60;
  for (var i = 0; i < FADE.length - 1; i++) if (hours < FADE[i].maxHours) return FADE[i];
  return FADE[FADE.length - 1];
}

function atName(row) {
  return DISCORD_MARK + '<b class="at-name">@' + esc(row.who) + '</b>';
}

var TICK = '<svg class="ic tick" aria-hidden="true"><use href="#i-check"/></svg>';
var HOURGLASS = '<svg class="ic hg" aria-hidden="true"><use href="#i-hourglass"/></svg>';

/* board.js STATE_TEXT. */
function stateLine(row) {
  if (row.state === 'free') return 'free';
  if (row.state === 'claimed') {
    return atName(row) + ' ' + HOURGLASS + fmtDur(Math.round(row.left / 60)) + ' left';
  }
  if (row.state === 'confirmed') return atName(row) + ' ' + TICK + 'confirmed ' + DOT + ' ' + clockTime(row.start);
  return atName(row) + ' booked ' + DOT + ' ' + clockTime(row.start);
}

function barHTML(row, cls) {
  var done = Math.min(1, Math.max(0, 1 - row.left / Math.max(1, row.mins * 60)));
  return '<span class="' + (cls || 'card-bar') + '"><span style="width:' + (done * 100).toFixed(1) + '%"></span></span>';
}
/* The minimap about a spawn, a pixel to a square, the spawn at its middle. */
function mapURL(code) { return 'url(assets/img/demo/spawnmaps/' + code + '.webp)'; }

/* Where the art sits in its 64px picture: how far its middle is from the
   picture's, across and down, how tall it is, and the gap on its right. The
   bot's own pictures are cut to the art. */
var ART = {
  Pirate_Ghost: [0, -11.5, 29, 10], Flimsy_Lost_Soul: [0, -0.5, 53, 6], Grim_Reaper: [0, 0, 40, 3], Dark_Torturer: [0.5, -6.5, 51, 5],
  Undead_Dragon: [0, -2, 60, 0], Quara_Raider: [0, -0.5, 59, 7], Hellhound: [-1.5, 0, 64, 0], Harpy: [0, -0.5, 51, 7],
  Vampire_Viscount: [0.5, -12.5, 39, 12], Infernalist: [0.5, -9.5, 45, 14], Lavafungus: [0, 3, 50, 5], Rotten_Golem: [-3.5, -1.5, 61, 0],
  Burning_Book: [0, 0, 64, 6], Behemoth: [-2, -1, 62, 0], Juggernaut: [0, 0, 64, 0], Nightmare: [0, 0, 44, 11],
  Dragon_Lord: [0, 0, 64, 0], Burster_Spectre: [-4.5, 0.5, 63, 2], Vexclaw: [1.5, -3.5, 57, 3], Hellflayer: [-0.5, 2, 60, 1],
  Werelioness: [0.5, -11.5, 39, 15], Demon_Skeleton: [0.5, 0, 34, 16], Choking_Fear: [-4, -8.5, 47, 0], Cobra_Assassin: [0, -14.5, 33, 15],
  Serpent_Spawn: [0, -3, 58, 12], Medusa: [0.5, -3.5, 55, 4], Giant_Spider: [0.5, 0, 61, 1], True_Dawnfire_Asura: [0, 0, 48, 11],
  Hydra: [-2, 0.5, 63, 0], Frost_Dragon: [-1, 0, 64, 0], Falcon_Knight: [0, -14.5, 33, 13], Silencer: [0, -5.5, 53, 9]
};
function spriteHTML(s) {
  var art = ART[s.creature] || [0, 0, 64, 0];
  return '<img class="sprite" src="' + creatureImg(s.creature) + '" alt="" style="--gap:' + art[3] + ';--ny:' + art[1] + '">';
}

function cardHTML(s) {
  var row = SpawnState.get(s.code);
  var live = row.state === 'claimed';
  var fade = fadeFor(row);
  /* A taken spawn's card has its map down the right, its creature over it. */
  var mapped = row.state !== 'free';
  return '<button class="db-card' + (mapped ? ' mapped' : '') + '" type="button" data-code="' + s.code + '" title="' + esc(s.code + ' — ' + s.name + ' · ' + s.region) +
           '" style="opacity:' + fade.opacity + ';--drain:' + fade.drain + ';--edge:var(--st-' + row.state + ')">' +
           (mapped ? '<span class="card-map" style="background-image:' + mapURL(s.code) + '"></span>' : '') +
           spriteHTML(s) +
           '<div class="body">' +
             '<div class="top">' +
               '<span class="code-chip' + (live ? ' live' : '') + '">' + esc(s.code) + '</span>' +
               '<span class="spawn-name">' + esc(s.name) + '</span>' +
             '</div>' +
             '<div class="card-state">' +
               '<span class="dot ' + row.state + '"></span>' +
               '<span class="who' + (row.state === 'free' ? ' free' : '') + '">' + stateLine(row) + '</span>' +
               '<span class="queue">' + (row.queue ? '+' + row.queue + ' queued' : '') + '</span>' +
             '</div>' +
             (live ? barHTML(row) : '') +
           '</div>' +
         '</button>';
}

function agoText(row) {
  if (row.state === 'claimed') return 'now';
  if (row.idle == null) return '—';
  var m = row.idle;
  return m < 60 ? m + 'm ago' : m < 2880 ? Math.round(m / 60) + 'h ago' : Math.round(m / 1440) + 'd ago';
}

function rowHTML(s) {
  var row = SpawnState.get(s.code);
  var live = row.state === 'claimed';
  var fade = fadeFor(row);
  return '<tr tabindex="0" data-code="' + s.code + '" style="opacity:' + fade.opacity + ';--drain:' + fade.drain + ';--edge:var(--st-' + row.state + ')">' +
           '<td class="scell">' + spriteHTML(s) +
             '<div class="sline"><span class="code-chip' + (live ? ' live' : '') + '">' + esc(s.code) + '</span>' +
             '<span class="spawn-name">' + esc(s.name) + '</span></div></td>' +
           '<td class="city">' + esc(s.region) + '</td>' +
           '<td><div class="rstate"><span class="dot ' + row.state + '"></span>' +
             '<span class="who' + (row.state === 'free' ? ' free' : '') + '">' + stateLine(row) + '</span></div>' +
             (live ? barHTML(row) : '') + '</td>' +
           '<td class="r"><span class="queue">' + (row.queue ? '+' + row.queue : '') + '</span></td>' +
           '<td class="ago"><span class="seen">' + agoText(row) + '</span></td>' +
         '</tr>';
}

function render() {
  var list = shown();
  var none = 'No spawns match that filter.';
  el.cards.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="db-empty">' + none + '</div>';
  el.rows.innerHTML = list.length ? list.map(rowHTML).join('') : '<tr><td class="db-empty" colspan="5">' + none + '</td></tr>';
  el.sub.textContent = ' · ' + SPAWNS.length + ' spawns';
  if (open) renderWindow();
}

/* =====================================================================
   THE WEEK
   ===================================================================== */

/* Monday-first, and indexed the way board.html indexes it:
   DAY_NAMES[(getDay()+6)%7]. The first column is today, not Monday. */
var DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function pad(n) { return String(n).length < 2 ? '0' + n : String(n); }

/* Midnight and noon are 12, not 0 — "0am" is not a time anybody writes. */
function twelveHour(h) { return (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? 'am' : 'pm'); }

/* An hour-with-fraction as a clock reads it, wrapping past midnight. */
function hhmm(hours) {
  var total = Math.round(hours * 60) % 1440;
  return pad(Math.floor(total / 60)) + ':' + pad(total % 60);
}

/* Tibia's server save: 10:00 in Berlin, wherever the reader happens to
   be. Drawn where that instant actually falls on their own day, because a
   booking either side of it is a different night — and a fixed 10:00 on a
   local axis is simply the wrong line for everyone outside one timezone. */
var SERVER_TZ = 'Europe/Berlin';
var SERVER_SAVE_HOUR = 10;

/* How far ahead of UTC the server's clock is at a given instant, which
   changes twice a year. Read out of Intl rather than assumed, so the line
   moves with Berlin's own daylight saving rather than with a constant. */
function serverOffsetMinutes(date) {
  var parts = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone: SERVER_TZ, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(date).forEach(function (x) { parts[x.type] = x.value; });
  var asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day,
                       +parts.hour % 24, +parts.minute, +parts.second);
  return (asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000;
}

/* The instant at which the server's clock reads this wall time. Two passes,
   because the offset that answers the question depends on the answer. */
function serverToInstant(y, mo, d, h, mi) {
  var guess = new Date(Date.UTC(y, mo, d, h, mi));
  for (var i = 0; i < 2; i++) {
    guess = new Date(Date.UTC(y, mo, d, h, mi) - serverOffsetMinutes(guess) * 60000);
  }
  return guess;
}

/* A deterministic week. What makes a respawn board look like a respawn
   board is not that bookings exist but how they sit together: a handful
   of regulars working the same spawn, evening after evening, each taking
   the hours the one before them left. Blocks scattered one to a day at
   unrelated hours read as noise — nobody hunts like that. So the week is
   built as evenings rather than as slots, and the evenings thin out the
   further ahead they are, because that is how far people actually plan. */
function bookingsFor(code, row) {
  var seed = 0;
  for (var i = 0; i < code.length; i++) seed = (seed * 31 + code.charCodeAt(i)) >>> 0;
  var n = function () {
    seed ^= seed << 13; seed >>>= 0;
    seed ^= seed >> 17;
    seed ^= seed << 5; seed >>>= 0;
    return seed / 4294967296;
  };

  var out = [];
  /* Two people cannot hold one spawn at once, so every hour this week is
     spoken for at most once — including by the live claim, which goes
     down first and which the rest of the week has to work around. */
  var busy = {};
  function fits(day, at, len) {
    var runs = busy[day] || [];
    for (var i = 0; i < runs.length; i++) {
      if (at < runs[i][1] && at + len > runs[i][0]) return false;
    }
    return true;
  }
  function place(b) {
    (busy[b.day] = busy[b.day] || []).push([b.at, b.at + b.len]);
    out.push(b);
  }

  /* The spawn's own block, on the day its start actually falls on —
     row.start is minutes from midnight TODAY and may run past 1440 into
     tomorrow, or before 0 into yesterday, so the day comes off the same
     number the card reads. */
  if (row.state !== 'free') {
    place({
      day: Math.floor(row.start / 1440),
      at: (((row.start % 1440) + 1440) % 1440) / 60,
      len: row.mins / 60,
      state: row.state, who: row.who, mine: !!row.mine
    });
  }

  /* The regulars. A respawn belongs to whoever keeps turning up to it —
     usually one person more than the rest, and three or four in all. Drawn
     off the same seed, so a spawn keeps its cast between renders and two
     spawns do not share one. */
  var pool = D.MEMBERS.slice(), cast = [];
  for (var c = 0; c < 4 && pool.length; c++) {
    cast.push(pool.splice(Math.floor(n() * pool.length), 1)[0]);
  }
  var who = function () {
    var r = n();
    return cast[r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.9 ? 2 : 3] || cast[0];
  };

  for (var d = OPEN_FROM; d <= OPEN_TO; d++) {
    /* Whether anybody has taken this evening at all. Tonight and tomorrow
       are all but spoken for, and it thins from there — but it thins
       rather than stopping. A hard drop left a week of empty columns in
       the middle and one lone booking at the far end, which is the same
       scattered look further along the strip. */
    var taken = d <= 1 ? 0.95 : d <= 3 ? 0.86 : d <= 6 ? 0.7 : d <= 9 ? 0.52 : 0.38;
    if (n() > taken) continue;

    /* A booking near enough to matter gets confirmed; one a week out is
       still just pencilled in. */
    var confirm = d <= 2 ? 0.75 : d <= 6 ? 0.45 : 0.15;

    /* Prime time, and then whoever wants what is left of it. Each hunt
       starts where the one before it ended — the back-to-back run is what
       a contested spawn looks like, and it is the thing a reader is meant
       to recognise. */
    var at = 17 + Math.floor(n() * 4);
    var runs = n() < 0.34 ? 1 : (n() < 0.78 ? 2 : 3);
    for (var k = 0; k < runs && at < 24; k++) {
      var len = 2 + Math.floor(n() * 3);
      if (fits(d, at, len)) {
        place({ day: d, at: at, len: len,
                state: n() < confirm ? 'confirmed' : 'booked',
                who: who(), mine: false });
      }
      at += len;
    }

    /* Server save pulls its own crowd, and the people who hunt on it hunt
       on it every day. Only on the days near enough for anyone to have
       bothered. */
    if (d <= 5 && n() < 0.38) {
      var mAt = 9 + Math.floor(n() * 3), mLen = 2 + Math.floor(n() * 2);
      if (fits(d, mAt, mLen)) {
        place({ day: d, at: mAt, len: mLen,
                state: n() < confirm ? 'confirmed' : 'booked',
                who: who(), mine: false });
      }
    }
  }
  return out;
}

/* Two grids of identical shape stacked — .wk-headrow and .wk-rows — so
   everything absolutely placed on the week (the now line, server save)
   keeps coordinates measured from midnight and owes nothing to how tall
   the headings happen to be.

   Blocks are placed against the hour rather than in pixels: --at is hours
   from midnight and --len is how many it runs for, so the CSS does the
   arithmetic exactly as the real grid does. */
/* board.html opens on OPEN_FROM = -1 through OPEN_TO = 13 — yesterday and
   a fortnight ahead, fifteen columns. Seven filled about half the panel
   and left the rest empty; the strip is meant to run on past the edge and
   be scrolled, which is the whole reason a day is a fixed width rather
   than a seventh of the panel. */
var OPEN_FROM = -1, OPEN_TO = 13;

function weekHTML(s, row) {
  var now = new Date();
  var days = [];
  for (var d = OPEN_FROM; d <= OPEN_TO; d++) {
    var date = new Date(now.getTime() + d * 86400000);
    days.push({
      name: DAY_NAMES[(date.getDay() + 6) % 7],
      num: date.getDate(),
      /* The first of a month says which month, so a strip scrolled a long
         way forward is never a run of bare numbers. */
      month: date.getDate() === 1 ? date.toLocaleDateString(undefined, { month: 'short' }) : '',
      today: d === 0,
      offset: d
    });
  }

  var heads = days.map(function (day) {
    return '<div class="wk-head ' + (day.today ? 'today' : '') + '">' + day.name +
           '<span class="dnum">' + day.num + (day.month ? ' ' + day.month : '') + '</span></div>';
  }).join('');

  /* The same local hour said twice, twelve-hour over twenty-four: which of
     the two ways of writing it people think in is the thing that actually
     varies between readers. */
  var hourRows = '';
  for (var h = 0; h < 24; h++) {
    hourRows += '<div class="wk-hour">' + twelveHour(h) +
                '<span class="srv">' + pad(h) + ':00</span></div>';
  }

  var blocks = bookingsFor(s.code, row);
  var cols = days.map(function (day) {
    var dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + day.offset);
    var colStart = dayStart.getTime(), colEnd = colStart + 86400000;

    var cells = '';
    for (var c = 0; c < 24; c++) {
      var past = colStart + (c + 1) * 3600000 <= Date.now();
      cells += '<div class="wk-cell' + (past ? ' past' : '') + '"></div>';
    }

    /* Server save, drawn where the server's 10:00 actually falls on this
       local day — which is a different hour, and occasionally a different
       day, depending on where the reader is. */
    var ss = serverToInstant(dayStart.getFullYear(), dayStart.getMonth(), dayStart.getDate(),
                             SERVER_SAVE_HOUR, 0);
    var ssMark = '';
    if (ss.getTime() >= colStart && ss.getTime() < colEnd) {
      var ssAt = (ss.getTime() - colStart) / 3600000;
      ssMark = '<div class="ss-line" style="--at:' + ssAt + '"></div>' +
               '<div class="ss-label" style="--at:' + ssAt + '">SS ' +
                 pad(ss.getHours()) + ':' + pad(ss.getMinutes()) + '</div>';
    }

    /* A hunt begun before local midnight belongs to both the day it starts
       and the day it ends, so each column asks for the ones that start in
       it and the ones that run into it. Asking only for the first could
       produce nothing but the piece that began here, which is how the far
       side of midnight goes missing. */
    var placed = blocks.filter(function (b) {
      return b.day === day.offset || (b.day === day.offset - 1 && b.at + b.len > 24);
    }).map(function (b) {
      /* HH:MM either side, as board.html writes it. Flooring to the hour
         labelled a 5:41-to-7:41 hunt "5am to 7am" — a block drawn in the
         right place saying the wrong time. Both halves of a split carry
         the whole range: the piece above midnight is not where it
         finishes, and the piece below is not where it began. */
      var from = hhmm(b.at);
      var to = hhmm(b.at + b.len);
      var head = b.day === day.offset;
      var at = head ? b.at : 0;
      var len = head ? Math.min(b.len, 24 - b.at) : b.at + b.len - 24;
      var clip = head ? (b.at + b.len > 24 ? ' clip-bottom' : '') : ' clip-top';
      return '<div class="wk-block b-' + b.state + (b.mine ? ' b-mine' : '') + clip +
             '" style="--at:' + at + ';--len:' + len + '">' +
               '<span class="who">' + (b.mine ? 'You' : esc(D.CHARS_OF[b.who] || b.who)) + '</span>' +
               '<span class="tm">' + from + '–' + to + '</span>' +
               (len >= 1.6 && !b.mine ? '<span class="acct">' + esc(b.who) + '</span>' : '') +
             '</div>';
    }).join('');
    return '<div class="wk-col">' + cells + ssMark + placed + '</div>';
  }).join('');

  var nowAt = now.getHours() + now.getMinutes() / 60;
  var short = function (n) { return new Date(now.getTime() + n * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };

  return '<div class="cal">' +
      '<div class="strip cal-controls">' +
        '<span class="cc-row cc-repeat">' +
          '<span class="field-label">Book</span>' +
          '<span class="seg"><button class="on">Once</button><button>Weekly</button></span>' +
        '</span>' +
        '<span class="cc-row cc-week">' +
          '<span class="seg">' +
            '<button aria-label="Back a week">&lsaquo;</button>' +
            '<button>' + short(-1) + ' – ' + short(7) + '</button>' +
            '<button aria-label="Forward a week">&rsaquo;</button>' +
          '</span>' +
          '<button class="btn-ghost"><svg class="ic" aria-hidden="true"><use href="#i-crosshair"/></svg> Now</button>' +
        '</span>' +
      '</div>' +
      '<div class="cal-legend">' +
        '<span><i class="swatch sw-claimed"></i>Being hunted</span>' +
        '<span><i class="swatch sw-booked"></i>Booked</span>' +
        '<span><i class="swatch sw-confirmed"></i>Booked &amp; confirmed</span>' +
        '<span><i class="swatch sw-asked"></i>Asked</span>' +
        '<span><i class="swatch sw-pick"></i>Your new booking</span>' +
        '<span class="lg-end"><i class="swatch line-now"></i>Now</span>' +
        '<span><i class="swatch line-ss"></i>Server save</span>' +
      '</div>' +
      '<div class="wk-body" id="db-week">' +
        '<div class="wk-grid">' +
          '<div class="wk-headrow"><div class="wk-corner"></div>' + heads + '</div>' +
          '<div class="wk-rows">' +
            '<div class="wk-hours">' + hourRows +
              '<span class="now-flag" style="--at:' + nowAt + '">' +
                pad(now.getHours()) + ':' + pad(now.getMinutes()) + '</span>' +
            '</div>' + cols +
            '<div class="now-line" style="--at:' + nowAt + '"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
}

/* ---------------------------------------------------------------------
   The spawn window. One window per spawn, holding the whole decision:
   what is happening on it now, and the week it is booked into. Booking
   used to be a link somewhere else, which made planning a hunt feel like
   a separate errand from taking one — they are the same thought, so they
   are one window.
   ------------------------------------------------------------------ */
function renderWindow() {
  var s = SPAWNS.filter(function (x) { return x.code === open; })[0];
  if (!s) return;
  var row = SpawnState.get(s.code);
  var live = row.state === 'claimed';

  el.winCode.textContent = s.code;
  el.winTitle.textContent = s.name;
  el.winRegion.textContent = s.region;
  el.winCode.classList.toggle('live', live);
  /* Only for another spawn: set again, a creature starts over. */
  var fresh = drawn !== s.code, was = document.getElementById('db-week');
  var kept = !fresh && was ? { top: was.scrollTop, left: was.scrollLeft } : null;
  if (fresh) {
    var art = ART[s.creature] || [0, 0, 64];
    drawn = s.code;
    el.watermark.src = creatureImg(s.creature);
    el.watermark.style.setProperty('--nx', art[0]);
    el.watermark.style.setProperty('--ny', art[1]);
    el.watermark.style.setProperty('--tall', art[2]);
    el.winMap.style.backgroundImage = mapURL(s.code);
  }

  el.winBody.innerHTML =
    '<div class="strip now-strip">' +
      '<span class="dot ' + row.state + '"></span>' +
      '<span class="who' + (row.state === 'free' ? ' free' : '') + '">' + stateLine(row) + '</span>' +
      (live ? barHTML(row, 'live-bar') : '') +
    '</div>' +
    weekHTML(s, row);

  /* board.html's readout: the length on the left, the one action on the
     right. Not a row of buttons — the panel offers exactly one thing to
     press at a time, and which one it is follows what pressing it would
     actually do (primaryAction).

       your own running hunt   Leave
       somebody else's         Book next   (claiming a held spawn books
                                            the first free window, which
                                            is Book's outcome by another
                                            route, so it wears Book's face)
       anything else           Claim       (booked and confirmed both mean
                                            nobody is on it right now) */
  var label, cls;
  if (live && row.mine) { label = 'Leave'; cls = 'btn'; }
  else if (live) { label = 'Book next'; cls = 'btn'; }
  else { label = 'Claim'; cls = 'btn claim'; }

  /* How long the hunt would run, out of the day's four hours: what is
     already spent, this hunt, and what it would leave. */
  el.winFoot.innerHTML =
    '<div class="f-status"><svg class="ic" aria-hidden="true"><use href="#i-info-circle"/></svg>Pick a time to book it, or pick a booking to see it.</div>' +
    '<div class="readout">' +
      '<div class="foot-dur">' +
        '<span class="field-label">For</span>' +
        '<span class="tank" role="slider" tabindex="0" aria-label="How long">' +
          '<span class="tank-zones">' +
            '<span class="tank-spent" style="width:25%"></span><span class="tank-hunt" style="width:50%"></span>' +
          '</span>' +
          '<span class="tank-edge" style="left:74%"></span>' +
          '<span class="tank-in" style="left:29%">2h</span>' +
          '<span class="tank-out" style="left:78%">1h left</span>' +
        '</span>' +
      '</div>' +
      '<div class="readout-actions">' +
        '<button class="' + cls + '"><svg class="ic" aria-hidden="true"><use href="#i-' +
          (label === 'Claim' ? 'flag' : label === 'Leave' ? 'door-exit' : 'calendar-plus') +
        '"/></svg>' + label + '</button>' +
      '</div>' +
    '</div>';

  fitWindow();

  /* Opens on the spawn's own block where it has one, and on the evening
     otherwise. Midnight is the top of the grid and nothing happens there
     — and a window that opens on an empty 3am while the card above it
     says "being hunted now" reads as two views of different spawns. */
  var week = document.getElementById('db-week');
  if (kept) { week.scrollTop = kept.top; week.scrollLeft = kept.left; }
  else if (week) {
    var at = row.state === 'free' ? 16 : (row.start % 1440) / 60;
    week.scrollTop = Math.max(0, (at - 1.5) * week.querySelector('.wk-cell').offsetHeight);
    /* Sideways: open on yesterday, so the days in view are the one just
       gone, today, and the ones anybody is actually planning into. Today's
       column is at -OPEN_FROM, the strip being measured in offsets from
       today; the column before it is where the scroll goes. Scrolling to
       today itself would put it under the hour gutter, which is stuck to
       the left edge with the days sliding behind it — a third of a column
       on a phone. */
    /* Measured, not read off --daycol: on a phone that property is a calc()
       over viewport units, and getComputedStyle hands back the expression
       rather than a length. parseFloat made it NaN, which fell through to
       the desktop number and scrolled a phone twice as far as it meant to. */
    var firstCol = week.querySelector('.wk-col');
    var col = firstCol ? firstCol.offsetWidth : 150;
    week.scrollLeft = Math.max(0, (-OPEN_FROM - 1) * col);
  }
}

/* board.js fitDay and fitArt: a day that nearly fits is made to, and the
   creature is drawn a whole number of times its size, eight at most. */
function fitWindow() {
  var week = document.getElementById('db-week');
  if (!open || !week) return;
  var grid = week.querySelector('.wk-grid');
  grid.style.setProperty('--fit', 1);
  var cap = parseFloat(getComputedStyle(el.window).maxHeight) || el.window.clientHeight;
  var room = cap - (el.window.offsetHeight - week.clientHeight) - grid.querySelector('.wk-headrow').offsetHeight;
  var share = room / (24 * grid.querySelector('.wk-cell').getBoundingClientRect().height);
  if (share < 1 && share >= 0.85) grid.style.setProperty('--fit', share);
  el.watermark.style.setProperty('--k', Math.max(1, Math.min(8, Math.floor(Math.min(el.window.clientWidth, el.window.clientHeight) / 64))));
}


function showWhere(on) {
  el.window.classList.toggle('where', on);
  el.where.setAttribute('aria-pressed', String(on));
}

function openWindow(code) {
  open = code;
  showWhere(false);
  el.veil.classList.add('open');
  el.window.classList.add('open');
  renderWindow();
}

function closeWindow() {
  open = null;
  drawn = null;
  el.veil.classList.remove('open');
  el.window.classList.remove('open');
}

/* The time left, written where it stands: a card drawn again would start its
   creature over. */
function tick() {
  document.querySelectorAll('#db [data-code], #db-window.open').forEach(function (at) {
    var row = SpawnState.get(at.dataset.code || open);
    if (!row || row.state !== 'claimed') return;
    var done = Math.min(1, Math.max(0, 1 - row.left / Math.max(1, row.mins * 60)));
    at.querySelector(at.dataset.code ? '.who' : '.now-strip .who').innerHTML = stateLine(row);
    at.querySelector('.card-bar span, .live-bar span').style.width = (done * 100).toFixed(1) + '%';
  });
}

/* The claim countdown. Only runs while the section is actually on screen:
   the Discord client above already has a timer, and the one nobody is
   looking at should not be the second. */
function setLive(on) {
  if (timer) { clearInterval(timer); timer = null; }
  if (!on) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(function () {
    var rows = SpawnState.all(), moved = false;
    Object.keys(rows).forEach(function (code) {
      var r = rows[code];
      if (r.state === 'claimed' && r.left > 0) { r.left = Math.max(0, r.left - 6); moved = true; }
    });
    if (moved) tick();
  }, 6000);
}

function init() {
  el.cards = document.getElementById('db-cards');
  if (!el.cards) return;
  el.rows = document.getElementById('db-rows');
  el.panel = document.getElementById('db-panel');
  el.sub = document.getElementById('db-sub');
  el.veil = document.getElementById('db-veil');
  el.window = document.getElementById('db-window');
  el.winCode = document.getElementById('db-win-code');
  el.winTitle = document.getElementById('db-win-title');
  el.winRegion = document.getElementById('db-win-region');
  el.winBody = document.getElementById('db-win-body');
  el.winFoot = document.getElementById('db-win-foot');
  el.watermark = document.getElementById('db-watermark');
  el.winMap = document.getElementById('db-win-map');
  el.where = document.getElementById('db-win-where');

  el.cards.addEventListener('click', function (ev) {
    var card = ev.target.closest('.db-card');
    if (card) openWindow(card.dataset.code);
  });
  el.rows.addEventListener('click', function (ev) {
    var tr = ev.target.closest('tr[data-code]');
    if (tr) openWindow(tr.dataset.code);
  });
  el.rows.addEventListener('keydown', function (ev) {
    var tr = ev.target.closest('tr[data-code]');
    if (tr && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); openWindow(tr.dataset.code); }
  });
  el.panel.querySelectorAll('[data-view]').forEach(function (b) {
    b.addEventListener('click', function () {
      view = b.dataset.view;
      el.panel.classList.toggle('view-rows', view === 'rows');
      el.panel.querySelectorAll('[data-view]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x.dataset.view === view));
      });
    });
  });

  document.getElementById('db-filter').addEventListener('input', function (ev) {
    filter = ev.target.value.trim();
    render();
  });

  /* Alerts | Respawns. Two pages on the real dashboard, each at its own
     address; here they are one masthead over two panels, and the tabs
     swap which one shows. Alerts draws itself, in alerts.js. The countdown
     below needs nothing from this: a hidden board is off screen, and the
     observer stops it. */
  var db = document.getElementById('db');
  db.querySelectorAll('.db-tabs [data-page]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      if (open) closeWindow();
      db.dataset.page = tab.dataset.page;
      db.querySelectorAll('.db-tabs [data-page]').forEach(function (x) {
        x.classList.toggle('on', x === tab);
        if (x === tab) x.setAttribute('aria-current', 'page');
        else x.removeAttribute('aria-current');
      });
    });
  });

  el.where.addEventListener('click', function () { showWhere(!el.window.classList.contains('where')); });
  el.veil.addEventListener('click', closeWindow);
  window.addEventListener('resize', fitWindow);
  document.getElementById('db-win-close').addEventListener('click', closeWindow);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && open) closeWindow();
  });

  render();

  /* Redraw when the board changes anywhere — a claim made in the Discord
     forum above is a change to this board too. */
  SpawnState.subscribe(render);

  /* Two live demos on one page is two timers. Only the visible one runs. */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      setLive(entries.some(function (e) { return e.isIntersecting; }));
    }, { rootMargin: '120px' }).observe(el.cards);
  } else {
    setLive(true);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
})();
