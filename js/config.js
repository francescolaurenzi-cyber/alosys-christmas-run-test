// Configurazione del gioco.
// AMBIENTE "test": link di prova, classifica di prova separata.
// AMBIENTE "ufficiale": link nel QR code, classifica vera dei colleghi.
const qs = new URLSearchParams(location.search);
const locale = ['localhost', '127.0.0.1', ''].includes(location.hostname) || /^(192\.168|10\.|172\.)/.test(location.hostname);

// Il sito di prova online è https://francescolaurenzi-cyber.github.io/alosys-christmas-run-test/ (archivio separato)
const sitoTest = /-test(\/|$)/.test(location.pathname);
export const AMBIENTE = (qs.has('test') || /\/test\/?$/.test(location.pathname) || sitoTest || locale) ? 'test' : 'ufficiale';

// Durata di una partita in secondi (100 secondi = 1:40). Solo nel test si può cambiare con ?durata=30
export const DURATA = (AMBIENTE === 'test' && Number(qs.get('durata'))) || 100;

// Classifica online condivisa (Supabase). Finché url e chiave sono vuoti,
// la classifica resta salvata sul singolo dispositivo.
export const SUPABASE = {
  url: '',
  chiave: '',
  tabelle: { test: 'punteggi_test', ufficiale: 'punteggi' },
};

// Strumenti di prova (funzionano solo nel test)
const t = AMBIENTE === 'test';
export const DEBUG = {
  auto: t && qs.has('auto'),          // la slitta gioca da sola
  fine: t && qs.has('fine'),          // mostra subito la schermata finale
  inizio: t ? Number(qs.get('t')) || 0 : 0, // parte già avanti di N secondi
  passi: t ? Number(qs.get('sim')) || 0 : 0, // simulazione a passi fissi (per gli screenshot automatici)
  pre: t ? Number(qs.get('pre')) || 0 : 0,   // secondi di gioco simulati subito all'avvio
};
