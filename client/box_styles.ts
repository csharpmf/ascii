export interface BoxChars {
  tl: string;
  tr: string;
  bl: string;
  br: string;
  h: string;
  v: string;
}

export interface BoxStyle {
  id: string;
  label: string;
  chars: BoxChars;
}

export const BOX_STYLES: BoxStyle[] = [
  {
    id: "light",
    label: "light",
    chars: { tl: "┌", tr: "┐", bl: "└", br: "┘", h: "─", v: "│" },
  },
  {
    id: "heavy",
    label: "heavy",
    chars: { tl: "┏", tr: "┓", bl: "┗", br: "┛", h: "━", v: "┃" },
  },
  {
    id: "double",
    label: "double",
    chars: { tl: "╔", tr: "╗", bl: "╚", br: "╝", h: "═", v: "║" },
  },
  {
    id: "rounded",
    label: "rounded",
    chars: { tl: "╭", tr: "╮", bl: "╰", br: "╯", h: "─", v: "│" },
  },
  {
    id: "double-h",
    label: "dbl h",
    chars: { tl: "╒", tr: "╕", bl: "╘", br: "╛", h: "═", v: "│" },
  },
  {
    id: "double-v",
    label: "dbl v",
    chars: { tl: "╓", tr: "╖", bl: "╙", br: "╜", h: "─", v: "║" },
  },
  {
    id: "dashed",
    label: "dash",
    chars: { tl: "┌", tr: "┐", bl: "└", br: "┘", h: "┄", v: "┆" },
  },
  {
    id: "dashed-heavy",
    label: "dash h",
    chars: { tl: "┏", tr: "┓", bl: "┗", br: "┛", h: "┅", v: "┇" },
  },
  {
    id: "quad-dashed",
    label: "quad",
    chars: { tl: "┌", tr: "┐", bl: "└", br: "┘", h: "┈", v: "┊" },
  },
  {
    id: "quad-dashed-heavy",
    label: "quad h",
    chars: { tl: "┏", tr: "┓", bl: "┗", br: "┛", h: "┉", v: "┋" },
  },
  {
    id: "ascii",
    label: "ascii",
    chars: { tl: "+", tr: "+", bl: "+", br: "+", h: "-", v: "|" },
  },
];

export function getBoxStyle(id: string | undefined): BoxStyle {
  return BOX_STYLES.find((style) => style.id === id) ?? BOX_STYLES[0];
}

// ASCII fallback for the "basic" export character set.
export const BOX_GLYPH_ASCII: Record<string, string> = {
  ...Object.fromEntries(
    BOX_STYLES.flatMap(({ chars }) => [
      [chars.tl, "+"],
      [chars.tr, "+"],
      [chars.bl, "+"],
      [chars.br, "+"],
      [chars.h, "-"],
      [chars.v, "|"],
    ])
  ),
  "┬": "+",
  "┴": "+",
  "┤": "+",
  "├": "+",
  "┼": "+",
  "┳": "+",
  "┻": "+",
  "┫": "+",
  "┣": "+",
  "╋": "+",
  "╦": "+",
  "╩": "+",
  "╣": "+",
  "╠": "+",
  "╬": "+",
};
