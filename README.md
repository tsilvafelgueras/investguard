# InvestGuard

**Asesor digital de inversiones para jóvenes inversores**

Proyecto académico desarrollado para la materia **Tecnología para las Finanzas**.

---

## 1. Descripción del problema

Los jóvenes inversores enfrentan una barrera de entrada al mercado financiero: no saben dónde ni cómo invertir según su situación particular. Las plataformas existentes (bancos, brokers) ofrecen productos y ejecutan operaciones, pero no proveen un análisis previo orientado al perfil del usuario. Las redes sociales y los grupos de inversión online generan ruido de mercado que lleva a decisiones impulsivas, sin fundamento y desalineadas con el objetivo real del inversor.

---

## 2. Solución propuesta

InvestGuard es un agente consejero que:

1. **Captura el perfil financiero** del usuario: objetivo, plazo, tolerancia al riesgo, necesidad de liquidez, moneda de referencia.
2. **Consulta datos reales** de mercado: cotizaciones del dólar (DolarAPI), noticias (GNews/mock), datos de activos.
3. **Procesa la información** mediante un motor de scoring con tres indicadores:
   - **Risk Score**: riesgo real del activo para ese perfil específico.
   - **Goal Fit Score**: coherencia entre el activo/estrategia y el objetivo.
   - **Market Noise Score**: probabilidad de que la decisión esté influenciada por ruido externo.
4. **Genera una recomendación razonada** con estrategia, alertas, alternativas y conclusión accionable.

---

## 3. Diferencial frente a bancos, brokers y asesores tradicionales

| | Banco / Broker | InvestGuard |
|---|---|---|
| **Función principal** | Ofrecer productos, ejecutar operaciones | Evaluar si una inversión es conveniente |
| **Orientación** | Producto → Cliente | Cliente → Producto |
| **Transparencia** | Incentivo en venta/comisión | Sin conflicto de interés comercial |
| **Análisis previo** | Genérico o ausente | Personalizado por perfil y objetivo |
| **Fuente de datos** | Interna | APIs externas + motor de análisis |
| **Costo** | Incluido en producto | Gratuito (prototipo académico) |

---

## 4. Fuentes y APIs contempladas

| Fuente | Uso | Estado |
|---|---|---|
| [DolarAPI](https://dolarapi.com) | Cotizaciones en tiempo real (sin key) | Activo |
| [GNews](https://gnews.io) | Noticias financieras en español | Requiere key gratuita |
| [Alpha Vantage](https://www.alphavantage.co) | Datos históricos de acciones | Requiere key gratuita |
| [Finnhub](https://finnhub.io) | Noticias y sentimiento | Requiere key |
| [YouTube Data API](https://developers.google.com/youtube) | Videos del canal de análisis | Requiere key |
| [CoinGecko](https://coingecko.com) | Precios de criptoactivos (sin key básico) | En roadmap |
| [Ámbito Financiero](https://ambito.com) | Referencia de noticias económicas AR | Mock |
| [Rava Bursátil](https://rava.com) | Datos de mercado local | Mock |

---

## 5. Arquitectura del proyecto

```
investguard/
├── app/
│   ├── api/analyze/route.ts     # Endpoint POST que procesa el análisis
│   ├── layout.tsx               # Layout raíz con WizardProvider
│   └── page.tsx                 # Wizard multi-step + pantalla de resultados
├── components/
│   ├── DisclaimerBox.tsx        # Banner de disclaimer académico
│   ├── HeroSection.tsx          # Landing con propuesta de valor
│   ├── UserProfileForm.tsx      # Paso 1: perfil del usuario
│   ├── InvestmentGoalForm.tsx   # Paso 2: objetivo, plazo, riesgo
│   ├── InvestmentIdeaForm.tsx   # Paso 3: modo y activo a evaluar
│   ├── RecommendationPanel.tsx  # Veredicto + estrategia en barras
│   ├── RiskBreakdown.tsx        # 3 ScoreCards + detalles
│   ├── ScoreCard.tsx            # Score visual con barra de color
│   ├── AssetComparisonTable.tsx # Tabla comparativa de alternativas
│   ├── MarketContextPanel.tsx   # Cotizaciones + macro
│   ├── NewsPanel.tsx            # Feed de noticias con sentimiento
│   └── SourceList.tsx           # Fuentes consultadas (live/mock)
├── context/
│   └── WizardContext.tsx        # Estado global del wizard
├── lib/
│   ├── data/                    # Fetchers + datos mock
│   ├── scoring/                 # 5 módulos de scoring
│   ├── recommendation/          # Orquestador + comparativa
│   └── explanation/             # Warnings, reasoning, action plan
└── types/                       # TypeScript interfaces centralizadas
```

---

## 6. Lógica de scoring

### Risk Score (0–100, alto = más riesgo)
Combina: volatilidad del activo × 0.25, penalización por liquidez × 0.20, complejidad × 0.10, riesgo cambiario × 0.15, concentración × 0.10, desajuste de plazo × 0.10, tolerancia a pérdidas × 0.05, riesgo macro × 0.05.

### Goal Fit Score (0–100, alto = mejor alineación)
Combina: coherencia del objetivo × 0.30, ajuste de plazo × 0.25, liquidez × 0.20, moneda × 0.15, tolerancia al riesgo × 0.10.

### Market Noise Score (0–100, alto = mayor alerta)
Combina: suba reciente de precio × 0.25, exposición mediática × 0.25, fuente de la idea × 0.20, debilidad del motivo × 0.15, momentum de 30 días × 0.10, sentimiento × 0.05.

### Veredicto final
| Condición | Veredicto |
|---|---|
| GoalFit < 30 | No conveniente |
| Risk > 75 + tolerancia baja | No conveniente |
| GoalFit >= 65 + Risk < 40 | Conveniente |
| GoalFit >= 65 + Risk < 65 | Conveniente con cautela |
| Noise > 70 + GoalFit < 60 | Solo como posición menor |
| GoalFit >= 40 + Risk <= 65 | Conveniente con cautela |
| Resto | Requiere mayor análisis |

---

## 7. Limitaciones del MVP

- Los datos de activos son **mock** (simulados con valores realistas). La arquitectura está lista para conectar APIs reales.
- El motor de scoring es **determinístico** (basado en reglas). La versión siguiente podría incorporar modelos estadísticos o ML.
- No se almacena ningún dato del usuario. No hay base de datos ni autenticación.
- Las recomendaciones son **orientativas** y no constituyen asesoramiento financiero regulado.
- Los indicadores macroeconómicos (inflación, tasa) están hardcodeados a valores de referencia.

---

## 8. Cómo correr el proyecto

### Requisitos
- Node.js 18 o superior
- npm

### Instalación

```bash
cd investguard
npm install
```

### Variables de entorno (opcional)

```bash
cp .env.local.example .env.local
# Editá .env.local y completá las keys que quieras usar
```

### Desarrollo

```bash
npm run dev
# Abre http://localhost:3000
```

### Build de producción

```bash
npm run build
npm start
```

---

## 9. Próximos pasos

- [ ] Integrar DolarAPI en la pantalla de resultados (actualmente en el backend)
- [ ] Conectar GNews o RSS de Ámbito/Rava para noticias en tiempo real
- [ ] Agregar datos históricos de precios con Alpha Vantage o CoinGecko
- [ ] Implementar modo comparación: analizar 2 activos en paralelo
- [ ] Agregar historial de análisis con localStorage
- [ ] Crear versión exportable en PDF para presentar el análisis
- [ ] Integrar YouTube Data API para videos del canal de referencia
- [ ] Añadir tests automatizados para el motor de scoring
- [ ] Migrar a modelo híbrido: scoring + LLM para generación de texto más natural
