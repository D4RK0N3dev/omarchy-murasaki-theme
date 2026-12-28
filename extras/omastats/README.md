# Japanese system stats

![Japanese stats in the bar](preview.png)

CPU温度 and GPU温度 (temperature) and メモリ (memory) in the bar, using
[OmaStats](https://github.com/crmne/omastats) by Carmine Paolino (MIT).
The patch here adds the Japanese labels, a one-line label style, and settings
for script, spacing and alignment.

## Install

[`extras/install`](../install) does all of this for you. By hand:

The patch is made for one OmaStats version, so these steps check it out.
From the root of this repository:

```bash
omarchy plugin add https://github.com/crmne/omastats.git
git -C ~/.config/omarchy/plugins/crmne.omastats checkout 5c6f91a9c0a74b14cc9a629429ef38eaa5b069c0
git -C ~/.config/omarchy/plugins/crmne.omastats apply "$PWD/extras/omastats/japanese-labels.patch"
omarchy plugin enable crmne.omastats
```

Then replace the `crmne.omastats` entry in `~/.config/omarchy/shell.json` with:

```json
{
  "id": "crmne.omastats",
  "modules": "sensors,memory",
  "barSensors": "cpu,gpu",
  "barLabels": "inline",
  "style": "both",
  "cpuStyle": "both",
  "gpuStyle": "both",
  "memoryStyle": "both",
  "sensorsStyle": "text",
  "graphWidth": 20,
  "readoutGap": 5,
  "figureAlign": "left",
  "script": "kanji",
  "temperatureUnit": "Celsius"
}
```

Run `omarchy restart shell` to load it.

## Kanji, hiragana or katakana

```bash
omarchy bar set crmne.omastats script kana
```

It takes `kanji` (CPU温度, メモリ), `kana` (CPUおんど, メモリ), `hiragana`
(CPUおんど, めもり) or `katakana` (CPUオンド, メモリ).

`omarchy plugin update` won't update OmaStats while it's patched. To go back to
the original, remove the plugin and add it again.
