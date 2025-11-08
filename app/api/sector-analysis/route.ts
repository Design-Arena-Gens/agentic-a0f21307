import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { sector } = await request.json()

    if (!sector) {
      return NextResponse.json(
        { error: 'सेक्टर का नाम आवश्यक है' },
        { status: 400 }
      )
    }

    const analysis = generateSectorAnalysis(sector)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Sector analysis error:', error)
    return NextResponse.json(
      { error: 'सेक्टर विश्लेषण में त्रुटि हुई' },
      { status: 500 }
    )
  }
}

function generateSectorAnalysis(sector: string) {
  const score = calculateSectorScore(sector)

  const sectorData: { [key: string]: any } = {
    'IT': {
      outlook: 'बहुत सकारात्मक',
      topCompanies: 'TCS, Infosys, HCL Tech, Tech Mahindra, Wipro',
      growth: '12-15% CAGR',
      drivers: 'डिजिटल ट्रांसफॉर्मेशन, क्लाउड एडॉप्शन, AI/ML',
      opportunities: 'AI सेवाएं, साइबर सिक्योरिटी, क्लाउड माइग्रेशन, डेटा एनालिटिक्स',
      risks: 'मुद्रा उतार-चढ़ाव, वीजा नियम, वैश्विक मंदी',
    },
    'Banking': {
      outlook: 'सकारात्मक',
      topCompanies: 'HDFC Bank, ICICI Bank, Axis Bank, Kotak Mahindra, SBI',
      growth: '10-12% CAGR',
      drivers: 'डिजिटल बैंकिंग, ऋण वृद्धि, आर्थिक विकास',
      opportunities: 'रिटेल लोन, डिजिटल पेमेंट्स, वेल्थ मैनेजमेंट',
      risks: 'NPA, ब्याज दर परिवर्तन, नियामक बदलाव',
    },
    'Pharma': {
      outlook: 'बहुत सकारात्मक',
      topCompanies: 'Sun Pharma, Dr. Reddy\'s, Cipla, Lupin, Aurobindo',
      growth: '8-12% CAGR',
      drivers: 'जेनेरिक्स निर्यात, घरेलू बाजार विस्तार, नई दवाएं',
      opportunities: 'बायोसिमिलर्स, कॉन्ट्रैक्ट मैन्युफैक्चरिंग, US निर्यात',
      risks: 'नियामक अनुमोदन, पेटेंट मुद्दे, मूल्य दबाव',
    },
    'Auto': {
      outlook: 'सकारात्मक',
      topCompanies: 'Maruti Suzuki, Tata Motors, M&M, Bajaj Auto, Hero MotoCorp',
      growth: '10-15% CAGR',
      drivers: 'EV क्रांति, निर्यात वृद्धि, प्रीमियम सेगमेंट',
      opportunities: 'इलेक्ट्रिक वाहन, घटक निर्माण, निर्यात',
      risks: 'कच्चे माल की कीमतें, सरकारी नीतियां, EV ट्रांजिशन',
    },
    'FMCG': {
      outlook: 'स्थिर',
      topCompanies: 'HUL, ITC, Nestle, Britannia, Dabur',
      growth: '7-10% CAGR',
      drivers: 'शहरीकरण, बढ़ती आय, ब्रांड शक्ति',
      opportunities: 'ग्रामीण विस्तार, प्रीमियम उत्पाद, ई-कॉमर्स',
      risks: 'कच्चे माल की कीमतें, प्रतिस्पर्धा, उपभोक्ता प्राथमिकताएं',
    },
    'Energy': {
      outlook: 'मिश्रित',
      topCompanies: 'Reliance, ONGC, Power Grid, NTPC, Coal India',
      growth: '5-8% CAGR',
      drivers: 'ऊर्जा मांग, नवीकरणीय ऊर्जा, विद्युतीकरण',
      opportunities: 'सौर ऊर्जा, पवन ऊर्जा, ग्रीन हाइड्रोजन',
      risks: 'तेल कीमतें, नियामक परिवर्तन, ग्लोबल एनर्जी ट्रांजिशन',
    },
    'Telecom': {
      outlook: 'सकारात्मक',
      topCompanies: 'Bharti Airtel, Reliance Jio, Vodafone Idea',
      growth: '8-12% CAGR',
      drivers: '5G रोलआउट, डेटा खपत, डिजिटल सेवाएं',
      opportunities: '5G सेवाएं, IoT, एंटरप्राइज सॉल्यूशंस',
      risks: 'उच्च कैपेक्स, प्रतिस्पर्धा, नियामक मुद्दे',
    },
    'Metals': {
      outlook: 'चक्रीय',
      topCompanies: 'Tata Steel, JSW Steel, Hindalco, Vedanta',
      growth: 'चक्रीय (5-15%)',
      drivers: 'इंफ्रा खर्च, वैश्विक मांग, चीन की नीतियां',
      opportunities: 'बुनियादी ढांचा, निर्माण, निर्यात',
      risks: 'कमोडिटी कीमतें, वैश्विक मंदी, पर्यावरण नियम',
    },
    'Realty': {
      outlook: 'सुधार चरण',
      topCompanies: 'DLF, Godrej Properties, Oberoi Realty, Brigade',
      growth: '10-15% CAGR',
      drivers: 'शहरीकरण, आवास मांग, व्यावसायिक स्थान',
      opportunities: 'मेट्रो शहर विस्तार, प्रीमियम आवास, REITs',
      risks: 'नियामक, वित्तपोषण, निष्पादन जोखिम',
    },
    'Infrastructure': {
      outlook: 'बहुत सकारात्मक',
      topCompanies: 'L&T, UltraTech, Adani Ports, IRB Infrastructure',
      growth: '15-20% CAGR',
      drivers: 'सरकारी खर्च, राष्ट्रीय अवसंरचना पाइपलाइन',
      opportunities: 'सड़क, रेलवे, बंदरगाह, मेट्रो परियोजनाएं',
      risks: 'परियोजना देरी, वित्तपोषण, नीति परिवर्तन',
    },
  }

  const data = sectorData[sector] || {
    outlook: 'विश्लेषण आवश्यक',
    topCompanies: 'सेक्टर विशिष्ट शीर्ष कंपनियां',
    growth: 'डेटा संग्रह आवश्यक',
    drivers: 'क्षेत्र विशिष्ट ड्राइवर',
    opportunities: 'विश्लेषण आवश्यक',
    risks: 'विस्तृत अध्ययन आवश्यक',
  }

  const analysis = `
<strong>🏭 ${sector} सेक्टर विश्लेषण</strong>

<strong>📊 समग्र आउटलुक:</strong> ${data.outlook}

<strong>🏆 शीर्ष कंपनियां:</strong>
${data.topCompanies}

<strong>📈 अनुमानित वृद्धि:</strong> ${data.growth}

<strong>🚀 मुख्य विकास चालक:</strong>
${data.drivers}

<strong>💡 निवेश अवसर:</strong>
${data.opportunities}

<strong>⚠️ जोखिम कारक:</strong>
${data.risks}

<strong>🎯 मल्टीबैगर खोज रणनीति:</strong>
• मजबूत बैलेंस शीट वाली कंपनियां खोजें
• उच्च ROE और ROCE वाली कंपनियां चुनें
• सेक्टर में नवाचार करने वाली कंपनियां
• प्रबंधन की गुणवत्ता की जांच करें
• कम debt-to-equity अनुपात देखें
• लगातार राजस्व और लाभ वृद्धि

<strong>📅 निवेश समय सीमा:</strong>
${sector === 'IT' || sector === 'Pharma' || sector === 'Infrastructure' ? '5-10 साल (उच्च संभावना)' : '7-15 साल (मध्यम से उच्च संभावना)'}

<strong>💼 पोर्टफोलियो आवंटन:</strong>
${getPortfolioAllocation(sector)}

<strong>⚠️ महत्वपूर्ण:</strong> यह विश्लेषण सामान्य जानकारी पर आधारित है। निवेश से पहले व्यक्तिगत कंपनियों का गहन विश्लेषण करें और वित्तीय सलाहकार से परामर्श लें।
  `

  return {
    title: `${sector} सेक्टर - मल्टीबैगर अवसर विश्लेषण`,
    score,
    analysis,
  }
}

function calculateSectorScore(sector: string): number {
  const sectorScores: { [key: string]: number } = {
    'IT': 85,
    'Pharma': 82,
    'Infrastructure': 80,
    'Auto': 75,
    'Telecom': 72,
    'Banking': 70,
    'Energy': 65,
    'FMCG': 60,
    'Metals': 55,
    'Realty': 68,
  }
  return sectorScores[sector] || 60
}

function getPortfolioAllocation(sector: string): string {
  const highGrowth = ['IT', 'Pharma', 'Infrastructure', 'Auto']

  if (highGrowth.includes(sector)) {
    return '15-25% (आक्रामक निवेशकों के लिए)\n10-15% (संतुलित निवेशकों के लिए)'
  } else {
    return '10-15% (आक्रामक निवेशकों के लिए)\n5-10% (संतुलित निवेशकों के लिए)'
  }
}
