const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function letterToFR(char: string): string {
  const pos = LETTERS.indexOf(char.toUpperCase());
  if (pos === -1) return char;
  return (pos + 1)
    .toString(2)
    .padStart(5, '0')
    .replace(/0/g, 'F')
    .replace(/1/g, 'R');
}

function frCodeToLetter(code: string): string {
  const upper = code.toUpperCase();
  if (!/^[FR]{5}$/.test(upper)) return code;
  const num = parseInt(upper.replace(/F/g, '0').replace(/R/g, '1'), 2);
  if (num < 1 || num > 26) return '?';
  return LETTERS[num - 1];
}

export function encodeToFR(text: string): string {
  return text
    .split('\n')
    .map(line =>
      line
        .split(' ')
        .map(word =>
          word
            .split('')
            .map(char => (/[A-Za-z]/.test(char) ? letterToFR(char) : char))
            .join(' ')
        )
        .join(' | ')
    )
    .join('\n');
}

export function decodeFromFR(text: string): string {
  return text
    .split('\n')
    .map(line =>
      line
        .split(' | ')
        .map(segment =>
          segment
            .trim()
            .split(' ')
            .map(token => {
              const t = token.trim();
              return /^[FRfr]{5}$/.test(t) ? frCodeToLetter(t) : t;
            })
            .join('')
        )
        .join(' ')
    )
    .join('\n');
}

export const FR_MAP: Record<string, string> = Object.fromEntries(
  LETTERS.split('').map(l => [l, letterToFR(l)])
);
