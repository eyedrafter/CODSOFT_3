# Task 3 — Calculator

**CodSoft Web Development Internship · Level 1 · Task 3**

A basic calculator built with HTML, CSS and JavaScript — styled to look and feel like an actual physical desk calculator instead of a flat modern app UI.

## Concept

I named it the **RS-19** — my initials, and the age I was while building it — printed on a small brand plate like a real calculator model number, with an "EST. 2007" stamp underneath (the year I was actually born). It's a small detail, but it's the kind of thing that makes a beginner project feel like *mine* rather than a copy of a tutorial.

The body is a charcoal shell with a soft LCD-glass display (complete with a faint scanline texture), and the keys are colour-coded by function the way real calculators are — off-white number keys, slate function keys (`AC`, `⌫`, `%`, `±`), amber operators, and a green `=`.

## Functionality

- All four basic operations: `+` `−` `×` `÷`
- Chained operations (e.g. `6 × 7 − 2 =` → `40`)
- Decimal input, with protection against multiple decimal points
- Percent (`%`) — works both standalone (`50% → 0.5`) and against a pending operation (`200 + 10% → 220`, i.e. 10% *of* 200)
- Sign toggle (`±`)
- Backspace (`⌫`) — deletes the last digit typed
- All-clear (`AC`)
- Divide-by-zero is caught and shown as `Error` instead of `Infinity` or `NaN`
- Full keyboard support: number keys, `+ − * /`, `Enter`/`=`, `Backspace`, `Escape`, `%`
- No `eval()` anywhere — every operation is handled explicitly in `script.js`

## Built with

- Semantic HTML5
- Hand-written CSS (CSS Grid for the keypad, custom properties for the whole colour system)
- Vanilla JavaScript — a small self-contained state machine (current value, pending operator, previous value) instead of `eval()`-based parsing
- Fonts: [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) & [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) via Google Fonts

## Folder structure

```
TASK_3_CALCULATOR/
├── index.html
├── style.css
├── script.js
├── assets/
│   └── favicon.svg
└── README.md
```

## Running it locally

```bash
cd TASK_3_CALCULATOR
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Manually verified

| Input | Expected | Result |
|---|---|---|
| `12 + 8 =` | `20` | ✅ |
| `5 ÷ 0 =` | `Error` | ✅ |
| `200 + 10% =` | `220` | ✅ |
| `6 × 7 − 2 =` | `40` | ✅ |
| `95` → backspace → `±` | `-9` | ✅ |
| Keyboard: `7 * 6 Enter` | `42` | ✅ |
