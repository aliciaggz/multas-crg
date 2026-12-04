import { css, html, LitElement, nothing } from 'lit';
import type { Temporada } from '../data/temporadas-demo';
import { euros } from '../lib/presentacion';
import { calcularRanking, dividirRanking, type FilaRanking } from '../lib/ranking';

class CrgRanking extends LitElement {
  static properties = {
    temporada: { attribute: false },
  };

  declare temporada: Temporada | undefined;

  static styles = css`
    :host {
      display: block;
    }
    h1,
    h2,
    p {
      margin: 0;
    }
    h1 {
      margin-bottom: 0.8rem;
      font-size: 1.5rem;
      letter-spacing: -0.055em;
      font-weight: 800;
    }
    .vacio {
      padding: 1rem;
      border: 1px solid var(--color-borde);
      border-radius: var(--radio-tarjeta);
      background: var(--color-superficie);
      color: var(--color-gris);
      text-align: center;
    }
    .podio-tarjeta {
      box-sizing: border-box;
      overflow: hidden;
      padding: 1rem 0.75rem 0.8rem;
      border-radius: 1.5rem;
      background: var(--color-tarjeta-oscura);
      color: white;
      box-shadow: 0 10px 25px rgb(15 23 42 / 11%);
    }
    .rotulo {
      display: block;
      color: #dbe4f2;
      font: 700 0.68rem var(--fuente-etiqueta);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      text-align: center;
    }
    .podio-tarjeta h2 {
      margin: 0.25rem 0 0.35rem;
      font-size: 1.15rem;
      text-align: center;
    }
    .total-podio {
      display: block;
      margin-bottom: 0.55rem;
      color: #dbe4f2;
      font-size: 0.72rem;
      font-weight: 700;
      text-align: center;
    }
    .podio {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-items: end;
      gap: 0.35rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .puesto {
      min-width: 0;
      text-align: center;
    }
    .puesto[data-posicion='1'] {
      grid-column: 2;
      grid-row: 1;
    }
    .puesto[data-posicion='2'] {
      grid-column: 1;
      grid-row: 1;
    }
    .puesto[data-posicion='3'] {
      grid-column: 3;
      grid-row: 1;
    }
    .puesto[data-posicion='1'] .dorsal {
      width: 3.35rem;
      height: 3.35rem;
      border-width: 3px;
      border-color: #d4af37;
    }
    .dorsal {
      box-sizing: border-box;
      display: inline-grid;
      place-items: center;
      width: 2.9rem;
      height: 2.9rem;
      border: 2px solid #a8b5c8;
      border-radius: 50%;
      background: rgb(255 255 255 / 10%);
      color: white;
      font: 800 1rem var(--fuente-etiqueta);
      position: relative;
    }
    .puesto[data-posicion='1'] .dorsal {
      border-color: #f4cf57;
    }
    .puesto[data-posicion='2'] .dorsal {
      border-color: #cbd5e1;
    }
    .puesto[data-posicion='3'] .dorsal {
      border-color: #cd8a5a;
    }
    .capitana {
      position: absolute;
      inset: auto -0.14rem -0.1rem auto;
      display: grid;
      place-items: center;
      width: 0.92rem;
      height: 0.92rem;
      border: 1px solid white;
      border-radius: 50%;
      background: var(--color-dorado);
      color: var(--color-primario);
      font-size: 0.63rem;
    }
    .puesto-nombre {
      display: block;
      min-height: 2.2rem;
      margin-top: 0.35rem;
      font-size: 0.78rem;
      font-weight: 800;
      overflow-wrap: anywhere;
    }
    .medalla {
      display: block;
      margin-bottom: 0.15rem;
      font: 800 0.72rem var(--fuente-etiqueta);
    }
    .puesto[data-posicion='1'] .medalla {
      color: #f4cf57;
    }
    .puesto[data-posicion='2'] .medalla {
      color: #dbe3ec;
    }
    .puesto[data-posicion='3'] .medalla {
      color: #dda06d;
    }
    .importe {
      display: block;
      font: 800 0.82rem var(--fuente-etiqueta);
      white-space: nowrap;
    }
    .puesto[data-posicion='1'] .importe {
      font-size: 1rem;
    }
    .contador {
      display: block;
      margin-top: 0.12rem;
      color: #dbe4f2;
      font-size: 0.68rem;
    }
    .clasificacion-cabecera {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem;
      margin: 1.05rem 0 0.55rem;
    }
    .clasificacion-cabecera h2 {
      font-size: 1.1rem;
    }
    .total {
      color: var(--color-gris);
      font-size: 0.78rem;
      font-weight: 700;
    }
    .filas {
      display: grid;
      gap: 0.38rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .fila {
      box-sizing: border-box;
      min-height: 64px;
      display: grid;
      grid-template-columns: 2rem 2.75rem minmax(0, 1fr) auto;
      align-items: center;
      gap: 0.55rem;
      padding: 0.65rem 0.72rem;
      border: 1px solid var(--color-borde);
      border-radius: 0.85rem;
      background: var(--color-superficie);
      box-shadow: var(--sombra-tarjeta);
    }
    .posicion {
      color: var(--color-gris);
      font: 800 0.82rem var(--fuente-etiqueta);
      text-align: center;
    }
    .fila .dorsal {
      width: 2.75rem;
      height: 2.75rem;
      border-color: var(--color-borde);
      background: var(--color-suave);
      color: var(--color-primario);
    }
    .nombre {
      min-width: 0;
      font-size: 0.82rem;
      font-weight: 800;
      overflow-wrap: anywhere;
    }
    .dato {
      text-align: right;
    }
    .dato .importe {
      color: var(--color-primario);
      font-size: 0.86rem;
    }
    .dato .contador {
      color: var(--color-gris);
    }
    @media (max-width: 20rem) {
      .podio-tarjeta {
        padding-inline: 0.45rem;
      }
      .fila {
        grid-template-columns: 1.7rem 2.55rem minmax(0, 1fr) auto;
        gap: 0.35rem;
        padding-inline: 0.5rem;
      }
    }
  `;

  private contador(cantidad: number) {
    return `${cantidad} ${cantidad === 1 ? 'multa' : 'multas'}`;
  }

  private puesto(fila: FilaRanking) {
    const medallas = ['', '1.º · Oro', '2.º · Plata', '3.º · Bronce'];
    const { jugadora } = fila;
    return html`
      <li
        class="puesto"
        data-posicion=${fila.posicion}
        aria-label="Posición ${fila.posicion}. Dorsal ${jugadora.dorsal}, ${jugadora.nombre}, ${euros(fila.totalCobrado)}, ${this.contador(fila.multasCobrado)}"
      >
        <span class="medalla">${medallas[fila.posicion]}</span>
        <span class="dorsal" aria-hidden="true">
          #${jugadora.dorsal}${jugadora.capitana ? html`<span class="capitana" aria-label="Capitana">C</span>` : nothing}
        </span>
        <span class="puesto-nombre">${jugadora.nombre}</span>
        <strong class="importe">${euros(fila.totalCobrado)}</strong>
        <span class="contador">${this.contador(fila.multasCobrado)}</span>
      </li>
    `;
  }

  render() {
    if (!this.temporada) return nothing;

    const ranking = calcularRanking(this.temporada);
    if (!ranking.length) {
      return html`
        <h1>Ranking de multas</h1>
        <p class="vacio">Todavía no hay jugadoras registradas</p>
      `;
    }

    const { podio, clasificacion } = dividirRanking(ranking);
    const temporada = this.temporada.nombre;

    return html`
      <h1>Ranking de multas</h1>
      ${
        podio.length
          ? html`
              <section class="podio-tarjeta" aria-label="Podio de las tres primeras posiciones">
                <span class="rotulo">TOP 3 · TEMPORADA ${temporada}</span>
                <h2>Ranking de multas</h2>
                <span class="total-podio">${ranking.length} jugadoras</span>
                <ol class="podio">
                  ${podio.map((fila) => this.puesto(fila))}
                </ol>
              </section>
            `
          : nothing
      }
      ${
        clasificacion.length
          ? html`
              <section>
                <div class="clasificacion-cabecera">
                  <h2>Clasificación</h2>
                  <span class="total">${ranking.length} jugadoras</span>
                </div>
                <ol class="filas" start="4">
                  ${clasificacion.map(
                    (fila) => html`
                      <li class="fila">
                        <span class="posicion">${fila.posicion}</span>
                        <span class="dorsal" aria-hidden="true">
                          #${fila.jugadora.dorsal}${
                            fila.jugadora.capitana
                              ? html`<span class="capitana" aria-label="Capitana">C</span>`
                              : nothing
                          }
                        </span>
                        <span class="nombre">${fila.jugadora.nombre}</span>
                        <span class="dato">
                          <strong class="importe">${euros(fila.totalCobrado)}</strong>
                          <span class="contador">${this.contador(fila.multasCobrado)}</span>
                        </span>
                      </li>
                    `,
                  )}
                </ol>
              </section>
            `
          : nothing
      }
    `;
  }
}

customElements.define('crg-ranking', CrgRanking);
