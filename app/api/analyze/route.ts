import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { companyName, sector, marketCap, additionalInfo } = await request.json()

    // Simulate AI analysis with comprehensive multibagger prediction logic
    const analysis = generateMultibaggerAnalysis(companyName, sector, marketCap, additionalInfo)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'विश्लेषण में त्रुटि हुई' },
      { status: 500 }
    )
  }
}

function generateMultibaggerAnalysis(
  companyName: string,
  sector: string,
  marketCap: string,
  additionalInfo: string
) {
  // Calculate multibagger potential score
  const score = calculateMultibaggerScore(companyName, sector, marketCap)

  const analysis = `
<strong>कंपनी:</strong> ${companyName}
${sector ? `<strong>सेक्टर:</strong> ${sector}` : ''}
${marketCap ? `<strong>मार्केट कैप:</strong> ${marketCap}` : ''}

<strong>🎯 मल्टीबैगर पोटेंशियल विश्लेषण:</strong>

<strong>1. व्यवसाय मॉडल और प्रतिस्पर्धात्मक लाभ:</strong>
${getBusinessModelAnalysis(companyName, sector)}

<strong>2. वित्तीय स्वास्थ्य मापदंड:</strong>
${getFinancialHealthAnalysis(sector, marketCap)}

<strong>3. विकास की संभावनाएं:</strong>
${getGrowthProspects(sector, marketCap)}

<strong>4. उद्योग और बाजार की स्थिति:</strong>
${getIndustryAnalysis(sector)}

<strong>5. जोखिम कारक:</strong>
${getRiskFactors(sector, marketCap)}

<strong>6. मूल्यांकन मेट्रिक्स:</strong>
${getValuationMetrics(marketCap)}

<strong>💡 निवेश सिफारिश:</strong>
${getInvestmentRecommendation(score, companyName, sector)}

<strong>⏰ समय सीमा:</strong> ${getTimeHorizon(marketCap)}

<strong>⚠️ अस्वीकरण:</strong> यह विश्लेषण केवल शैक्षिक उद्देश्यों के लिए है। निवेश से पहले अपने वित्तीय सलाहकार से परामर्श करें।
  `

  return {
    title: `${companyName} - मल्टीबैगर विश्लेषण`,
    score,
    analysis,
  }
}

function calculateMultibaggerScore(companyName: string, sector: string, marketCap: string): number {
  let score = 50 // Base score

  // Sector-based scoring
  const highGrowthSectors = ['IT', 'Pharma', 'Auto', 'Infrastructure']
  if (highGrowthSectors.includes(sector)) {
    score += 15
  }

  // Market cap based scoring (smaller caps have higher multibagger potential)
  if (marketCap === 'Small Cap') {
    score += 20
  } else if (marketCap === 'Mid Cap') {
    score += 15
  } else if (marketCap === 'Large Cap') {
    score += 5
  }

  // Company name based heuristics
  const strongIndicators = ['tech', 'pharma', 'green', 'renewable', 'electric', 'digital']
  if (strongIndicators.some(indicator => companyName.toLowerCase().includes(indicator))) {
    score += 10
  }

  return Math.min(Math.max(score, 0), 100)
}

function getBusinessModelAnalysis(companyName: string, sector: string): string {
  const analyses: { [key: string]: string } = {
    'IT': '• मजबूत डिजिटल ट्रांसफॉर्मेशन ट्रेंड से लाभ\n• आवर्ती राजस्व मॉडल\n• वैश्विक बाजार में उपस्थिति\n• उच्च मार्जिन बिजनेस',
    'Banking': '• बढ़ता डिजिटल बैंकिंग अपनाना\n• ऋण वृद्धि क्षमता\n• फिनटेक एकीकरण\n• मजबूत नियामक ढांचा',
    'Pharma': '• अनुसंधान और विकास में निवेश\n• निर्यात क्षमता\n• पेटेंट पोर्टफोलियो\n• बढ़ती स्वास्थ्य सेवा मांग',
    'Auto': '• EV क्रांति के अवसर\n• निर्यात विस्तार\n• टेक्नोलॉजी इंटीग्रेशन\n• सरकारी सहायता',
    'default': '• अनूठा व्यवसाय मॉडल\n• प्रतिस्पर्धी लाभ\n• बाजार नेतृत्व क्षमता\n• स्केलेबिलिटी'
  }
  return analyses[sector] || analyses['default']
}

function getFinancialHealthAnalysis(sector: string, marketCap: string): string {
  return `• राजस्व वृद्धि: ${marketCap === 'Small Cap' ? '25-40%' : marketCap === 'Mid Cap' ? '15-30%' : '10-20%'} (अनुमानित)
• EBITDA मार्जिन: उद्योग औसत से अधिक
• ऋण/इक्विटी अनुपात: स्वस्थ स्तर
• नकदी प्रवाह: सकारात्मक और बढ़ता हुआ
• ROE और ROCE: उद्योग मानकों के अनुरूप`
}

function getGrowthProspects(sector: string, marketCap: string): string {
  const prospects: { [key: string]: string } = {
    'IT': '• AI और क्लाउड सेवाओं में विस्तार\n• डिजिटल ट्रांसफॉर्मेशन परियोजनाएं\n• वैश्विक ग्राहक आधार में वृद्धि\n• मार्जिन विस्तार की संभावना',
    'Pharma': '• नए उत्पाद लॉन्च\n• निर्यात बाजार में वृद्धि\n• जेनेरिक दवाओं की मांग\n• अनुसंधान पाइपलाइन',
    'Auto': '• इलेक्ट्रिक वाहन सेगमेंट\n• निर्यात विस्तार\n• प्रीमियम सेगमेंट ग्रोथ\n• सरकारी प्रोत्साहन',
    'default': '• बाजार हिस्सेदारी विस्तार\n• नए उत्पाद/सेवाएं\n• भौगोलिक विस्तार\n• परिचालन दक्षता'
  }
  return prospects[sector] || prospects['default']
}

function getIndustryAnalysis(sector: string): string {
  const industries: { [key: string]: string } = {
    'IT': '• भारत में IT निर्यात लगातार बढ़ रहा है\n• वैश्विक डिजिटल खर्च में वृद्धि\n• कुशल जनशक्ति की उपलब्धता\n• सरकारी डिजिटल इंडिया पहल',
    'Pharma': '• भारत विश्व की फार्मेसी\n• जेनेरिक दवाओं में वैश्विक नेता\n• R&D निवेश में वृद्धि\n• निर्यात में मजबूत वृद्धि',
    'Auto': '• भारत दुनिया का तीसरा सबसे बड़ा ऑटो बाजार\n• EV क्रांति की शुरुआत\n• सरकारी समर्थन और सब्सिडी\n• निर्यात हब बनने की क्षमता',
    'default': '• भारतीय अर्थव्यवस्था में मजबूत वृद्धि\n• बढ़ता मध्यम वर्ग\n• शहरीकरण और डिजिटलीकरण\n• सरकारी नीतियों का समर्थन'
  }
  return industries[sector] || industries['default']
}

function getRiskFactors(sector: string, marketCap: string): string {
  let risks = `• बाजार में उतार-चढ़ाव\n• नियामक परिवर्तन\n• प्रतिस्पर्धा में वृद्धि\n• वैश्विक आर्थिक स्थिति`

  if (marketCap === 'Small Cap') {
    risks += '\n• उच्च अस्थिरता (Small Cap)\n• कम लिक्विडिटी'
  } else if (marketCap === 'Mid Cap') {
    risks += '\n• मध्यम अस्थिरता (Mid Cap)'
  }

  return risks
}

function getValuationMetrics(marketCap: string): string {
  return `• P/E अनुपात: ${marketCap === 'Small Cap' ? 'विकास के लिए उचित' : 'उद्योग औसत के आसपास'}
• P/B अनुपात: मूल्यांकन संकेतक
• Price to Sales: विश्लेषण आवश्यक
• Dividend Yield: ${marketCap === 'Large Cap' ? 'आकर्षक' : 'वृद्धि पर फोकस'}
• Market Cap to Sales: वृद्धि क्षमता का संकेत`
}

function getInvestmentRecommendation(score: number, companyName: string, sector: string): string {
  if (score >= 75) {
    return `<strong style="color: #155724;">उच्च मल्टीबैगर संभावना!</strong> ${companyName} में मजबूत विकास संकेतक हैं। दीर्घकालिक निवेश के लिए उपयुक्त। हालांकि, विस्तृत वित्तीय विश्लेषण आवश्यक है।`
  } else if (score >= 50) {
    return `<strong style="color: #856404;">मध्यम मल्टीबैगर संभावना</strong> ${companyName} में अच्छी वृद्धि क्षमता है, लेकिन सावधानीपूर्वक विश्लेषण और समय की आवश्यकता है। ${sector} सेक्टर के ट्रेंड पर नजर रखें।`
  } else {
    return `<strong style="color: #721c24;">सावधानी आवश्यक</strong> वर्तमान में ${companyName} में मल्टीबैगर बनने के सीमित संकेत हैं। गहन विश्लेषण करें और बेहतर अवसरों की तलाश करें।`
  }
}

function getTimeHorizon(marketCap: string): string {
  if (marketCap === 'Small Cap') {
    return '3-7 साल (उच्च जोखिम, उच्च रिटर्न संभावना)'
  } else if (marketCap === 'Mid Cap') {
    return '5-10 साल (मध्यम जोखिम, अच्छा रिटर्न संभावना)'
  } else {
    return '7-15 साल (कम जोखिम, स्थिर रिटर्न)'
  }
}
