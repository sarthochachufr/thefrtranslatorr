import { useState, useMemo } from 'react';
import { ArrowLeftRight, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { encodeToFR, decodeFromFR, FR_MAP } from './utils/translator';

type Direction = 'en-to-fr' | 'fr-to-en';

export default function App() {
  const [input, setInput] = useState('');
  const [direction, setDirection] = useState<Direction>('en-to-fr');
  const [copied, setCopied] = useState(false);
  const [showReference, setShowReference] = useState(false);

  const output = useMemo(() => {
    if (!input.trim()) return '';
    return direction === 'en-to-fr' ? encodeToFR(input) : decodeFromFR(input);
  }, [input, direction]);

  function handleSwap() {
    setDirection(d => (d === 'en-to-fr' ? 'fr-to-en' : 'en-to-fr'));
    setInput(output);
  }

  function handleCopy() {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const inputLabel = direction === 'en-to-fr' ? 'English' : 'FR Language';
  const outputLabel = direction === 'en-to-fr' ? 'FR Language' : 'English';
  const inputFont = direction === 'en-to-fr' ? 'font-sans' : 'font-mono';
  const outputFont = direction === 'en-to-fr' ? 'font-mono' : 'font-sans';

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0b0b0b', color: '#f0f0f0' }}>
      {/* Header */}
      <header className="px-6 py-8 border-b" style={{ borderColor: '#1e1e1e' }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline gap-3">
            <h1
              className="text-3xl font-bold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              FR Translator
            </h1>
            <span className="text-sm font-mono" style={{ color: '#00ff9d' }}>
              v1.0
            </span>
          </div>
          <p className="mt-1 text-sm" style={{ color: '#888' }}>
            A cipher that speaks only in&nbsp;
            <span className="font-mono" style={{ color: '#00ff9d' }}>F</span>
            &nbsp;and&nbsp;
            <span className="font-mono" style={{ color: '#00ff9d' }}>R</span>
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Direction toggle */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
            style={{ backgroundColor: '#161616', border: '1px solid #2a2a2a' }}
          >
            <span style={{ color: direction === 'en-to-fr' ? '#f0f0f0' : '#555' }}>English</span>
            <span style={{ color: '#444' }}>→</span>
            <span style={{ color: direction === 'fr-to-en' ? '#f0f0f0' : '#555' }}>FR</span>
          </div>
          <button
            onClick={handleSwap}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: '#161616',
              border: '1px solid #2a2a2a',
              color: '#00ff9d',
            }}
            title="Swap direction"
          >
            <ArrowLeftRight size={14} />
            Swap
          </button>
        </div>

        {/* Translation panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid #2a2a2a' }}
          >
            <div
              className="flex items-center justify-between px-4 py-2 text-xs font-medium uppercase tracking-wider"
              style={{ backgroundColor: '#111', borderBottom: '1px solid #222', color: '#666' }}
            >
              <span>{inputLabel}</span>
              <span style={{ color: '#444' }}>{input.length} chars</span>
            </div>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={
                direction === 'en-to-fr'
                  ? 'Type English text here…'
                  : 'Paste FR code here… (e.g. FRFFF FFRFR | RRFRR)'
              }
              className={`w-full resize-none outline-none p-4 text-sm leading-relaxed ${inputFont}`}
              rows={10}
              style={{
                backgroundColor: '#0f0f0f',
                color: '#e0e0e0',
                caretColor: '#00ff9d',
              }}
              spellCheck={direction === 'en-to-fr'}
            />
          </div>

          {/* Output */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid #2a2a2a' }}
          >
            <div
              className="flex items-center justify-between px-4 py-2 text-xs font-medium uppercase tracking-wider"
              style={{ backgroundColor: '#111', borderBottom: '1px solid #222', color: '#666' }}
            >
              <span>{outputLabel}</span>
              <button
                onClick={handleCopy}
                disabled={!output}
                className="flex items-center gap-1 px-2 py-0.5 rounded text-xs transition-all"
                style={{
                  color: copied ? '#00ff9d' : output ? '#888' : '#333',
                  cursor: output ? 'pointer' : 'default',
                }}
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div
              className={`w-full p-4 text-sm leading-relaxed min-h-[240px] whitespace-pre-wrap break-words ${outputFont}`}
              style={{
                backgroundColor: '#0f0f0f',
                color: output ? '#c0ffc0' : '#333',
              }}
            >
              {output || (direction === 'en-to-fr' ? 'FFFRR FFRFR RFRFR FFRFF…' : 'Translation appears here…')}
            </div>
          </div>
        </div>

        {/* Reference table (collapsible) */}
        <div className="mt-8">
          <button
            onClick={() => setShowReference(r => !r)}
            className="flex items-center gap-2 text-sm transition-colors"
            style={{ color: '#555' }}
          >
            {showReference ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            Letter reference table
          </button>

          {showReference && (
            <div
              className="mt-3 rounded-xl p-4 overflow-x-auto"
              style={{ backgroundColor: '#111', border: '1px solid #1e1e1e' }}
            >
              <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))' }}>
                {Object.entries(FR_MAP).map(([letter, code]) => (
                  <div
                    key={letter}
                    className="flex items-center gap-2 text-xs px-2 py-1 rounded"
                    style={{ backgroundColor: '#161616' }}
                  >
                    <span className="font-bold" style={{ color: '#f0f0f0', minWidth: '12px' }}>
                      {letter}
                    </span>
                    <span className="font-mono" style={{ color: '#00ff9d' }}>
                      {code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* How it works */}
        <div
          className="mt-6 rounded-xl p-5 text-sm"
          style={{ backgroundColor: '#111', border: '1px solid #1e1e1e', color: '#666' }}
        >
          <h2 className="font-semibold mb-2" style={{ color: '#888', fontFamily: "'Space Grotesk', sans-serif" }}>
            How it works
          </h2>
          <p className="leading-relaxed">
            Each letter is encoded as its alphabetical position in 5-bit binary, with{' '}
            <span className="font-mono" style={{ color: '#00ff9d' }}>F</span> for 0 and{' '}
            <span className="font-mono" style={{ color: '#00ff9d' }}>R</span> for 1.
            Letters in a word are separated by spaces; words are separated by{' '}
            <span className="font-mono" style={{ color: '#888' }}> | </span>.
            Non-letter characters pass through unchanged.
          </p>
          <p className="mt-2 leading-relaxed">
            Example:{' '}
            <span className="font-mono" style={{ color: '#e0e0e0' }}>HI</span>
            {' → '}
            <span className="font-mono" style={{ color: '#00ff9d' }}>FRFFF FRFFR</span>
            {' (H=8=01000, I=9=01001)'}
          </p>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-6 text-xs" style={{ color: '#333' }}>
        FR Translator — speaks only F and R
      </footer>
    </div>
  );
}
