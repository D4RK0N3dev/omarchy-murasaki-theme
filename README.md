<h1 align="center">Murasaki 紫</h1>

<p align="center">
  A quiet, violet, Japanese desktop for <a href="https://omarchy.org">Omarchy</a>.<br>
  <sub><i>Murasaki</i> (むらさき) means purple.</sub>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#wallpapers">Wallpapers</a> ·
  <a href="#a-bar-that-speaks-japanese">Japanese bar</a> ·
  <a href="#palette">Palette</a> ·
  <a href="GUIDE.md">Full guide</a>
</p>

<p align="center">
  <a href="https://themes.omarchy.org/themes/murasaki"><img src="https://themes.omarchy.org/badge-logo.svg" alt="Listed on Omarchy Theme Marketplace"></a>
</p>

![Murasaki on an ultrawide screen: Neovim, btop and fastfetch around a violet moon](assets/desktop.png)

## Install

```bash
omarchy theme install https://github.com/D4RK0N3dev/omarchy-murasaki-theme.git
```

That gives you the colors and the wallpapers, and applies them right away. For
the Japanese bar in the picture, run this too:

```bash
~/.config/omarchy/themes/murasaki/extras/install
```

If you already have a theme in `~/.config/omarchy/themes/murasaki`, installing
replaces it.

## Update

Omarchy's own update doesn't touch themes or plugins, so update them yourself:

```bash
omarchy theme update
omarchy theme set murasaki
```

If you also installed the Japanese bar:

```bash
omarchy plugin update d4rk0n3.kotoba
omarchy plugin update d4rk0n3.workspaces
~/.config/omarchy/themes/murasaki/extras/install kanji
```

Put your own script in place of `kanji` if you use another. The installer refreshes
the clock, the weather, the menu and the Claude Code spinner, and restarts the shell. OmaStats
stays on the version its Japanese labels were made for.

## Wallpapers

Six, all 3840x2160. Step through them with `omarchy theme bg next`.

| 月と波, moon and waves | 万葉集, Man'yōshū |
|---|---|
| ![Moon over a traditional wave pattern](assets/1-tsukinami.jpg) | ![Vertical poem with a red seal](assets/6-manyou.jpg) |
| **むらさき, murasaki** | **紫, purple** |
| ![Large kanji wallpaper](assets/4-ookii.jpg) | ![Small kanji wallpaper](assets/2-murasaki.jpg) |
| **静かな夜, a quiet night** | **オマーキー, Omarchy** |
| ![Quiet night wallpaper](assets/3-shizuka.jpg) | ![Omarchy logo wallpaper](assets/5-omarchy.jpg) |

The waves are *seigaiha* (青海波), a traditional pattern. The poem is Man'yōshū
1:20 by Princess Nukata, about crossing the fields where murasaki, the plant
behind the purple dye, grows.

They fit 16:9, 16:10, 3:2, 4:3 and 21:9 screens. On 32:9 only the large
background kanji is cropped.

## A bar that speaks Japanese

A clock and calendar, weather, workspaces, a word of the day and system stats,
in the script you want to practice:

![The bar in kanji, kana, hiragana and katakana](assets/scripts.png)

```bash
murasaki-script kana
```

`kana` is made for beginners: no kanji, and each word in the kana it is normally
written in.

| The calendar knows the imperial year | The weather is one character |
|---|---|
| ![Calendar showing 令和8年 12月](extras/koyomi/preview.png) | ![Weather showing 雨, rain](extras/tenki/preview.png) |

The menu on Super + Space teaches too, with the English still there to help:

![The Omarchy menu with Japanese names, in kanji and in kana](assets/menu.png)

Even Claude Code thinks in Japanese:

![Claude Code thinking in Japanese](extras/claude-code/spinner.gif)

**[The full guide](GUIDE.md)** covers each piece, how to color your editor or IDE to
match, how to put the whole system in Japanese, and how to undo it all.

## Palette

![Palette](assets/palette.svg)

Everything takes its colors from [`colors.toml`](colors.toml): terminals, Neovim,
VS Code, the bar, the lock screen and the rest. btop and Claude Code get their own
violet versions, and the active window border runs from violet to pink.

## Credits

Japanese text is set in [Noto Serif CJK and Noto Sans CJK](https://github.com/notofonts/noto-cjk).
The clock, weather and workspaces are based on Omarchy's own widgets, and the
system stats are [OmaStats](https://github.com/crmne/omastats) by Carmine Paolino.
The Omarchy logo belongs to the Omarchy project; this is an unofficial community theme.

All wallpapers but the Omarchy one are drawn by
[`build.py`](extras/wallpapers/build.py) from the palette.

Found a mistake in the Japanese? Please [open an issue](https://github.com/D4RK0N3dev/omarchy-murasaki-theme/issues).

## License

[MIT](LICENSE), except for the Omarchy logo.
