# MangoCloud Panel Theme

A complete front-end theme for [Pterodactyl Panel](https://pterodactyl.io). Drop-in replacement
for the stock panel UI, with its own layouts, admin colour scheme, server manager and app catalogues.

- Repository: <https://github.com/Arsh0712/mngo-ptero-theme>
- Panel: Pterodactyl 1.x
- Node: 22 or newer, Yarn 1.x, PHP 8.1+ with the panel's usual extensions

## ONE-COMMAND INSTALL

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Arsh0712/mngo-ptero-theme/main/setup.sh)
```

Run this on a server where Pterodactyl is already installed at `/var/www/pterodactyl`.

## INSTALLING BY HAND

- Open SFTP and go inside `/var/www/pterodactyl`
- Drag and drop the `mangocloud-vX.zip`
- `unzip mangocloud-vX.zip -d mangocloud-installer`
- `cd mangocloud-installer`
- `sudo bash install.sh`

The installer backs the panel up to `~/mangocloud-backup-<timestamp>` before it touches anything.

## UPDATING

- Upload the new `mangocloud-vX.zip` into `/var/www/pterodactyl` (or beside `update.sh`)
- `unzip mangocloud-vX.zip -d mangocloud-installer`
- `cd mangocloud-installer`
- `sudo bash update.sh`

Pick the zip from the list when it asks.

## WHAT IS IN THE BOX

```
mangocloud-vX.zip
├── install.sh          fresh install onto a clean panel
├── update.sh           apply a newer zip over an existing install
├── setup.sh            download + install helper used by the one-liner
├── README.md
└── theme/              the files copied over /var/www/pterodactyl
    ├── app/            PHP: services, controllers, console commands, jobs
    ├── config/         panel config additions
    ├── database/       migrations
    ├── resources/      Blade views + React/TypeScript sources
    ├── routes/         route additions
    ├── public/         built assets, brand art, favicons, vendored editor
    ├── tailwind.config.js, webpack.config.js, package.json, yarn.lock
    └── NOTICE.md       third-party licence notices
```

## BRANDING

Everything the panel shows is driven from one place: **Admin → Settings → Appearance** (logo,
colours, fonts) and **Admin → Settings → Theme** (layout, footer, SEO wording). Nothing is
hard-coded into a template, so a rebrand does not need a build.

| What | Where it lives |
| --- | --- |
| Logo, light/dark variants, mark | `public/mangocloud/brand/` |
| Default uploaded logo | `public/mangocloud/uploads/logos/` |
| Wallpapers | `public/mangocloud/uploads/backgrounds/` |
| Favicons, web manifest, pinned-tab icon | `public/favicons/` |
| Default social card | `public/mangocloud/brand/og-default.png` |
| Brand colour tokens | `resources/scripts/mangocloud/theme.css`, `app/Services/MangoCloud/Appearance.php` |
| Fallback panel name | `app/Services/MangoCloud/Brand.php`, `app/Services/MangoCloud/Seo.php` |

Brand colour is `#4e63fb` (sampled from the MangoCloud mark), with `#7e94ff` as the alternate
and `#96a8ff` as the glow.

### Replacing the logo

1. Drop a transparent PNG into `public/mangocloud/brand/` (say `mark-dark.png`) plus a variant for
   light mode (`mark-light.png`).
2. In **Admin → Settings → Appearance → Logo** set mode to *Image* or *Both*, then point the
   image and light-image fields at the new files.
3. Leave the text field as `MangoCloud` so the wordmark, page titles, console prompt and SEO
   fall back to it.

## THEMING AT RUNTIME

Panel owners can change surfaces, accents, typography, sidebar design, auth screen layout,
overview blocks, server tabs, custom CSS, notices and locale without editing a file. All of it is
stored in the panel database and injected at boot, so it survives updates.

## BUILDING FROM SOURCE

If you are changing the TypeScript/React sources rather than just branding:

```bash
cd theme
yarn install
yarn build:production      # writes resources/scripts/... → public/assets
```

`yarn watch` rebuilds on change during development. The theme is plain Laravel + webpack, no
extra toolchain.

## LICENCE AND CREDITS

This theme is a front end for [Pterodactyl Panel](https://pterodactyl.io), Copyright © Dane
Everitt and contributors, MIT licensed. Pterodactyl's own licence and notices are untouched.

Third-party assets bundled with the theme (Minecraft font, Monaco editor, Monaco themes,
renderchest tooling) are listed with their licences in [`theme/NOTICE.md`](theme/NOTICE.md).
Keep that file with the theme if you redistribute it.

MangoCloud branding, artwork and the mark in `public/mangocloud/brand/` are original to this
repository.
