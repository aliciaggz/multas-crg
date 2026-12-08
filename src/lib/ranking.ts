import type { Jugadora, Temporada } from '../data/temporadas-demo';
import { importeAbonado } from './presentacion';

export type FilaRanking = {
  posicion: number;
  jugadora: Jugadora;
  totalCobrado: number;
  multasCobrado: number;
};

export function calcularRanking(temporada: Temporada): FilaRanking[] {
  const cobros = new Map<string, { total: number; cantidad: number }>();

  for (const multa of temporada.multas) {
    if (multa.estado !== 'pagada' || !multa.jugadora_id) continue;

    const importe = importeAbonado(multa);
    if (!Number.isFinite(importe) || importe <= 0) continue;

    if (!temporada.jugadoras.some(({ id }) => id === multa.jugadora_id)) continue;

    const actual = cobros.get(multa.jugadora_id) ?? { total: 0, cantidad: 0 };
    actual.total += importe;
    actual.cantidad += 1;
    cobros.set(multa.jugadora_id, actual);
  }

  const filas = temporada.jugadoras.map((jugadora) => {
    const cobro = cobros.get(jugadora.id) ?? { total: 0, cantidad: 0 };
    return {
      posicion: 0,
      jugadora,
      totalCobrado: cobro.total,
      multasCobrado: cobro.cantidad,
    };
  });

  filas.sort((a, b) => {
    if (b.totalCobrado !== a.totalCobrado) return b.totalCobrado - a.totalCobrado;
    if (b.multasCobrado !== a.multasCobrado) return b.multasCobrado - a.multasCobrado;
    return a.jugadora.dorsal - b.jugadora.dorsal;
  });

  return filas.map((fila, indice) => ({ ...fila, posicion: indice + 1 }));
}

export function dividirRanking(ranking: readonly FilaRanking[]) {
  if (ranking.length > 0 && ranking.length < 3) {
    const podio = [...ranking]
      .sort((a, b) => a.jugadora.dorsal - b.jugadora.dorsal)
      .map((fila, indice) => ({ ...fila, posicion: indice + 1 }));
    return { podio, clasificacion: [] };
  }

  return {
    podio: ranking.slice(0, 3),
    clasificacion: ranking.slice(3),
  };
}
