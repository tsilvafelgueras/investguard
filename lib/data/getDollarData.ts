import type { DollarQuotes } from '@/types/marketData';

const MOCK_DOLLAR: DollarQuotes = {
  oficial: 1142,
  blue: 1235,
  mep: 1248,
  ccl: 1265,
  crypto: 1270,
  tarjeta: 1825,
  lastUpdated: new Date().toISOString(),
  source: 'mock',
};

interface DolarApiResponse {
  casa: string;
  nombre: string;
  compra: number;
  venta: number;
  fechaActualizacion: string;
}

export async function getDollarData(): Promise<DollarQuotes> {
  try {
    const res = await fetch('https://dolarapi.com/v1/dolares', {
      next: { revalidate: 300 },
    });

    if (!res.ok) throw new Error('DolarAPI response not ok');

    const data: DolarApiResponse[] = await res.json();

    const find = (casa: string) => data.find((d) => d.casa === casa);

    const oficial = find('oficial');
    const blue = find('blue');
    const mep = find('bolsa');
    const ccl = find('contadoconliqui');
    const crypto = find('cripto');
    const tarjeta = find('tarjeta');

    return {
      oficial: oficial?.venta ?? MOCK_DOLLAR.oficial,
      blue: blue?.venta ?? MOCK_DOLLAR.blue,
      mep: mep?.venta ?? MOCK_DOLLAR.mep,
      ccl: ccl?.venta ?? MOCK_DOLLAR.ccl,
      crypto: crypto?.venta ?? MOCK_DOLLAR.crypto,
      tarjeta: tarjeta?.venta ?? MOCK_DOLLAR.tarjeta,
      lastUpdated: oficial?.fechaActualizacion ?? new Date().toISOString(),
      source: 'dolarapi.com',
    };
  } catch {
    return MOCK_DOLLAR;
  }
}
