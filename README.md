# Chess app settings

This repository holds only the app's remote switch file, served by GitHub Pages. It has no app code and no personal data.

## config/v1.json

- `countries` is keyed by the store country (ISO 3166-1 alpha-2, for example `EG`, `SA`), read from the App Store or Google Play storefront. Never by language or IP address.
- `default` applies to any country that is not listed.
- `iosPaywallEnabled`: `false` shows "Coming soon" in place of the iPhone paywall.
- `onlineEnabled`: `false` keeps online play switched off.

The app fails closed: with no network or a bad file it keeps the last good copy, and with no copy it uses `false` for both flags. Changing a value here takes effect without a new app release.

Change a value only with the owner's approval.
