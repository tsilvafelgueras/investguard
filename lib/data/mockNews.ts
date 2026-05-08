import type { NewsItem } from '@/types/marketData';

export const MOCK_NEWS: NewsItem[] = [
  {
    title: 'El dólar blue y el MEP convergen: la brecha cambiaria se achica al mínimo del año',
    summary:
      'La brecha entre el dólar oficial y los tipos de cambio financieros cayó por debajo del 10%, el nivel más bajo desde la implementación del esquema actual. Analistas debaten si la convergencia es sostenible.',
    source: 'Ámbito Financiero',
    url: 'https://www.ambito.com',
    publishedAt: '2025-05-07T09:30:00Z',
    sentiment: 'neutral',
    tags: ['dólar', 'tipo de cambio', 'MEP', 'blue', 'brecha cambiaria'],
  },
  {
    title: 'Inflación de abril se ubica en 3.2%: el décimo mes consecutivo de desaceleración',
    summary:
      'El índice de precios al consumidor registró una suba del 3.2% en abril, consolidando la tendencia desinflacionaria. Los segmentos de alimentos y transporte fueron los que más contribuyeron.',
    source: 'Ámbito Financiero',
    url: 'https://www.ambito.com',
    publishedAt: '2025-05-06T12:00:00Z',
    sentiment: 'positive',
    tags: ['inflación', 'IPC', 'economía', 'precios'],
  },
  {
    title: 'Las acciones argentinas lideran las ganancias en LATAM: el Merval avanzó 12% en el mes',
    summary:
      'El índice Merval acumuló una suba del 12% en abril medido en dólares, ubicándose entre los mejores desempeños de la región. El sector bancario y energético fueron los principales impulsores.',
    source: 'Rava Bursátil',
    url: 'https://www.rava.com',
    publishedAt: '2025-05-05T15:00:00Z',
    sentiment: 'positive',
    tags: ['Merval', 'acciones', 'bolsa', 'mercado local', 'LATAM'],
  },
  {
    title: 'Bitcoin supera los USD 95.000: ETFs institucionales siguen captando flujo',
    summary:
      'Bitcoin alcanzó un nuevo máximo del año impulsado por la entrada sostenida de capital institucional a través de ETFs al contado aprobados en EEUU. El volumen operado en exchanges regulados marcó récord.',
    source: 'Rava Bursátil',
    url: 'https://www.rava.com',
    publishedAt: '2025-05-04T18:00:00Z',
    sentiment: 'positive',
    tags: ['Bitcoin', 'cripto', 'ETF', 'institucional', 'criptomonedas'],
  },
  {
    title: 'La tasa de política monetaria se mantiene: el BCRA no modifica el esquema actual',
    summary:
      'El Banco Central ratificó su política de tasas tras la reunión de directorio. La tasa de referencia permanece en niveles que buscan equilibrar la desaceleración inflacionaria con el sostenimiento del crédito.',
    source: 'Ámbito Financiero',
    url: 'https://www.ambito.com',
    publishedAt: '2025-05-03T11:00:00Z',
    sentiment: 'neutral',
    tags: ['BCRA', 'tasa', 'política monetaria', 'macroeconomía'],
  },
  {
    title: 'Nvidia volvió a superar estimaciones: la demanda de chips para IA no muestra señales de freno',
    summary:
      'Nvidia reportó resultados que superaron las proyecciones del mercado por décimo trimestre consecutivo. La demanda de GPUs para centros de datos sigue siendo el principal motor de crecimiento.',
    source: 'Investopedia',
    url: 'https://www.investopedia.com',
    publishedAt: '2025-05-02T20:00:00Z',
    sentiment: 'positive',
    tags: ['Nvidia', 'NVDA', 'tecnología', 'IA', 'resultados trimestrales'],
  },
  {
    title: 'YPF acelera inversiones en Vaca Muerta: espera duplicar producción para 2027',
    summary:
      'YPF anunció un plan de inversiones de USD 3.000 millones para los próximos dos años orientado al desarrollo de Vaca Muerta. El proyecto GNL avanza con el acuerdo con Chevron como principal respaldo.',
    source: 'Ámbito Financiero',
    url: 'https://www.ambito.com',
    publishedAt: '2025-05-01T09:00:00Z',
    sentiment: 'positive',
    tags: ['YPF', 'Vaca Muerta', 'petróleo', 'energía', 'GNL'],
  },
  {
    title: 'El riesgo país argentino cae a 650 puntos: el mercado descuenta continuidad del programa económico',
    summary:
      'El EMBI+ de Argentina perforó los 650 puntos básicos, nivel no visto desde 2019. La mejora refleja mayor confianza del mercado en la continuidad del plan de ajuste y el cumplimiento de metas con el FMI.',
    source: 'Rava Bursátil',
    url: 'https://www.rava.com',
    publishedAt: '2025-04-30T16:00:00Z',
    sentiment: 'positive',
    tags: ['riesgo país', 'EMBI', 'deuda', 'FMI', 'bonos soberanos'],
  },
  {
    title: 'Los fondos comunes de inversión captaron récord en abril: $180.000 millones netos',
    summary:
      'La industria de FCI registró su mejor mes en captaciones netas. Los fondos de money market y renta mixta lideraron las entradas, en un contexto de mayor confianza del ahorrista minorista.',
    source: 'Ámbito Financiero',
    url: 'https://www.ambito.com',
    publishedAt: '2025-04-29T13:00:00Z',
    sentiment: 'positive',
    tags: ['FCI', 'fondos comunes', 'ahorro', 'inversión minorista'],
  },
  {
    title: 'Tesla enfrenta presión competitiva en China: BYD supera en ventas por tercer trimestre',
    summary:
      'Tesla reportó una caída del 8% en sus ventas globales del primer trimestre, con la pérdida de participación de mercado en China como principal preocupación. BYD consolidó su liderazgo en el segmento.',
    source: 'Investopedia',
    url: 'https://www.investopedia.com',
    publishedAt: '2025-04-28T17:00:00Z',
    sentiment: 'negative',
    tags: ['Tesla', 'TSLA', 'autos eléctricos', 'China', 'BYD'],
  },
];
