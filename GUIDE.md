# Make your computer Japanese 日本語化

Everything around the Murasaki theme, from one command to a desktop fully in
Japanese. Each step works on its own, so stop wherever you like.

1. [The theme](#1-the-theme)
2. [The bar, in one command](#2-the-bar-in-one-command)
3. [Kanji, hiragana or katakana](#3-kanji-hiragana-or-katakana)
4. [Your editor or IDE](#4-your-editor-or-ide)
5. [Claude Code](#5-claude-code)
6. [The whole system in Japanese](#6-the-whole-system-in-japanese)
7. [Undo](#7-undo)

## 1. The theme

```bash
omarchy theme install https://github.com/D4RK0N3dev/omarchy-murasaki-theme.git
```

`omarchy theme bg next` steps through the wallpapers.

## 2. The bar, in one command

An Omarchy theme can only carry colors and wallpapers, so the Japanese bar is a
separate step:

```bash
~/.config/omarchy/themes/murasaki/extras/install
```

It installs these and turns them on:

| | What you get | Replaces |
|---|---|---|
| [Koyomi 暦](extras/koyomi/README.md) | 12月28日 月曜日, and a calendar with the imperial year | Omarchy's clock |
| [Tenki 天気](extras/tenki/README.md) | 晴 曇 雨 雪 and the temperature, with a forecast | Omarchy's weather |
| [Kanji Workspaces](https://github.com/D4RK0N3dev/omarchy-kanji-workspaces) | 一 二 三 | Omarchy's workspaces |
| [Kotoba 言葉](https://github.com/D4RK0N3dev/omarchy-kotoba) | A word of the day with its meaning and an example | |
| [System stats](extras/omastats/README.md) | CPU温度, GPU温度, メモリ | |
| [Menu and launcher](#the-menu-and-the-launcher) | Setup (設定), Calculator (電卓) on Super + Space | The width of Omarchy's menu |
| [Claude Code spinner](extras/claude-code/README.md) | 考え中 while Claude thinks (only if you have Claude Code) | |

For beginners, `extras/install kana` does the same without kanji.

Before changing anything it saves your bar layout to
`~/.config/omarchy/shell.json.before-murasaki`. To pick single pieces instead,
follow the links in the table.

These are plugins, and plugins run code on your computer, so read them first if
you like: all of it is in this repository and the ones linked above.

### The menu and the launcher

![The Omarchy menu with Japanese names](assets/menu.png)

Super + Space keeps its English names and shows the Japanese beside them, and so do
about forty common apps. Search works in both. These are separate commands, so you
can have one without the other:

```bash
murasaki-menu kanji
murasaki-apps kanji
```

To name more apps, list them in `~/.config/murasaki/apps.txt` and run
`murasaki-apps refresh`:

```
org.gimp.GIMP.desktop|画像編集|がぞうへんしゅう
```

The menu needs more room for two names, so `murasaki-menu` makes a wider copy of
Omarchy's. After each Omarchy update a hook copies it again from the new version,
so you don't miss changes. Your own menu entries are kept.

## 3. Kanji, hiragana or katakana

One command switches everything above:

```bash
murasaki-script kana
```

![The bar in all four scripts](assets/scripts.png)

| Script | Monday | Memory | |
|---|---|---|---|
| `kanji` | 月曜日 | メモリ | Ordinary Japanese |
| `kana` | げつようび | メモリ | No kanji. Each word in the kana it is normally written in: hiragana for Japanese words, katakana for loanwords |
| `hiragana` | げつようび | めもり | Everything in hiragana |
| `katakana` | ゲツヨウビ | メモリ | Everything in katakana |

New to Japanese? Start with `kana`: you learn both alphabets where they really
belong. `hiragana` and `katakana` are for drilling one of them.

Run `murasaki-script` alone to see what is set. If the command isn't found, use
`~/.config/omarchy/themes/murasaki/extras/bin/murasaki-script`. To mix scripts, set one widget:

```bash
omarchy bar set d4rk0n3.tenki script kanji
```

This is the `"script"` option of each widget in `~/.config/omarchy/shell.json`.

## 4. Your editor or IDE

| Editor | How it gets the Murasaki colors |
|---|---|
| Neovim | By itself, with Omarchy's own Neovim setup |
| Helix | By itself when installed with `omarchy-install-editor-helix`. If you had your own config, set `theme = "omarchy"` in it |
| VS Code, VSCodium, Cursor | By themselves: Omarchy adds a color theme named "Omarchy" and selects it. If it doesn't show, restart the editor and pick Omarchy under Preferences: Color Theme |
| Zed | Install [omazed](https://github.com/aps6/omazed) with `omarchy pkg add omazed`, run `omazed setup`, then pick the Omazed theme in Zed |
| JetBrains IDEs | Not supported by Omarchy. Start from a dark theme and enter the colors from [`colors.toml`](colors.toml) under Settings > Editor > Color Scheme |

To have menus in Japanese too, install the editor's own language pack: "Japanese
Language Pack" in VS Code, or the Japanese language plugin in JetBrains IDEs.

## 5. Claude Code

![Claude Code thinking in Japanese](extras/claude-code/spinner.gif)

`extras/install` sets up the spinner. For the matching colors:

```bash
omarchy-theme-set-claude --activate
```

[More about the spinner](extras/claude-code/README.md)

## 6. The whole system in Japanese

Omarchy has a complete Japanese translation: menus, settings, notifications and
the lock screen.

```bash
omarchy language ja
```

Or choose 日本語 under Setup > Region > Language. This also changes the language
of the apps you open afterwards, and sets up Mozc for typing Japanese. Only do
it if you can find your way back: `omarchy language en`.

The bar stays Japanese in any system language, so you don't need this step to
learn from it.

If kanji look slightly off, your system may be drawing the Chinese forms. This
picks the Japanese ones:

```bash
omarchy font cjk jp
```

## 7. Undo

Turning a widget off brings Omarchy's own back:

```bash
omarchy plugin remove d4rk0n3.koyomi
omarchy plugin remove d4rk0n3.tenki
omarchy plugin remove d4rk0n3.workspaces
omarchy plugin remove d4rk0n3.kotoba
omarchy plugin remove crmne.omastats
```

The menu and the app names have their own switch:

```bash
murasaki-menu off
murasaki-apps off
```

For the spinner, see [Remove](extras/claude-code/README.md#remove). To go back to
another theme, use `omarchy theme set`.

---

Found a mistake in the Japanese? Please open an issue.
