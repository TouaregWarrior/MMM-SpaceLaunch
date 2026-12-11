# MMM-SpaceLaunch

A [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) module by TouaregWarrior that displays upcoming scheduled spacecraft launches, countdowns and mission information.

## Example

![MMM-SpaceLaunch screenshot](MMM-SpaceLaunch.png)

The screenshot depicts version 1.0; the current layout includes additional information and display refinements.

## Features

- Display one or more upcoming launches with countdowns, mission details and launch status.
- Configurable information fields, optional launch images and status colours.
- Compact and detailed display modes.
- Provider filters and mission exclusions.
- Adaptive refresh, automatic retry and local caching.
- Optional last successful fetch timestamp.

## Requirements

- MagicMirror² with Node.js 22 or newer.
- Internet access to The Space Devs Launch Library 2.
- No additional npm dependencies required.

## Installation

Clone the repository into your MagicMirror modules directory:

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-SpaceLaunch.git
```

Add the configuration below and restart MagicMirror.

## Updating

```bash
cd ~/MagicMirror/modules/MMM-SpaceLaunch
git pull
```

Restart MagicMirror after updating. All original configuration switches remain supported.

## Configuration

Add this entry to the existing `modules` array in `~/MagicMirror/config/config.js`:

```javascript
{
    module: "MMM-SpaceLaunch",
    position: "top_right",
    header: "Next Space Launch",
    config: {}
},
```

Restart MagicMirror after changing the configuration, for example `pm2 restart MagicMirror` if that is your PM2 process name.

## Configuration Options

The original eight switches are shown with their values from the supplied example; their actual defaults are not documented. The remaining values are documented defaults.

| Option | Default / example | Description |
| --- | --- | --- |
| `showMission` | `true` (example) | Show mission name. |
| `showLaunchDate` | `true` (example) | Show launch date. |
| `showRocket` | `true` (example) | Show rocket name. |
| `showLaunchSite` | `true` (example) | Show launch pad. |
| `showLocation` | `false` (example) | Show location. |
| `showPayload` | `true` (example) | Show payload details. |
| `showOrbit` | `true` (example) | Show orbit information. |
| `showDetails` | `false` (example) | Show additional mission details. |
| `showCountdown` | `true` | Time until scheduled launch. |
| `showProvider` | `true` | Show launch provider. |
| `showStatus` | `true` | Show launch status. |
| `showWindow` | `true` | Show launch window. |
| `showMissionType` | `true` | Show mission type. |
| `showImage` | `false` | Show remote launch image. |
| `showUpdateTime` | `true` | Show last successful fetch time in header. |
| `enableColors` | `true` | Enable status colours. |
| `showAttribution` | `false` | Show on-screen source credit. |
| `maxLaunches` | `1` | Number of launches (1–20, from first 50 API results). |
| `displayMode` | `"detailed"` | Use compact for smaller text without hiding fields. |
| `fontSize` | `17` | Base text size in pixels. |
| `locale` | `"en-GB"` | Date formatting. |
| `timeZone` | `null` | System time zone, or e.g. Europe/London. |
| `providers` | `[]` | Case-insensitive provider name filters. |
| `excludeMissions` | `[]` | Case-insensitive mission name exclusions. |
| `adaptiveRefresh` | `true` | Refresh more frequently near launch, minimum five minutes. |
| `updateInterval` | `3600000` | Normal refresh interval in milliseconds. |
| `hideUnknown` | `false` | Hide unavailable detail rows. |

### Full configuration example

```javascript
{
    module: "MMM-SpaceLaunch",
    position: "top_right",
    header: "Next Space Launch",
    config: {
        showMission: true,
        showLaunchDate: true,
        showRocket: true,
        showLaunchSite: true,
        showLocation: false,
        showPayload: true,
        showOrbit: true,
        showDetails: false,
        showCountdown: true,
        showProvider: true,
        showStatus: true,
        showWindow: true,
        showMissionType: true,
        showImage: false,
        showUpdateTime: true,
        enableColors: true,
        showAttribution: false,
        maxLaunches: 1,
        displayMode: "detailed",
        fontSize: 17,
        locale: "en-GB",
        timeZone: null,
        providers: [],
        excludeMissions: [],
        adaptiveRefresh: true,
        updateInterval: 3600000,
        hideUnknown: false
    }
},
```

### Display modes

- `detailed`: standard display layout.
- `compact`: smaller text without hiding configured fields.

Payload and additional details use the same API description and are combined when both are enabled. Launch site is labelled Pad; combined payload and description are labelled Mission details. Same-day launch windows share a time zone label when possible. China location names are shortened for readability. The current layout uses a wider label column, brighter text and a more prominent countdown.

The source footer is hidden by default. Set `showAttribution: true` to restore it. Set `hideUnknown: true` to omit unavailable detail rows.

## Data Sources

Launch information is supplied by [The Space Devs Launch Library 2](https://thespacedevs.com/llapi). Launch times are provisional where indicated and may change. API limits apply across clients sharing an IP address. The module uses a local cache and automatic retry; cached data is marked when a request fails. The header timestamp represents the last successful fetch, not the publication time of the launch schedule.

## Troubleshooting

| Issue | Suggested action |
| --- | --- |
| Module does not load | Check Node.js version, module directory and configuration syntax. |
| Cached data is displayed | Check internet connectivity and API availability; allow automatic retry. |
| Fewer launches than expected | Check provider filters, mission exclusions and `maxLaunches`. |
| Missing detail rows | Check the relevant display switches and `hideUnknown`. Some data may be unavailable from the source. |
| Display is too large | Try compact mode or reduce `fontSize`. |
| Unexpected launch time | Check `timeZone` and whether the schedule is provisional. |

## Project Information

- Author: TouaregWarrior
- [GitHub repository](https://github.com/TouaregWarrior/MMM-SpaceLaunch)

## Support Development

If you find this module useful and would like to support its continued development, you can buy me a coffee.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)
