import { describe, expect, test } from 'vitest';
import { contarPorEstadoDestinatario, filtrarPorEstadoPendiente } from '../src/lib/destinatarios';

describe('filtrarPorEstadoPendiente', () => {
  test('Pendientes conserva solo destinatarios con saldo pendiente', () => {
    const personas = [
      { nombre: 'Ana', pendiente: true },
      { nombre: 'Jaime', pendiente: false },
    ];
    expect(filtrarPorEstadoPendiente(personas, 'Pendientes')).toEqual([{ nombre: 'Ana', pendiente: true }]);
  });

  test('Al día conserva solo destinatarios sin pendiente', () => {
    const personas = [
      { nombre: 'Ana', pendiente: false },
      { nombre: 'Jaime', pendiente: true },
    ];
    expect(filtrarPorEstadoPendiente(personas, 'Al día')).toEqual([{ nombre: 'Ana', pendiente: false }]);
  });

  test('Todas conserva todos los destinatarios', () => {
    const personas = [
      { nombre: 'Ana', pendiente: false },
      { nombre: 'Jaime', pendiente: true },
    ];
    expect(filtrarPorEstadoPendiente(personas, 'Todas')).toEqual(personas);
  });
});

describe('contarPorEstadoDestinatario', () => {
  test('cuenta Pendientes entre jugadoras y cuerpo técnico', () => {
    const destinatarios = [{ pendiente: true }, { pendiente: false }, { pendiente: true }];
    expect(contarPorEstadoDestinatario(destinatarios)).toEqual({
      Todas: 3,
      Pendientes: 2,
      'Al día': 1,
    });
  });

  test('devuelve ceros sin destinatarios', () => {
    expect(contarPorEstadoDestinatario([])).toEqual({ Todas: 0, Pendientes: 0, 'Al día': 0 });
  });
});
