import { describe, expect, test } from 'vitest';
import type { Jugadora, Multa, Tecnico, Temporada } from '../src/data/temporadas-demo';
import { calcularRanking, dividirRanking } from '../src/lib/ranking';

function jugadora(id: string, nombre: string, dorsal: number, capitana = false): Jugadora {
  return { id, nombre, dorsal, capitana };
}

function multa(jugadoraId: string, importe: number, estado: Multa['estado'], importe_cobrado?: number): Multa {
  return {
    jugadora_id: jugadoraId,
    concepto_id: 'ajuste_manual',
    importe,
    importe_cobrado,
    fecha: '2026-09-01',
    estado,
  };
}

function multaTecnico(tecnicoId: string, importe: number, estado: Multa['estado']): Multa {
  return {
    tecnico_id: tecnicoId,
    concepto_id: 'ajuste_manual',
    importe,
    fecha: '2026-09-01',
    estado,
  };
}

function temporada(
  jugadoras: readonly Jugadora[],
  multas: readonly Multa[],
  tecnicos: readonly Tecnico[] = [],
): Temporada {
  return {
    id: 'temporada-test',
    nombre: '2026/27',
    activa: true,
    huchaInicial: 0,
    jugadoras,
    tecnicos,
    multas,
    gastos: [],
  };
}

describe('calcularRanking', () => {
  test('cuenta todas las multas no anuladas y usa lo cobrado o el importe vigente', () => {
    const ana = jugadora('ana', 'Ana', 9);
    const bea = jugadora('bea', 'Bea', 12, true);
    const ranking = calcularRanking(
      temporada(
        [ana, bea],
        [
          multa('ana', 5, 'pagada', 8),
          multa('ana', 5, 'pagada'),
          multa('ana', 5, 'pendiente'),
          { ...multa('ana', 5, 'pago_declarado'), declarada_en: '2026-09-10T10:00:00Z' },
          multa('ana', 5, 'anulada', 100),
          multa('ana', 0, 'pagada', 0),
          multa('bea', 0, 'pagada'),
        ],
      ),
      new Date('2026-09-10T12:00:00Z'),
    );

    expect(ranking).toEqual([
      { posicion: 1, destinatario: ana, importeTotal: 23, cantidadMultas: 5 },
      { posicion: 2, destinatario: bea, importeTotal: 0, cantidadMultas: 1 },
    ]);
  });

  test('incluye jugadoras y cuerpo técnico y asocia sus multas por destinatario', () => {
    const eva = jugadora('eva', 'Eva', 3);
    const tecnico = { tipo: 'tecnico' as const, id: 'entrenador', nombre: 'Entrenador' };
    const datos = temporada([eva], [multaTecnico('entrenador', 50, 'pendiente')], [tecnico]);

    expect(calcularRanking({ ...datos, tecnicos: [tecnico] }, new Date('2026-09-01T12:00:00Z'))).toEqual([
      { posicion: 1, destinatario: tecnico, importeTotal: 50, cantidadMultas: 1 },
      { posicion: 2, destinatario: eva, importeTotal: 0, cantidadMultas: 0 },
    ]);
  });

  test('mezcla técnicos y jugadoras en un mismo orden e incluye técnicos sin multas', () => {
    const ana = jugadora('ana', 'Ana', 9);
    const tecnico = { tipo: 'tecnico' as const, id: 'tecnico', nombre: 'Entrenadora' };
    const tecnicaSinMultas = { tipo: 'tecnico' as const, id: 'tecnica-sin-multas', nombre: 'Ayudante' };
    const datos = temporada(
      [ana],
      [multa('ana', 12, 'pendiente'), multaTecnico('tecnico', 20, 'pendiente')],
      [tecnico, tecnicaSinMultas],
    );

    expect(calcularRanking(datos, new Date('2026-09-01T12:00:00Z')).map(({ destinatario }) => destinatario)).toEqual([
      tecnico,
      ana,
      tecnicaSinMultas,
    ]);
  });

  test('desempata por dorsal para jugadoras y por nombre para técnicos', () => {
    const dorsalOcho = jugadora('dorsal-ocho', 'Ocho', 8);
    const dorsalDos = jugadora('dorsal-dos', 'Dos', 2);
    const tecnicoB = { tipo: 'tecnico' as const, id: 'b', nombre: 'Bea' };
    const tecnicoA = { tipo: 'tecnico' as const, id: 'a', nombre: 'Ana' };
    const datos = temporada(
      [dorsalOcho, dorsalDos],
      [
        multa('dorsal-ocho', 5, 'pendiente'),
        multa('dorsal-dos', 5, 'pendiente'),
        multaTecnico('b', 5, 'pendiente'),
        multaTecnico('a', 5, 'pendiente'),
      ],
      [tecnicoB, tecnicoA],
    );

    expect(calcularRanking(datos, new Date('2026-09-01T12:00:00Z')).map(({ destinatario }) => destinatario.id)).toEqual(
      ['dorsal-dos', 'dorsal-ocho', 'a', 'b'],
    );
  });

  test('usa el importe vigente en pendientes vencidas y el cobrado en multas pagadas', () => {
    const ana = jugadora('ana', 'Ana', 9);
    const bea = jugadora('bea', 'Bea', 12);
    const carmen = jugadora('carmen', 'Carmen', 2);
    const ranking = calcularRanking(
      temporada(
        [ana, bea, carmen],
        [
          multa('ana', 5, 'pendiente'),
          { ...multa('bea', 5, 'pago_declarado'), declarada_en: '2026-09-17T10:00:00Z' },
          multa('carmen', 5, 'pagada', 6),
        ],
      ),
      new Date('2026-09-17T12:00:00Z'),
    );

    expect(
      ranking.map(({ destinatario, importeTotal, cantidadMultas }) => [destinatario.id, importeTotal, cantidadMultas]),
    ).toEqual([
      ['ana', 10, 1],
      ['bea', 10, 1],
      ['carmen', 6, 1],
    ]);
  });

  test('ordena por importe, número de multas y dorsal ascendente', () => {
    const carmen = jugadora('carmen', 'Carmen', 2);
    const elena = jugadora('elena', 'Elena', 4, true);
    const lucia = jugadora('lucia', 'Lucía', 7);
    const marta = jugadora('marta', 'Marta', 12);

    const ranking = calcularRanking(
      temporada(
        [carmen, elena, lucia, marta],
        [
          multa('elena', 10, 'pagada'),
          multa('elena', 10, 'pagada'),
          multa('lucia', 20, 'pagada'),
          multa('carmen', 20, 'pagada'),
          multa('marta', 20, 'pagada', 20),
        ],
      ),
      new Date('2026-09-01T12:00:00Z'),
    );

    expect(
      ranking.map(({ posicion, destinatario, importeTotal, cantidadMultas }) => ({
        posicion,
        dorsal: 'dorsal' in destinatario ? destinatario.dorsal : undefined,
        importeTotal,
        cantidadMultas,
      })),
    ).toEqual([
      { posicion: 1, dorsal: 4, importeTotal: 20, cantidadMultas: 2 },
      { posicion: 2, dorsal: 2, importeTotal: 20, cantidadMultas: 1 },
      { posicion: 3, dorsal: 7, importeTotal: 20, cantidadMultas: 1 },
      { posicion: 4, dorsal: 12, importeTotal: 20, cantidadMultas: 1 },
    ]);
  });

  test('asigna posiciones ordinales únicas a empates y muestra temporada sin jugadoras', () => {
    const ana = jugadora('ana', 'Ana', 9);
    const bea = jugadora('bea', 'Bea', 12);
    expect(
      calcularRanking(temporada([ana, bea], []), new Date('2026-09-01T12:00:00Z')).map(({ posicion }) => posicion),
    ).toEqual([1, 2]);
    expect(calcularRanking(temporada([], []))).toEqual([]);
  });
});

describe('dividirRanking', () => {
  test('el podio presenta como máximo tres jugadoras y clasificación vacía hasta la cuarta', () => {
    const ranking = calcularRanking(
      temporada([jugadora('a', 'A', 1), jugadora('b', 'B', 2), jugadora('c', 'C', 3), jugadora('d', 'D', 4)], []),
      new Date('2026-09-01T12:00:00Z'),
    );

    const dividido = dividirRanking(ranking);
    expect(dividido.podio.map(({ posicion }) => posicion)).toEqual([1, 2, 3]);
    expect(dividido.clasificacion.map(({ posicion }) => posicion)).toEqual([4]);
  });

  test('con una, dos o tres jugadoras no reserva puestos ni duplica filas', () => {
    for (const cantidad of [1, 2, 3]) {
      const jugadoras = Array.from({ length: cantidad }, (_, indice) =>
        jugadora(String(indice), `Jugadora ${indice}`, indice + 1),
      );
      const dividido = dividirRanking(calcularRanking(temporada(jugadoras, []), new Date('2026-09-01T12:00:00Z')));

      expect(dividido.podio).toHaveLength(cantidad);
      expect(dividido.clasificacion).toHaveLength(0);
      expect(dividido.podio.length + dividido.clasificacion.length).toBe(cantidad);
    }
  });

  test('sin jugadoras devuelve podio y clasificación vacíos', () => {
    expect(dividirRanking([])).toEqual({ podio: [], clasificacion: [] });
  });

  test('con menos de tres participantes, conserva el orden del ranking', () => {
    const ranking = calcularRanking(
      temporada([jugadora('marta', 'Marta', 12), jugadora('elena', 'Elena', 4)], [multa('marta', 20, 'pagada')]),
    );

    const dividido = dividirRanking(ranking);
    expect(
      dividido.podio.map(({ destinatario }) => ('dorsal' in destinatario ? destinatario.dorsal : undefined)),
    ).toEqual([12, 4]);
  });

  test('si no hay multas, desempata por dorsal ascendente', () => {
    const marta = jugadora('marta', 'Marta', 12);
    const ana = jugadora('ana', 'Ana', 9);
    const elena = jugadora('elena', 'Elena', 4);
    const ranking = calcularRanking(temporada([marta, ana, elena], []), new Date('2026-09-01T12:00:00Z'));

    const dividido = dividirRanking(ranking);
    expect(
      dividido.podio.map(({ destinatario }) => ('dorsal' in destinatario ? destinatario.dorsal : undefined)),
    ).toEqual([4, 9, 12]);
  });
});
