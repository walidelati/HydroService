# HydroService – sito vetrina in Angular

Sito vetrina responsive per un'azienda di servizi, sviluppato durante il tirocinio da Software Developer presso Kashmir Lab S.r.l. (aprile–giugno 2025).

## Tecnologie

- **Angular 20** con componenti standalone
- **TypeScript**
- **Tailwind CSS** per lo stile e il layout responsive
- **AOS** per le animazioni allo scorrimento

## Struttura

Ogni sezione della pagina è un componente Angular separato:

```
src/app/sections/
├── home/       sezione di apertura
├── info/       chi siamo
├── servizi/    servizi offerti
├── galleria/   galleria dei lavori
└── contatti/   contatti
```

Il layout è pensato prima per i dispositivi mobili e poi adattato al desktop.

## Avvio in locale

```bash
npm install
npm start          # http://localhost:4200
npm run build      # build di produzione in dist/
```
