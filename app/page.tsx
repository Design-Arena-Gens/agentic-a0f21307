'use client'

import { useState } from 'react'
import { TrendingUp, Search, BarChart3, Target } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('search')
  const [companyName, setCompanyName] = useState('')
  const [sector, setSector] = useState('')
  const [marketCap, setMarketCap] = useState('')
  const [additionalInfo, setAdditionalInfo] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleAnalyze = async () => {
    if (!companyName) {
      alert('कृपया कंपनी का नाम दर्ज करें')
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyName,
          sector,
          marketCap,
          additionalInfo,
        }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Error:', error)
      alert('विश्लेषण में त्रुटि हुई। कृपया पुनः प्रयास करें।')
    } finally {
      setLoading(false)
    }
  }

  const handleSectorAnalysis = async () => {
    if (!sector) {
      alert('कृपया सेक्टर का नाम दर्ज करें')
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/sector-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sector }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Error:', error)
      alert('विश्लेषण में त्रुटि हुई। कृपया पुनः प्रयास करें।')
    } finally {
      setLoading(false)
    }
  }

  const getScoreClass = (score: number) => {
    if (score >= 75) return 'score-high'
    if (score >= 50) return 'score-medium'
    return 'score-low'
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🚀 Indian Multibagger Stock Predictor</h1>
        <p>AI के माध्यम से भारतीय शेयर बाजार में मल्टीबैगर स्टॉक्स की पहचान करें</p>
      </header>

      <div className="card">
        <div className="tab-container">
          <button
            className={`tab ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            🔍 कंपनी विश्लेषण
          </button>
          <button
            className={`tab ${activeTab === 'sector' ? 'active' : ''}`}
            onClick={() => setActiveTab('sector')}
          >
            📊 सेक्टर विश्लेषण
          </button>
        </div>

        {activeTab === 'search' ? (
          <>
            <div className="input-group">
              <label>कंपनी का नाम *</label>
              <input
                type="text"
                placeholder="उदाहरण: Reliance Industries, TCS, Infosys"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>सेक्टर</label>
              <select value={sector} onChange={(e) => setSector(e.target.value)}>
                <option value="">सेक्टर चुनें (वैकल्पिक)</option>
                <option value="IT">IT / Information Technology</option>
                <option value="Banking">Banking & Finance</option>
                <option value="Pharma">Pharmaceuticals</option>
                <option value="Auto">Automobile</option>
                <option value="FMCG">FMCG</option>
                <option value="Energy">Energy & Power</option>
                <option value="Telecom">Telecom</option>
                <option value="Metals">Metals & Mining</option>
                <option value="Realty">Real Estate</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>

            <div className="input-group">
              <label>मार्केट कैप</label>
              <select value={marketCap} onChange={(e) => setMarketCap(e.target.value)}>
                <option value="">मार्केट कैप चुनें (वैकल्पिक)</option>
                <option value="Large Cap">Large Cap (&gt;20,000 Cr)</option>
                <option value="Mid Cap">Mid Cap (5,000-20,000 Cr)</option>
                <option value="Small Cap">Small Cap (&lt;5,000 Cr)</option>
              </select>
            </div>

            <div className="input-group">
              <label>अतिरिक्त जानकारी</label>
              <textarea
                placeholder="कंपनी के बारे में कोई अतिरिक्त जानकारी जैसे हालिया समाचार, वित्तीय डेटा, आदि..."
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
              />
            </div>

            <button
              className="button"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? 'विश्लेषण हो रहा है...' : '🎯 मल्टीबैगर पोटेंशियल का विश्लेषण करें'}
            </button>
          </>
        ) : (
          <>
            <div className="input-group">
              <label>सेक्टर का नाम *</label>
              <select value={sector} onChange={(e) => setSector(e.target.value)}>
                <option value="">सेक्टर चुनें</option>
                <option value="IT">IT / Information Technology</option>
                <option value="Banking">Banking & Finance</option>
                <option value="Pharma">Pharmaceuticals</option>
                <option value="Auto">Automobile</option>
                <option value="FMCG">FMCG</option>
                <option value="Energy">Energy & Power</option>
                <option value="Telecom">Telecom</option>
                <option value="Metals">Metals & Mining</option>
                <option value="Realty">Real Estate</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>

            <button
              className="button"
              onClick={handleSectorAnalysis}
              disabled={loading}
            >
              {loading ? 'विश्लेषण हो रहा है...' : '📊 सेक्टर का विश्लेषण करें'}
            </button>
          </>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>AI विश्लेषण कर रहा है, कृपया प्रतीक्षा करें...</p>
          </div>
        )}

        {result && (
          <div className="result">
            <h3>{result.title || 'विश्लेषण परिणाम'}</h3>
            {result.score !== undefined && (
              <div>
                <span className={`score-badge ${getScoreClass(result.score)}`}>
                  मल्टीबैगर स्कोर: {result.score}/100
                </span>
              </div>
            )}
            <div className="result-content">
              {result.analysis && (
                <div dangerouslySetInnerHTML={{ __html: result.analysis.replace(/\n/g, '<br/>') }} />
              )}
            </div>
          </div>
        )}
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🤖</div>
          <h3>AI-Powered Analysis</h3>
          <p>उन्नत AI तकनीक से स्टॉक का गहन विश्लेषण</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📈</div>
          <h3>Fundamental Analysis</h3>
          <p>कंपनी के वित्तीय और व्यावसायिक मूल सिद्धांतों का विश्लेषण</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎯</div>
          <h3>Growth Prediction</h3>
          <p>भविष्य में मल्टीबैगर बनने की संभावना का आकलन</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏭</div>
          <h3>Sector Insights</h3>
          <p>विभिन्न सेक्टर्स के ट्रेंड और अवसरों की जानकारी</p>
        </div>
      </div>
    </div>
  )
}
