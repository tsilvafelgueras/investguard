import type { UserProfile } from '@/types/userProfile';
import type { PortfolioAllocation } from '@/types/recommendation';

export function calculatePortfolioSuggestion(profile: UserProfile): PortfolioAllocation[] {
  const { objective, riskTolerance, timeHorizon, liquidityNeed, referenceCurrency } = profile;

  const isShortTerm = timeHorizon === 'lt3m' || timeHorizon === '3to12m';
  const needsHighLiquidity = liquidityNeed === 'high';
  const wantsDollars = referenceCurrency === 'usd' || referenceCurrency === 'mixed';

  if (objective === 'emergency_fund' || (objective === 'save' && isShortTerm && riskTolerance === 'low')) {
    return [
      {
        category: 'Instrumentos de alta liquidez',
        percentage: 70,
        description: 'Fondos de money market o cauciones para rescate inmediato',
        exampleAssets: ['Money Market FCI', 'Caución bursátil'],
      },
      {
        category: 'Cobertura cambiaria',
        percentage: 20,
        description: 'Exposición moderada en dólares para preservar valor',
        exampleAssets: ['Dólar MEP'],
      },
      {
        category: 'Renta fija corto plazo',
        percentage: 10,
        description: 'Letras o plazos fijos ajustables',
        exampleAssets: ['LETE', 'Plazo fijo UVA'],
      },
    ];
  }

  if (objective === 'save_usd' || (wantsDollars && !isShortTerm)) {
    const equity = riskTolerance === 'high' ? 30 : riskTolerance === 'medium' ? 15 : 5;
    return [
      {
        category: 'Dolarización directa',
        percentage: 50,
        description: 'Acceso a dólares a través del mercado de capitales',
        exampleAssets: ['Dólar MEP', 'Dólar CCL'],
      },
      {
        category: 'Activos en dólares',
        percentage: 50 - equity,
        description: 'Instrumentos que cotizan en USD o ajustan por tipo de cambio',
        exampleAssets: ['CEDEARs blue-chip', 'ETF SPY/QQQ', 'Bonos en USD'],
      },
      {
        category: 'Activos de crecimiento',
        percentage: equity,
        description: 'Exposición a upside con mayor riesgo',
        exampleAssets: ['CEDEARs tecnológicos', 'Acciones locales líderes'],
      },
    ].filter((a) => a.percentage > 0);
  }

  if (objective === 'beat_inflation') {
    return [
      {
        category: 'Instrumentos indexados',
        percentage: 40,
        description: 'Ajustan por CER/UVA, protegiendo contra inflación',
        exampleAssets: ['Bonos CER', 'Plazo fijo UVA', 'FCI CER'],
      },
      {
        category: 'Cobertura cambiaria',
        percentage: 30,
        description: 'Activos en dólares como protección adicional',
        exampleAssets: ['Dólar MEP', 'CEDEARs'],
      },
      {
        category: 'Renta variable moderada',
        percentage: 20,
        description: 'Acciones o fondos con potencial de superar inflación',
        exampleAssets: ['FCI Mixto', 'Acciones líderes'],
      },
      {
        category: 'Liquidez',
        percentage: 10,
        description: 'Reserva operativa',
        exampleAssets: ['Money Market'],
      },
    ];
  }

  if (objective === 'long_term' || objective === 'high_risk') {
    const cashPct = needsHighLiquidity ? 15 : 5;
    const bondPct = riskTolerance === 'high' ? 10 : 20;
    const equityPct = 100 - cashPct - bondPct;

    return [
      {
        category: 'Renta variable internacional',
        percentage: Math.round(equityPct * 0.5),
        description: 'ETFs o CEDEARs de mercados desarrollados',
        exampleAssets: ['SPY', 'QQQ', 'AAPL CEDEAR', 'NVDA CEDEAR'],
      },
      {
        category: 'Renta variable local',
        percentage: Math.round(equityPct * 0.3),
        description: 'Acciones argentinas con potencial de crecimiento',
        exampleAssets: ['YPF', 'GGAL', 'Merval líderes'],
      },
      {
        category: 'Activos alternativos',
        percentage: Math.round(equityPct * 0.2),
        description: 'Exposición diversificada a activos no correlacionados',
        exampleAssets: ['Bitcoin', 'Ethereum', 'ETFs temáticos'],
      },
      {
        category: 'Renta fija',
        percentage: bondPct,
        description: 'Bonos soberanos o corporativos como ancla del portafolio',
        exampleAssets: ['AL30', 'GD30', 'Bonos corporativos'],
      },
      {
        category: 'Liquidez',
        percentage: cashPct,
        description: 'Reserva para aprovechar oportunidades',
        exampleAssets: ['Money Market', 'Caución'],
      },
    ];
  }

  if (objective === 'first_portfolio') {
    return [
      {
        category: 'Base conservadora',
        percentage: 40,
        description: 'Instrumentos de bajo riesgo para estabilizar la cartera',
        exampleAssets: ['Money Market', 'Caución', 'FCI Mixto'],
      },
      {
        category: 'Cobertura cambiaria',
        percentage: 25,
        description: 'Dolarización parcial para proteger el capital',
        exampleAssets: ['Dólar MEP', 'CEDEARs defensivos'],
      },
      {
        category: 'Crecimiento moderado',
        percentage: 25,
        description: 'Activos con potencial sin excesiva volatilidad',
        exampleAssets: ['AAPL CEDEAR', 'SPY ETF', 'FCI Renta Mixta'],
      },
      {
        category: 'Aprendizaje activo',
        percentage: 10,
        description: 'Porción pequeña para explorar activos de mayor riesgo',
        exampleAssets: ['NVDA CEDEAR', 'Acciones locales'],
      },
    ];
  }

  return [
    {
      category: 'Instrumentos líquidos',
      percentage: 50,
      description: 'Base estable y accesible',
      exampleAssets: ['Money Market', 'Caución'],
    },
    {
      category: 'Cobertura y renta',
      percentage: 30,
      description: 'Protección y rendimiento moderado',
      exampleAssets: ['Dólar MEP', 'FCI Mixto', 'Bonos CER'],
    },
    {
      category: 'Crecimiento',
      percentage: 15,
      description: 'Exposición a activos de mayor potencial',
      exampleAssets: ['CEDEARs', 'ETFs', 'Acciones locales'],
    },
    {
      category: 'Alto riesgo',
      percentage: 5,
      description: 'Solo si hay tolerancia y horizonte adecuado',
      exampleAssets: ['Cripto', 'Acciones volátiles'],
    },
  ];
}
