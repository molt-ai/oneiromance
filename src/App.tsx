import { useState } from 'react'
import './App.css'

interface DreamEntry {
  id: number
  date: string
  content: string
  symbols: string[]
  interpretation: string
  message: string
}

const MOCK_SYMBOLS = [
  ['水', '飛行', '迷子'],
  ['鳥', '森', '鍵'],
  ['月', '海', '家'],
  ['火', '子供', '橋'],
  ['雲', '音楽', '光'],
]

const MOCK_INTERPRETATIONS = [
  '水は無意識の感情の流れを象徴しています。あなたの心の奥底には、まだ言語化されていない感情が満ちています。飛行の夢は解放への渇望、または高い視点から物事を見たいという願望を表しています。迷子になる夢は、人生の岐路に立っているサインかもしれません。',
  '鳥は自由と精神の高揚を象徴します。森の夢は、あなたの内なる世界や潜在意識への旅を意味しています。鍵は新しい機会や隠された可能性を表しており、近々重要な扉が開かれるでしょう。',
  '月の象徴は直感と女性的エネルギーです。海は広大な可能性と感情の深さを表しています。家の夢はあなたの自己概念や安全への欲求を映し出しています。',
  '火は情熱、変容、そして浄化を象徴します。子供の存在は純粋さや新しい始まりへの願望を示しています。橋は人生の転換期や重要な決断を象徴しています。',
  '雲は変化と流れを表しています。音楽の夢は内なるハーモニーと感情的な表現を求めているサインです。光は希望と啓示を象徴し、あなたの道は明るく照らされています。',
]

const MOCK_MESSAGES = [
  'あなたは今、感情的な変化の時期にいます。内なる声に耳を傾け、自分自身の感情を大切にしてください。新しい方向性を模索することを恐れないでください。',
  '潜在的な可能性があなたの前に広がっています。自由への渇望は健全なサインです。新しいことへの挑戦があなたを待っています。',
  '直感を信じてください。あなたの無意識は重要なメッセージを送っています。感情と論理のバランスを保つことが今の課題です。',
  '情熱を大切にしてください。変化を恐れず、前進する勇気を持ちましょう。あなたの内なる子供が遊びと創造を求めています。',
  '人生の調和を求めてください。美しいものに目を向けることで、内なる平和が生まれます。あなたには光り輝く未来が待っています。',
]

const GRADIENT_ARTS = [
  'radial-gradient(ellipse at 20% 50%, #7c3aed 0%, #4f46e5 40%, #0f0a2e 100%)',
  'radial-gradient(ellipse at 80% 20%, #6d28d9 0%, #4338ca 30%, #1e1b4b 100%)',
  'radial-gradient(ellipse at 50% 80%, #5b21b6 0%, #3730a3 40%, #0d0b2e 100%)',
  'radial-gradient(ellipse at 30% 30%, #7c3aed 0%, #6d28d9 30%, #1e1b4b 100%)',
  'radial-gradient(ellipse at 70% 70%, #4f46e5 0%, #5b21b6 30%, #0f0a2e 100%)',
]

const SAMPLE_DREAMS: DreamEntry[] = [
  {
    id: 1,
    date: '2026-03-10',
    content: '空を飛んでいた。雲の上を自由に飛び回り、下には広大な海が広がっていた。',
    symbols: ['飛行', '雲', '海'],
    interpretation: MOCK_INTERPRETATIONS[1],
    message: MOCK_MESSAGES[1],
  },
  {
    id: 2,
    date: '2026-03-08',
    content: '見知らぬ家の中を歩いていた。部屋を開けるたびに別の世界が広がっていた。',
    symbols: ['家', '鍵', '光'],
    interpretation: MOCK_INTERPRETATIONS[2],
    message: MOCK_MESSAGES[2],
  },
]

function DreamArt({ gradient }: { gradient: string }) {
  return (
    <div
      className="w-full h-48 rounded-xl relative overflow-hidden"
      style={{ background: gradient }}
    >
      <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 200">
        <circle cx="200" cy="60" r="40" fill="white" fillOpacity="0.1" />
        <circle cx="200" cy="60" r="25" fill="white" fillOpacity="0.15" />
        {[...Array(20)].map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * 400}
            cy={Math.random() * 200}
            r={Math.random() * 2 + 0.5}
            fill="white"
            fillOpacity={Math.random() * 0.8 + 0.2}
          />
        ))}
        <path
          d="M50 150 Q100 100 150 140 Q200 180 250 130 Q300 80 350 120"
          stroke="white"
          strokeWidth="1"
          fill="none"
          strokeOpacity="0.3"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white text-opacity-60 text-4xl">✦</span>
      </div>
    </div>
  )
}

function StarField() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.7 + 0.1,
            animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  const [dreamText, setDreamText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentResult, setCurrentResult] = useState<DreamEntry | null>(null)
  const [archive, setArchive] = useState<DreamEntry[]>(SAMPLE_DREAMS)
  const [activeTab, setActiveTab] = useState<'journal' | 'archive'>('journal')

  const analyzeDream = () => {
    if (!dreamText.trim()) return
    setIsAnalyzing(true)
    setTimeout(() => {
      const idx = Math.floor(Math.random() * MOCK_SYMBOLS.length)
      const result: DreamEntry = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        content: dreamText,
        symbols: MOCK_SYMBOLS[idx],
        interpretation: MOCK_INTERPRETATIONS[idx],
        message: MOCK_MESSAGES[idx],
      }
      setCurrentResult(result)
      setArchive(prev => [result, ...prev])
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white relative" style={{ background: 'linear-gradient(135deg, #0a0518 0%, #0f0a2e 50%, #1a0a3e 100%)' }}>
      <StarField />

      {/* Header */}
      <header className="relative z-10 text-center py-10 px-4">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="text-3xl">🌙</span>
          <h1 className="text-5xl font-bold tracking-widest" style={{
            background: 'linear-gradient(90deg, #a78bfa, #818cf8, #c4b5fd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Oneiromance
          </h1>
          <span className="text-3xl">✦</span>
        </div>
        <p className="text-purple-300 text-sm tracking-widest opacity-80">夢の扉を開く・AI夢日記</p>
      </header>

      {/* Nav Tabs */}
      <div className="relative z-10 flex justify-center gap-4 mb-8 px-4">
        <button
          onClick={() => setActiveTab('journal')}
          className={`px-6 py-2 rounded-full text-sm tracking-wider transition-all ${
            activeTab === 'journal'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-900'
              : 'text-purple-400 border border-purple-800 hover:border-purple-500'
          }`}
        >
          ✦ 夢を記録する
        </button>
        <button
          onClick={() => setActiveTab('archive')}
          className={`px-6 py-2 rounded-full text-sm tracking-wider transition-all ${
            activeTab === 'archive'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-900'
              : 'text-purple-400 border border-purple-800 hover:border-purple-500'
          }`}
        >
          🌙 夢のアーカイブ
        </button>
      </div>

      <main className="relative z-10 max-w-2xl mx-auto px-4 pb-16">
        {activeTab === 'journal' ? (
          <div className="space-y-6">
            {/* Input Area */}
            <div className="rounded-2xl p-6 border border-purple-800 border-opacity-50" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
              <label className="block text-purple-300 text-sm mb-3 tracking-wider">◈ 今見た夢</label>
              <textarea
                value={dreamText}
                onChange={e => setDreamText(e.target.value)}
                placeholder="今日見た夢を入力してください..."
                className="w-full h-40 bg-transparent text-purple-100 placeholder-purple-700 resize-none outline-none text-sm leading-relaxed"
              />
              <div className="flex justify-end mt-3">
                <button
                  onClick={analyzeDream}
                  disabled={!dreamText.trim() || isAnalyzing}
                  className="px-8 py-3 rounded-full text-sm tracking-widest font-medium transition-all disabled:opacity-40"
                  style={{
                    background: dreamText.trim() && !isAnalyzing
                      ? 'linear-gradient(90deg, #7c3aed, #4f46e5)'
                      : 'rgba(124,58,237,0.3)',
                    boxShadow: dreamText.trim() && !isAnalyzing ? '0 0 20px rgba(124,58,237,0.4)' : 'none',
                  }}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">✦</span> 解読中...
                    </span>
                  ) : '夢を解読する'}
                </button>
              </div>
            </div>

            {/* Analysis Result */}
            {currentResult && (
              <div className="space-y-4 animate-fade-in">
                {/* Dream Art */}
                <div className="rounded-2xl p-5 border border-purple-800 border-opacity-50" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h3 className="text-purple-300 text-xs tracking-widest mb-3">◈ ドリームアート</h3>
                  <DreamArt gradient={GRADIENT_ARTS[archive.indexOf(currentResult) % GRADIENT_ARTS.length]} />
                </div>

                {/* Key Symbols */}
                <div className="rounded-2xl p-5 border border-purple-800 border-opacity-50" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h3 className="text-purple-300 text-xs tracking-widest mb-3">◈ キーシンボル</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentResult.symbols.map(symbol => (
                      <span
                        key={symbol}
                        className="px-4 py-1.5 rounded-full text-sm"
                        style={{
                          background: 'rgba(124,58,237,0.2)',
                          border: '1px solid rgba(167,139,250,0.4)',
                          color: '#c4b5fd',
                        }}
                      >
                        {symbol}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interpretation */}
                <div className="rounded-2xl p-5 border border-purple-800 border-opacity-50" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h3 className="text-purple-300 text-xs tracking-widest mb-3">◈ 夢の解釈</h3>
                  <p className="text-purple-100 text-sm leading-relaxed opacity-90">{currentResult.interpretation}</p>
                </div>

                {/* Psychological Message */}
                <div className="rounded-2xl p-5 border border-indigo-700 border-opacity-50" style={{ background: 'rgba(79,70,229,0.08)' }}>
                  <h3 className="text-indigo-300 text-xs tracking-widest mb-3">◈ 心理的メッセージ</h3>
                  <p className="text-indigo-100 text-sm leading-relaxed opacity-90">{currentResult.message}</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {archive.length === 0 ? (
              <div className="text-center text-purple-600 py-16">
                <div className="text-5xl mb-4">🌙</div>
                <p className="text-sm tracking-wider">まだ夢の記録がありません</p>
              </div>
            ) : (
              archive.map(entry => (
                <div
                  key={entry.id}
                  className="rounded-2xl p-5 border border-purple-900 border-opacity-50 cursor-pointer hover:border-purple-600 transition-all"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                  onClick={() => {
                    setCurrentResult(entry)
                    setActiveTab('journal')
                    setDreamText(entry.content)
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-purple-400 text-xs tracking-wider">🌙 {entry.date}</span>
                    <div className="flex gap-1">
                      {entry.symbols.map(s => (
                        <span key={s} className="text-xs text-purple-500 border border-purple-800 px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-purple-200 text-sm line-clamp-2 opacity-80">{entry.content}</p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  )
}
