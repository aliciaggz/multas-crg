import type { Destinatario, Temporada } from '../data/temporadas-demo';
import { destinatarioDe, esTecnico } from './destinatarios';
import { importeVisible } from './presentacion';

export type FilaRanking = {
  posicion: number;
  destinatario: Destinatario;
  importeTotal: number;
  cantidadMultas: number;
};

export function calcularRanking(temporada: Temporada, hoy = new Date()): FilaRanking[] {
  const totales = new Map<string, { importe: number; cantidad: number }>();

  for (const multa of temporada.multas) {
    if (multa.estado === 'anulada') continue;

    const destinatario = destinatarioDe(multa, temporada);
    if (!destinatario) continue;

    const importe = importeVisible(multa, hoy);
    if (!Number.isFinite(importe) || importe < 0) continue;

    const clave = esTecnico(destinatario) ? `tecnico:${destinatario.id}` : `jugadora:${destinatario.id}`;
    const actual = totales.get(clave) ?? { importe: 0, cantidad: 0 };
    actual.importe += importe;
    actual.cantidad += 1;
    totales.set(clave, actual);
  }

  const destinatarios: Destinatario[] = [...temporada.jugadoras, ...(temporada.tecnicos ?? [])];
  const filas = destinatarios.map((destinatario) => {
    const clave = esTecnico(destinatario) ? `tecnico:${destinatario.id}` : `jugadora:${destinatario.id}`;
    const total = totales.get(clave) ?? { importe: 0, cantidad: 0 };
    return {
      posicion: 0,
      destinatario,
      importeTotal: total.importe,
      cantidadMultas: total.cantidad,
    };
  });

  filas.sort((a, b) => {
    if (b.importeTotal !== a.importeTotal) return b.importeTotal - a.importeTotal;
    if (b.cantidadMultas !== a.cantidadMultas) return b.cantidadMultas - a.cantidadMultas;
    if (esTecnico(a.destinatario)) {
      return esTecnico(b.destinatario) ? a.destinatario.nombre.localeCompare(b.destinatario.nombre, 'es') : 1;
    }
    return esTecnico(b.destinatario) ? -1 : a.destinatario.dorsal - b.destinatario.dorsal;
  });

  return filas.map((fila, indice) => ({ ...fila, posicion: indice + 1 }));
}

export function dividirRanking(ranking: readonly FilaRanking[]) {
  return {
    podio: ranking.slice(0, 3),
    clasificacion: ranking.slice(3),
  };
}
