# Koyomi 暦

![Koyomi 暦](preview.png)

A Japanese clock and calendar. The calendar shows the imperial year (令和8年 is
2026), starts on Sunday, and colors Sundays and Saturdays the way printed
Japanese calendars do. Right-click the clock to change its format.

## Install

[`extras/install`](../install) does this for you. By hand, from the root of this
repository:

```bash
cp -r extras/koyomi ~/.config/omarchy/plugins/d4rk0n3.koyomi
omarchy plugin enable d4rk0n3.koyomi
```

It takes the place of Omarchy's own clock, and keeps its settings and shortcuts.

## Options

Set them with `omarchy bar set d4rk0n3.koyomi <option> <value>`:

- `script`: `kanji` (月曜日, the default), `kana` or `hiragana` (げつようび), or `katakana` (ゲツヨウビ)
- `format`: a Qt date format that also takes `{tsuki}` month, `{hi}` day, `{yomi}`
  weekday, `{yomi1}` short weekday, `{en}` English weekday and `{era}` imperial
  year, such as `"{era} {tsuki}{hi} HH:mm"`
- `weekStartDay`: `monday` to start weeks on Monday, or click 週 in the calendar

## Remove

```bash
omarchy plugin remove d4rk0n3.koyomi
```

Omarchy's own clock comes back.

## License

[MIT](LICENSE). Based on Omarchy 4.6.3's clock widget.
