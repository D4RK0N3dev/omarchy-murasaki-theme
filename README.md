# Murasaki 紫

A dark, minimal violet theme for [Omarchy](https://omarchy.org), with Japanese
typographic wallpapers. *Murasaki* (むらさき) means purple.

![Murasaki in use](preview.png)

## Install

```bash
omarchy theme install https://github.com/D4RK0N3dev/omarchy-murasaki-theme.git
```

This applies the theme right away. To switch back to it later:

```bash
omarchy theme set Murasaki
```

If you already have a theme in `~/.config/omarchy/themes/murasaki`, installing
replaces it.

## Palette

![Palette](assets/palette.svg)

Colors come from [`colors.toml`](colors.toml): terminals, Neovim, Hyprland
borders, the bar and the rest. Installing from the URL above also brings a
violet btop theme and matching Claude Code colors. The active window border is a
gradient from violet to pink.

## Wallpapers

All four are 3840x2160.

| むらさき (murasaki) | 紫 (purple) |
|---|---|
| ![Large kanji wallpaper](assets/4-ookii.jpg) | ![Small kanji wallpaper](assets/2-murasaki.jpg) |
| **オマーキー (Omarchy)** | **静かな夜 (a quiet night)** |
| ![Omarchy logo wallpaper](assets/1-omarchy.jpg) | ![Quiet night wallpaper](assets/3-shizuka.jpg) |

## Extras

The bar in the screenshot uses these. They are recommended, but optional, and
install separately:

- [Kotoba](https://github.com/D4RK0N3dev/omarchy-kotoba): a Japanese word of the day in the bar
- [Kanji Workspaces](https://github.com/D4RK0N3dev/omarchy-kanji-workspaces): workspaces numbered 一 to 十
- [Japanese system stats](extras/omastats/README.md): CPU温度, GPU温度 and メモリ in the bar
- [Japanese spinner for Claude Code](extras/claude-code/README.md)

## Beginner mode: no kanji

Just starting with Japanese? The extras can leave kanji out and use hiragana
for Japanese words and katakana for loanwords.

![The bar without kanji](assets/bar-kana.png)

The Japanese clock is my own setup and isn't included.

- **Kotoba:** add `"script": "kana"` to its entry in `~/.config/omarchy/shell.json`
- **Kanji Workspaces:** add `"script": "hiragana"` to its entry in the same file
- **System stats:** use `japanese-labels-kana.patch` in place of `japanese-labels.patch`
- **Claude Code spinner:** copy `extras/claude-code/kana/register.ts` over
  `~/.claude/mods/murasaki-jp/hooks/register.ts`

## Credits

The Japanese text is set in [Noto Sans CJK](https://github.com/notofonts/noto-cjk).
The Omarchy logo belongs to the Omarchy project; this is an unofficial community theme.

## License

[MIT](LICENSE), except for the Omarchy logo.
