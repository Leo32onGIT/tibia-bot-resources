# What is this?

Public-facing resources for <https://violentbot.xyz> — the landing page
itself, and the artwork the bot puts in its Discord embeds.

Served by GitHub Pages. `violentbot.xyz/dashboard*`, `/admin*` and
`/status*` are proxied to the bot instead; everything else comes from here.

## Layout

```
index.html              the landing page — one page, no build step
assets/
  css/  site.css        the page: tokens, layout, components
        discord.css     the mock Discord client
        dashboard.css   the mock dashboard: Respawns and Alerts
  js/   demo.js         the Discord client and its channel demos
        dashboard.js    the respawn dashboard demo, and its page tabs
        alerts.js       the Alerts demo, the dashboard's other page
  fonts/                Overpass for the client and Noto Sans for its small capitals, IBM Plex for the dashboard, Latin only (SIL OFL)
  img/                  avatar, favicon, the Tibia mark
    demo/               fixtures for the demos only
      creatures/        creature, boss and item sprites
      bosses/           the Alerts page's element, protection and stat icons
      bossforum/        the boss forum's map, route and info pictures, as the bot draws them
      spawns/           each demo spawn's map as the bot posts it in Discord, breaking up at its edges, by respawn code
      spawnmaps/        the plain map around each, one pixel a square: the dashboard puts the creature over it itself
      maps/             the map around each boss spot, one pixel a square, by x_y_z
      stats/            the statistics and boosted-kills charts, as the bot draws them
      effects/          death thumbnails, copied from discord/effects/
      events/           activity thumbnails, copied from discord/events/
      emoji/            the bot's own custom Discord emoji
      twemoji/          Twemoji, for the unicode ones (CC-BY 4.0)
discord/                artwork the bot links to from its embeds
  avatar.png            every embed's author icon
  creatures/            creatures the br wiki has no gif for
  effects/              death-notification thumbnails
  events/               guild join/leave/swap, world transfer, name change
  observer/             mini world change thumbnail
```

Nothing under `assets/` is fetched by the bot, and nothing under
`discord/` is used by the page. The one shared file is
`assets/img/avatar.png`, which the bot names as the `og:image` for its own
pages (`web/LinkPreview.scala`).

## Changing anything under `discord/`

Those files are linked by URL from Discord embeds, so a path change breaks
the thumbnail on every message already posted, not just future ones. The
URLs live in the bot repo:

- `src/main/resources/discord.conf` — the avatar and the event thumbnails
- `src/main/resources/mappings.conf` — the creatures, under
  `creature-image-overrides` (the folder itself is in `presentation/Urls.scala`)
- `src/main/scala/com/tibiabot/presentation/DeathEffect.scala` — the effects
- `src/main/scala/com/tibiabot/setup/ChannelService.scala` — the PVP roles embed

`discord.conf` is baked into the jar, so a move needs a rebuild and a
deploy. Add the new paths first, deploy, then remove the old ones.

## Adding a creature

For a creature the br wiki has no gif for: put the gif in
`discord/creatures/`, named the way the wiki would (`Crusader_Guardian.gif`),
and push. Once it loads at `violentbot.xyz/discord/creatures/<file>`, add
the creature's lowercased name and the file to `creature-image-overrides`
in the bot's `mappings.conf`, and deploy. The file has to go first: a post
made while it 404s can keep the broken picture.
