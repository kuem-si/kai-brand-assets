# KAI brand assets · identity-v2.0.0

Official logo, app icon, favicon, token and template files for **KAI**, the B2B AI operational platform by KUEM.
Read `guidelines/KAI-brand-guidelines-identity-v2.0.0.pdf` before using any file.

| Folder | Contents |
| --- | --- |
| `logos/svg`, `logos/png` | Symbol, small-size symbol (24 px and below), wordmark, lockup and "KAI by KUEM" endorsed lockup in `positive`, `on-dark`, `white` and `black`. PNG names end in their height (`-128h`). |
| `app-icons/master` | 1024 px square app icon (opaque) and SVG. Operating systems apply their own mask. |
| `app-icons/ios` | `AppIcon.appiconset` for Xcode 16+: default, dark and tinted 1024 px icons. |
| `app-icons/android` | Adaptive icon resources (`res/`) with vector foreground, monochrome layer and background colour; push notification small icon (`kai_ic_notification.xml`); legacy PNG launchers; 512 px Play Store icon. |
| `app-icons/web` | PWA icons (192, 512, maskable 512), Apple touch icon and a manifest snippet. |
| `favicons` | `favicon.svg`, `favicon.ico` (16/32/48) and PNGs, plus an HTML snippet. |
| `tokens` | `kai.tokens.css` (custom properties for light, dark and high-contrast modes) and resolved JSON per mode, including breakpoints (`breakpoint.*`), elevation shadows (`shadow.*`) and native elevation (`elevation.*`). |
| `tokens/android`, `tokens/apple`, `tokens/devextreme` | Platform adapters generated from the same tokens: `KaiTokens.kt` and colour resources for Jetpack Compose and Android views, `KaiTokens.swift` and `KaiColors.xcassets` for SwiftUI, and for DevExtreme 26.2.3: ThemeBuilder metadata per mode, the KAI widget layer `kai-devextreme.css`, the chart theme `kai-dx-viz.json` with `kai-dx-viz-theme.js`, `kai-leptonx-lite.css` for ABP with LeptonX Lite, and `kai-leptonx-lite-sidebar.css` for the optional dark sidebar. |
| `icons/state` | The 14 KAI state icons (AI information types and system states): `svg/` for web (`currentColor`), `android/` VectorDrawable XML, `ios/KaiStateIcons.xcassets` (template rendering). 24 px grid, tested at 16, 20 and 24 px. |
| `icons/status` | The 5 KAI status marks (critical, warning, success, information, unknown) in the same three formats: `svg/`, `android/`, `ios/KaiStatusIcons.xcassets`. The shape carries the meaning; pair each mark with a word. |
| `templates` | 1200 × 630 link-preview image, 1024 px social avatar, HTML email signature with logo. |
| `templates/office` | Microsoft Office templates: `kai-deck.potx` (16:9 slides), `kai-report.dotx`, `kai-letter.dotx` and `kai-product-sheet.dotx` (A4). They use IBM Plex as theme fonts and fall back to Arial when Plex is not installed. |
| `guidelines` | Brand guidelines (PDF). |

## What is new in identity-v2.0.0
- Dark sidebar ("semi-dark"): an optional third appearance control next to Theme and High contrast. With `data-kai-sidebar="dark"` on `<html>` and a light page, the side menu uses KAI's dark values (dark high contrast when high contrast is on) while the top bar, content, dialogs and menus stay light. It changes nothing in the dark theme. No new colour: the sidebar reuses the approved dark and dark high-contrast tokens. `kai.tokens.css` carries the blocks for any element marked `data-kai-region="sidebar"`; for ABP, load `tokens/devextreme/kai-leptonx-lite-sidebar.css` after `kai.tokens.css` and before `kai-leptonx-lite.css`.
- `kai-devextreme.css`: corrections found by checking DevExtreme widgets in a real ABP 11 app. Text editors show focus with their own border in the focus colour instead of a second ring outside it (labelled editors no longer have the ring cut through the label); grid, list and tree focus rings sit inside the cell or item; NumberBox spin buttons, drop-down buttons and editor buttons are inset chips with visible hover; DropDownButton and ButtonGroup focus rings fit the group; slim scrollbars that no longer cover list content; Form "optional" marks, Gantt resource labels and Chat tool calls reach 4.5:1; DateRangeBox labels and dividers in high contrast. An opt-in class `kai-gauge-rounded` gives gauges round bar ends.
- `kai-leptonx-lite.css`: the LeptonX Lite 6.0.0 parts its variables do not reach now follow the tokens: flat top and footer bars, the product lockup without an overlapping text name, an open menu group no longer looks selected, modals and their backdrop and close button, check boxes, fields with KAI's focus ring, dropdowns, tables, pagination, links, brand and secondary buttons, native scrollbars and the login lockup.
- KAI's colours, typefaces, logos, chart style and token values do not change. Major version because the dark sidebar adds an appearance setting, an `<html>` attribute and a file to load.

## Earlier: identity-v1.8.0
- `tokens/devextreme` now targets DevExtreme 26.2.3 and ABP LeptonX Lite 6.0.0 (ABP 11.0, .NET 11). The files for DevExtreme 26.1.6 and LeptonX Lite 5.7.1 are removed; use identity-v1.7.0 if your app stays on those versions.
- ThemeBuilder metadata per mode (279 variables, all still valid Generic variables in ThemeBuilder 26.2.3), regenerated with ThemeBuilder 26.2.3. Build the theme CSS from it with DevExtreme ThemeBuilder 26.2.3 under your own DevExtreme licence; it is not included.
- `kai-leptonx-lite.css`: checked against LeptonX Lite 6.0.0, whose shell CSS is unchanged from 5.7.1. Add it, after `kai.tokens.css`, to the LeptonX Lite global style bundle.
- Every DevExtreme widget was screenshotted and audited again on 26.2.3, standalone and inside a real ABP 11.0 + LeptonX Lite 6.0.0 app.
- Logos, app icons, favicons, state icons, status marks, templates and token values are unchanged from identity-v1.7.0, apart from the version line in each file comment.

## Earlier: identity-v1.7.0
- A complete DevExtreme 26.1.6 theme in `tokens/devextreme`: ThemeBuilder metadata for every widget group (279 variables per mode), the KAI widget layer `kai-devextreme.css` (focus rings, strong boundaries, selection cues beyond colour, high contrast, forced colours), and a chart theme for all charts, gauges, maps and flow charts (`kai-dx-viz.json`, registered with `kai-dx-viz-theme.js` through DevExtreme's public theme API).
- `kai-leptonx-lite.css`: the ABP LeptonX Lite 5.7.1 shell in KAI colours. Add it, after `kai.tokens.css`, to the LeptonX Lite global style bundle; it is not in a cascade layer, so it wins over LeptonX Lite's own CSS.
- The DevExtreme theme CSS itself is not included: build it from the metadata with DevExtreme ThemeBuilder 26.1.6 under your own DevExtreme licence.
- Guidelines: a new page on web widgets. Logos, app icons, favicons, state icons, status marks, templates and token values are unchanged from identity-v1.6.0, apart from the version line in each file comment.

## Earlier: identity-v1.6.0
- Platform adapters in `tokens/android`, `tokens/apple` and `tokens/devextreme`, the same files the KAI identity generates for Compose, SwiftUI and DevExtreme.
- Touch targets: `size.touch-min` keeps 44 for iOS and the web and carries an Android value of 48 dp, which the Android adapter uses.
- Guidelines: light, dark and high contrast follow the system until the user chooses Theme (System, Light, Dark) or High contrast (System, On, Off); touch-target sizes per platform; German wording is the only provisional language.
- Logos, app icons, favicons, state icons, status marks and templates are unchanged from identity-v1.5.0, apart from the version line in each file comment.

## Earlier: identity-v1.5.0
- Status marks in `icons/status` for web, Android and iOS: original KAI artwork, drawn like the state icons.
- Tokens (additive only; nothing renamed or removed): breakpoints 600, 900 and 1200 (`breakpoint.*`), two elevation shadows per mode (`shadow.raised`, `shadow.overlay`; none in high contrast) and native elevation in dp/pt (`elevation.*`).
- Guidelines: new pages on tenant presentation (KAI-branded, co-branded, white-label), layout widths and elevation, native apps and large text, and number, date and time formats in EN, SL and DE. The icons page adds the status marks.
- Logos, app icons, favicons, state icons and templates are unchanged from identity-v1.4.0, apart from the version line in each file comment.

## Earlier: identity-v1.4.0
- State icons in `icons/state` for web, Android and iOS, generated from the same masters.
- Android push notification small icon.
- Guidelines: new pages on the app shell and general app patterns, notifications, and building apps with KAI.
- Tokens, logos, app icons, favicons and templates are unchanged from identity-v1.3.0, apart from the version line in each file comment.

## Earlier: identity-v1.3.0
- Tokens (additive only; no token was renamed or removed): sequential and diverging chart scales (`color.data.seq.*`, `color.data.div.*`, `color.chart.seq.*`, `color.chart.div.*`), the brand-moment duration and easing, and transition roles (`motion.transition.*`).
- Office templates in `templates/office`.
- Guidelines: new pages on chart scales, product screens, evidence, confirmation, motion, voice and office templates.
- Logo, app-icon and favicon artwork is unchanged from identity-v1.0.0; only the version line in each SVG comment differs.

## Rules in short
- Use the files as they are: no recolouring, stretching, effects or redrawing. State icons are the exception: colour them with the KAI tokens, and keep each icon's meaning.
- "KAI by KUEM" is for public, sales, store and legal surfaces only; inside the product, use the plain lockup.
- Brand colour never signals status. Use the status tokens and icons for that.
- Fonts (IBM Plex Sans and Mono, SIL OFL 1.1) are not included; get them from IBM's official Plex releases.
- Font Awesome icons are licensed to KUEM and are not part of this kit.

## Integrity
`MANIFEST.sha256` lists a SHA-256 checksum for every file. Check with `sha256sum -c MANIFEST.sha256`.

## Licence
See `LICENSE.md`. In short: logos, symbol and app icons are © KUEM, all rights reserved; files in `tokens/` are MIT licensed (`LICENSE-TOKENS.txt`).
