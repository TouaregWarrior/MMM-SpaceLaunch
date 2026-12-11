# MMM-SpaceLaunch
 
A [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) module that displays the next scheduled spacecraft launch

![image](https://github.com/user-attachments/assets/1252e88c-0bdd-4ec5-9baa-9e54d480f5c4)


## Installation

Clone this module into your MagicMirror² modules folder:

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-SpaceLaunch
```

## Configuration

To configure, copy the sample into your config.js and set each option to true or false to show/hide the detail line.


Example config.js entry should look like

```js
{
    module: "MMM-SpaceLaunch",
    position: "top_right",
    config: {
        showMission: true,          // Show mission name
        showLaunchDate: true,       // Show launch date
        showRocket: true,           // Show rocket name
        showLaunchSite: true,       // Show launch site
        showLocation: false,        // Hide location
        showPayload: true,          // Show payload details
        showOrbit: true,            // Show orbit information
        showDetails: false          // Hide additional details
    }
},

```

## Update

Go to the module’s directory and pull the latest version from GitHub:

```bash
cd ~/MagicMirror/modules/MMM-SpaceLaunch
git pull
```

## Version 2.0

All original configuration switches remain supported. No npm dependencies are required; use MagicMirror with Node.js 22 or newer. Restart MagicMirror after replacing files. The module uses The Space Devs Launch Library 2, with a local cache and automatic retry. Launch times are provisional where indicated.

| Option | Default | Purpose |
|---|---|---|
| `showCountdown` | true | Time until scheduled launch |
| `showProvider`, `showStatus`, `showWindow`, `showMissionType` | true | Additional launch information |
| `showImage` | false | Optional remote launch image |
| `showUpdateTime`, `enableColors` | true | Header timestamp and status colours |
| `showAttribution` | false | Optional on-screen source credit |
| `maxLaunches` | 1 | Number of launches (1–20, from first 50 API results) |
| `displayMode` | detailed | Use compact for smaller text without hiding fields |
| `fontSize` | 17 | Base text size in pixels |
| `locale` | en-GB | Date formatting |
| `timeZone` | null | System time zone, or e.g. Europe/London |
| `providers` | [] | Case-insensitive provider name filters |
| `excludeMissions` | [] | Case-insensitive mission name exclusions |
| `adaptiveRefresh` | true | Refresh more frequently near launch, minimum five minutes |
| `updateInterval` | 3600000 | Normal refresh interval in milliseconds |

Payload and details use the same API description and are combined when both are enabled. Cached data is marked when a request fails. The timestamp is the last successful fetch, not the launch schedule's publication time. Data source: https://thespacedevs.com/llapi . API limits apply across clients sharing an IP. The original screenshot depicts v1.0.

### Display options (2.1)
Set `hideUnknown: true` to hide unavailable detail rows (default false). Set a MagicMirror `header: "Next Space Launch"` if required by your layout. Default font size is 17px.

### Display refinements (2.2)
The source footer is hidden by default. Set `showAttribution: true` to restore it, or remove any existing true override to hide it. The label column is wider, text is brighter and the countdown is more prominent. Data credit remains in this README.

### Display refinements (2.3)
Launch site is labelled Pad; combined payload and description are labelled Mission details. Same-day launch windows share a timezone label when possible. China location names are shortened for readability.
