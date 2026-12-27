# Chess app settings

This repository holds the app's remote switch file, the Play by Message page and one unlisted test copy of the web app (`p/`), served by GitHub Pages. It has no source code and no personal data.

## config/v1.json

- `countries` is keyed by the store country (ISO 3166-1 alpha-2, for example `EG`, `SA`), read from the App Store or Google Play storefront. Never by language or IP address.
- `default` applies to any country that is not listed.
- `iosPaywallEnabled`: `false` shows "Coming soon" in place of the iPhone paywall.
- `onlineEnabled`: `false` keeps online play switched off.

The app fails closed: with no network or a bad file it keeps the last good copy, and with no copy it uses `false` for both flags. Changing a value here takes effect without a new app release.

Change a value only with the owner's approval.

## m/

The page that a Play by Message link opens: `https://hossamsalem96-sys.github.io/m/#<moves>`. The moves sit after `#`, so the browser never sends them to GitHub. The page tries to open the app and, if the app isn't installed, shows the store buttons (or "Coming soon" until the app is in the stores). It makes no outside requests. GitHub Pages, as the host, keeps the usual web-server logs (visitor IP address and browser).

## p/

An unlisted test copy of the web app for the owner's own checks on real phones (approved by the owner on 27 Dec 2026, step H1). It sits under a random folder name, tells search engines not to list it, and is not linked from anywhere. Anyone who has the exact address can open it. Accounts, payments and online play are switched off in it. It is replaced, never kept as a release.
