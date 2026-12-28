# Tenki 天気

![Tenki 天気](preview.png)

The weather in Japanese. The bar shows the sky as one character and the
temperature; click it for details and the next three days. The place and units
are the ones set in Omarchy.

晴 clear · 曇 cloudy · 霧 fog · 雨 rain · 霙 sleet · 雪 snow · 雷 thunderstorm

As in Japanese forecasts, a partly cloudy sky still counts as 晴.

## Install

[`extras/install`](../install) does this for you. By hand, from the root of this
repository:

```bash
cp -r extras/tenki ~/.config/omarchy/plugins/d4rk0n3.tenki
omarchy plugin enable d4rk0n3.tenki
```

It takes the place of Omarchy's own weather, and keeps its settings and shortcuts.

## Options

Set them with `omarchy bar set d4rk0n3.tenki <option> <value>`:

- `script`: `kanji` (雨, the default), `kana` or `hiragana` (あめ), or `katakana` (アメ)
- `showTemperature`: `false` leaves only the sky in the bar (add `--json`)

## Remove

```bash
omarchy plugin remove d4rk0n3.tenki
```

Omarchy's own weather comes back.

## License

[MIT](LICENSE). Based on Omarchy 4.6.3's weather widget.
