import { css, html, LitElement, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { Destinatario, Temporada } from '../data/temporadas-demo';
import { esTecnico } from '../lib/destinatarios';
import { euros } from '../lib/presentacion';
import { calcularRanking, dividirRanking, type FilaRanking } from '../lib/ranking';
import iconoCerdito from '../assets/icons/piggy-bank.svg?raw';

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
      padding: 1rem 0.75rem 0;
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
      text-align: left;
    }
    .podio-tarjeta h1 {
      margin: 0.35rem 0 1rem;
      font-size: 1.55rem;
      letter-spacing: -0.055em;
    }
    .podio {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-items: end;
      gap: 0.25rem;
      list-style: none;
      margin: 0;
      padding: 0;
      margin-top: 2rem;
    }
    .puesto {
      display: flex;
      flex-direction: column;
      align-items: center;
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
    .podio[data-cantidad='2'] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .podio[data-cantidad='2'] .puesto[data-posicion='1'] {
      grid-column: 2;
    }
    .podio[data-cantidad='2'] .puesto[data-posicion='2'] {
      grid-column: 1;
    }
    .podio[data-cantidad='1'] {
      grid-template-columns: 1fr;
    }
    .podio[data-cantidad='1'] .puesto[data-posicion='1'] {
      grid-column: 1;
    }

    .puesto[data-posicion='1'] .avatar {
      width: 5.7rem;
      height: 5.7rem;
      background: #b7c5dc;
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
      background: var(--color-rojo);
      color: white;
      font-size: 0.63rem;
    }
    .puesto-nombre {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.3rem;
      min-height: 2em;
      margin-top: 0.4rem;
      font-size: 0.85rem;
      line-height: 1.15;
      font-weight: 800;
    }
    .nombre-podio {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .capitana-podio {
      box-sizing: border-box;
      display: grid;
      flex: 0 0 auto;
      place-items: center;
      width: 1rem;
      height: 1rem;
      border: 1px solid white;
      border-radius: 50%;
      background: var(--color-rojo);
      color: white;
      font-size: 0.63rem;
      line-height: 1;
    }
    .puesto .dorsal {
      width: 4.5rem;
      height: 4.5rem;
      font-size: 1.15rem;
    }
    .puesto[data-posicion='1'] .dorsal {
      width: 5rem;
      height: 5rem;
    }
    .importe {
      display: block;
      font: 800 0.95rem var(--fuente-etiqueta);
      white-space: nowrap;
    }
    .puesto[data-posicion='1'] .importe {
      color: #dbe4f2;
      font-size: 1.15rem;
    }
    .contador {
      display: block;
      margin-top: 0.12rem;
      color: #dbe4f2;
      font-size: 0.68rem;
    }
    .pedestal {
      box-sizing: border-box;
      display: grid;
      place-items: start center;
      width: 100%;
      height: 4.4rem;
      margin-top: 0.8rem;
      padding-top: 0.12rem;
      border-radius: 1.2rem 1.2rem 0 0;
      background: #c5ceda;
      color: var(--color-primario);
      font: 800 2.8rem/1 var(--fuente-etiqueta);
    }
    .puesto[data-posicion='1'] .pedestal {
      height: 6rem;
      background: var(--color-dorado);
    }
    .puesto[data-posicion='2'] .pedestal {
      height: 4.8rem;
      background: var(--color-plata);
    }
    .puesto[data-posicion='3'] .pedestal {
      height: 3.6rem;
      background: var(--color-bronce);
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
    .fila .avatar {
      width: 2.75rem;
      height: 2.75rem;
      border-width: 2px;
      border-color: var(--color-borde);
      background: var(--color-suave);
      color: var(--color-primario);
      font-size: 0.9rem;
    }
    .dorsal {
      width: 2.65rem;
      height: 2.65rem;
      border-radius: 50%;
      position: relative;
      display: grid;
      place-items: center;
      background: var(--color-suave);
      color: var(--color-primario);
      font: 700 0.95rem var(--fuente-etiqueta);
    }
    .dorsal img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .dorsal svg {
      width: 72%;
      height: 72%;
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
      .puesto[data-posicion='1'] {
        width: 5rem;
        height: 5rem;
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

  private distintivo(destinatario: Destinatario) {
    return html`
      <span class="dorsal" aria-hidden="true">
        ${
          esTecnico(destinatario)
            ? html`<img src=${`${import.meta.env.BASE_URL}nacho-pig-1.png`} width="42" height="42" alt="" />`
            : html`#${destinatario.dorsal}${destinatario.capitana ? html`<span class="capitana">C</span>` : nothing}`
        }
      </span>
    `;
  }

  private etiquetaPuesto(fila: FilaRanking) {
    const { destinatario } = fila;
    const tipo = esTecnico(destinatario) ? 'Cuerpo técnico' : `Jugadora${destinatario.capitana ? ', capitana' : ''}`;
    return `Posición ${fila.posicion}. ${tipo}: ${destinatario.nombre}, ${euros(fila.importeTotal)}, ${this.contador(fila.cantidadMultas)}`;
  }

  private puesto(fila: FilaRanking) {
    const { destinatario } = fila;
    return html`
      <li class="puesto" data-posicion=${fila.posicion} aria-label=${this.etiquetaPuesto(fila)}>
        <span class="puesto-nombre">
          <span class="nombre-podio">${destinatario.nombre}</span>
          ${
            !esTecnico(destinatario) && destinatario.capitana
              ? html`<span class="capitana-podio" aria-hidden="true">C</span>`
              : nothing
          }
        </span>
        <strong class="importe">${euros(fila.importeTotal)}</strong>
        <span class="contador">${this.contador(fila.cantidadMultas)}</span>
        <span class="pedestal" aria-hidden="true">${fila.posicion}</span>
      </li>
    `;
  }

  render() {
    if (!this.temporada) return nothing;

    const ranking = calcularRanking(this.temporada);
    if (!ranking.length) {
      return html`
        <h1>Ranking de multas</h1>
        <p class="vacio">Todavía no hay integrantes registrados</p>
      `;
    }

    const { podio, clasificacion } = dividirRanking(ranking);
    const temporada = this.temporada.nombre;

    return html`
      ${
        podio.length
          ? html`
              <section class="podio-tarjeta" aria-label="Podio de las tres primeras posiciones">
                <span class="rotulo">TOP 3 · TEMPORADA ${temporada}</span>
                <h1>Ranking de multas</h1>
                <ol class="podio" data-cantidad=${podio.length}>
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
                  <span class="total">${ranking.length} integrantes</span>
                </div>
                <ol class="filas" start="4">
                  ${clasificacion.map(
                    (fila) => html`
                      <li class="fila" aria-label=${this.etiquetaPuesto(fila)}>
                        <span class="posicion">${fila.posicion}</span>
                        ${this.distintivo(fila.destinatario)}
                        <span class="nombre">${fila.destinatario.nombre}</span>
                        <span class="dato">
                          <strong class="importe">${euros(fila.importeTotal)}</strong>
                          <span class="contador">${this.contador(fila.cantidadMultas)}</span>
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
