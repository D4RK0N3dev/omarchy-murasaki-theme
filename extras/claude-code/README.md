# Japanese spinner for Claude Code

![Claude Code thinking in Japanese](spinner.gif)

Replaces the words Claude Code shows while it works with Japanese ones and
their readings, such as 考え中（かんがえちゅう）, "thinking". A new word comes up every 15 seconds,
and a finished turn ends with a past-tense verb such as 仕上げた（しあげた）, "finished".

## Install

[`extras/install`](../install) does this for you. By hand, from the root of this repository:

```bash
mkdir -p ~/.claude/mods
cp -r extras/claude-code/murasaki-jp ~/.claude/mods/
```

Add this to `~/.claude/settings.json`, merged with any `env` block already there:

```json
{
  "env": {
    "CLAUDE_CODE_PLUGIN_DIRS": "~/.claude/mods/murasaki-jp"
  }
}
```

Then start a new Claude Code session.

## Change it

Edit [`hooks/register.ts`](murasaki-jp/hooks/register.ts): `WORKING` holds the
words shown during a turn, `DONE` the closing verbs, and `ROTATE_MS` the time
between words.

## Kanji, hiragana or katakana

Change the `SCRIPT` line at the top of
`~/.claude/mods/murasaki-jp/hooks/register.ts`, or run `murasaki-script`:

- `kanji`: 考え中（かんがえちゅう）
- `kana` or `hiragana`: かんがえちゅう
- `katakana`: カンガエチュウ

## Match the colors

```bash
omarchy-theme-set-claude --activate
```

This sets Claude Code to follow the current Omarchy theme.

## Remove

Delete `~/.claude/mods/murasaki-jp` and the `CLAUDE_CODE_PLUGIN_DIRS` line.
