import { describe, expect, test } from 'vitest';
import type { Jugadora, Multa, Temporada } from '../src/data/temporadas-demo';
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

function temporada(jugadoras: readonly Jugadora[], multas: readonly Multa[]): Temporada {
  return {
    id: 'temporada-test',
    nombre: '2026/27',
    activa: true,
    huchaInicial: 0,
    jugadoras,
    multas,
    gastos: [],
  };
}

describe('calcularRanking', () => {
  test('cuenta solo pagadas positivas y usa importe_cobrado con fallback a importe', () => {
    const ana = jugadora('ana', 'Ana', 9);
    const bea = jugadora('bea', 'Bea', 12, true);
    const ranking = calcularRanking(
      temporada(
        [ana, bea],
        [
          multa('ana', 5, 'pagada', 8),
          multa('ana', 5, 'pagada'),
          multa('ana', 5, 'pendiente', 100),
          multa('ana', 5, 'pago_declarado', 100),
          multa('ana', 5, 'anulada', 100),
          multa('ana', 0, 'pagada', 0),
          multa('bea', 0, 'pagada'),
        ],
      ),
    );

    expect(ranking).toEqual([
      { posicion: 1, jugadora: ana, totalCobrado: 13, multasCobrado: 2 },
      { posicion: 2, jugadora: bea, totalCobrado: 0, multasCobrado: 0 },
    ]);
  });

  test('incluye jugadoras sin cobros y excluye cuerpo técnico', () => {
    const eva = jugadora('eva', 'Eva', 3);
    const tecnico = { tipo: 'tecnico' as const, id: 'entrenador', nombre: 'Entrenador' };
    const datos = temporada(
      [eva],
      [
        {
          tecnico_id: 'entrenador',
          concepto_id: 'ajuste_manual',
          importe: 50,
          importe_cobrado: 50,
          fecha: '2026-09-01',
          estado: 'pagada',
        },
      ],
    );

    expect(calcularRanking({ ...datos, tecnicos: [tecnico] })).toEqual([
      { posicion: 1, jugadora: eva, totalCobrado: 0, multasCobrado: 0 },
    ]);
  });

  test('ordena por importe, número de cobros y dorsal ascendente', () => {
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
    );

    expect(
      ranking.map(({ posicion, jugadora, totalCobrado, multasCobrado }) => ({
        posicion,
        dorsal: jugadora.dorsal,
        totalCobrado,
        multasCobrado,
      })),
    ).toEqual([
      { posicion: 1, dorsal: 4, totalCobrado: 20, multasCobrado: 2 },
      { posicion: 2, dorsal: 2, totalCobrado: 20, multasCobrado: 1 },
      { posicion: 3, dorsal: 7, totalCobrado: 20, multasCobrado: 1 },
      { posicion: 4, dorsal: 12, totalCobrado: 20, multasCobrado: 1 },
    ]);
  });

  test('asigna posiciones ordinales únicas a empates y muestra temporada sin jugadoras', () => {
    const ana = jugadora('ana', 'Ana', 9);
    const bea = jugadora('bea', 'Bea', 12);
    expect(calcularRanking(temporada([ana, bea], [])).map(({ posicion }) => posicion)).toEqual([1, 2]);
    expect(calcularRanking(temporada([], []))).toEqual([]);
  });
});

describe('dividirRanking', () => {
  test('el podio presenta como máximo tres jugadoras y clasificación vacía hasta la cuarta', () => {
    const ranking = calcularRanking(
      temporada([jugadora('a', 'A', 1), jugadora('b', 'B', 2), jugadora('c', 'C', 3), jugadora('d', 'D', 4)], []),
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
      const dividido = dividirRanking(calcularRanking(temporada(jugadoras, [])));

      expect(dividido.podio).toHaveLength(cantidad);
      expect(dividido.clasificacion).toHaveLength(0);
      expect(dividido.podio.length + dividido.clasificacion.length).toBe(cantidad);
    }
  });

  test('sin jugadoras devuelve podio y clasificación vacíos', () => {
    expect(dividirRanking([])).toEqual({ podio: [], clasificacion: [] });
  });

  test('con menos de tres jugadoras, presenta el podio por dorsal ascendente', () => {
    const ranking = calcularRanking(
      temporada([jugadora('marta', 'Marta', 12), jugadora('elena', 'Elena', 4)], [multa('marta', 20, 'pagada')]),
    );

    const dividido = dividirRanking(ranking);
    expect(dividido.podio.map(({ jugadora }) => jugadora.dorsal)).toEqual([4, 12]);
  });

  test('si no hay cobros positivos, presenta el podio por dorsal ascendente', () => {
    const marta = jugadora('marta', 'Marta', 12);
    const ana = jugadora('ana', 'Ana', 9);
    const elena = jugadora('elena', 'Elena', 4);
    const ranking = calcularRanking(temporada([marta, ana, elena], []));

    const dividido = dividirRanking(ranking);
    expect(dividido.podio.map(({ jugadora }) => jugadora.dorsal)).toEqual([4, 9, 12]);
  });
});
