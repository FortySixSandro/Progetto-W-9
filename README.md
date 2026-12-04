# 🎬 Netflix in React

Progetto settimanale del Master Full Stack AI Developer di Epicode (settimana 9).
È un clone della pagina "TV Shows" di Netflix: le locandine arrivano da [OMDb](https://www.omdbapi.com/), le recensioni dall'API Strive School usata negli esercizi.

## ✨ Cosa fa

- In home mostra una galleria per saga (Il Signore degli Anelli, Harry Potter, Star Wars), e ogni galleria carica i suoi film da sola.
- La barra di ricerca cerca per titolo tra film e serie TV in tempo reale, mentre si scrive; cancellando il testo si torna alle gallerie.
- Cliccando una locandina si apre una finestra con le recensioni del film:
  - in alto la media dei voti, il numero di recensioni e una barra per ogni voto da 1 a 5 stelle;
  - sotto l'elenco delle recensioni;
  - in fondo, il form per scriverne una con il voto scelto cliccando sulle stelle;
  - il cestino elimina le proprie recensioni.
- Gallerie e recensioni mostrano uno spinner mentre caricano e un messaggio d'errore con il pulsante "Riprova".
- Il layout è mobile first: 2 locandine per riga su smartphone, 4 su tablet, 6 da desktop.

## 🛠️ Tecnologie

| Cosa | Versione |
|---|---|
| React | 19 |
| Vite | 8 |
| React Bootstrap + Bootstrap | 2.10 / 5.3 |
| React Icons | 5 |
| oxlint (linter) | 1 |

## 🚀 Avvio

Serve Node.js installato. Dalla cartella del progetto:

```powershell
npm install
npm run dev
```

Poi apri http://localhost:5173.

Gli altri script:

| Comando | Cosa fa |
|---|---|
| `npm run build` | crea la versione di produzione nella cartella `dist/` |
| `npm run preview` | avvia in locale la build appena creata |
| `npm run lint` | controlla il codice con oxlint |

## 🔑 Configurazione

Le chiavi stanno nel file `.env.local` nella cartella principale. Il file non va caricato su GitHub (è nel `.gitignore`), quindi va creato a mano su ogni computer:

```env
VITE_OMDB_KEY=la-tua-chiave-omdb
VITE_STRIVE_TOKEN=il-tuo-token-strive-school
```

| Variabile | A cosa serve |
|---|---|
| `VITE_OMDB_KEY` | Chiave per OMDb. Se manca, `src/config.js` usa quella fornita dal prof. |
| `VITE_STRIVE_TOKEN` | Token personale Strive School per le recensioni. Se manca, la finestra mostra "Token mancante". |

Vite legge solo le variabili che iniziano con `VITE_`, e solo all'avvio: dopo aver modificato `.env.local` bisogna fermare e riavviare `npm run dev`.

Se la chiave OMDb non è valida, il server risponde `Invalid API key!` (errore 401) e la pagina lo mostra nel riquadro rosso con "Riprova".

## 📁 Struttura

```
src/
├── main.jsx               punto d'ingresso: importa Bootstrap, poi il CSS del progetto, e monta <App />
├── index.css              tutti gli stili, mobile first con media query a 768 / 992 / 1200px
├── config.js              URL, chiavi, elenco delle saghe e numero di locandine per galleria
├── App.jsx                componente principale: tiene la ricerca e il film selezionato
├── services/
│   ├── omdb.js            searchMovies(): la fetch verso OMDb
│   └── comments.js        getComments / postComment / deleteComment verso Strive School
└── components/
    ├── MyNavbar.jsx       logo, link, barra di ricerca e icone
    ├── PageToolbar.jsx    titolo "TV Shows", menu Genres e icone griglia
    ├── Gallery.jsx        una riga di locandine, con la sua fetch
    ├── MovieCard.jsx      la singola locandina cliccabile
    ├── Loader.jsx         spinner di caricamento
    ├── ErrorAlert.jsx     messaggio d'errore con "Riprova"
    ├── ReviewsModal.jsx   la finestra delle recensioni
    ├── CommentArea.jsx    stato e fetch delle recensioni di un film
    ├── RatingSummary.jsx  media dei voti e barre per ogni stella
    ├── CommentList.jsx    elenco recensioni con stelle e pulsante elimina
    ├── Stars.jsx          le 5 stelle del voto, usate da lista e riepilogo
    ├── AddComment.jsx     form per aggiungere una recensione, con le stelle cliccabili
    └── MyFooter.jsx       icone social, link e pulsante "Service Code"
```

Per cambiare le saghe in home basta modificare l'array `SAGAS` in `src/config.js`.

## ⚙️ Come funziona

### 🧩 Componenti a classe e a funzione

I componenti che hanno uno stato (fanno fetch o ricordano qualcosa) sono classi: `App`, `Gallery`, `CommentArea` e `AddComment`. Usano `state`, `setState` e `componentDidMount`.
Gli altri ricevono solo props e disegnano, quindi sono funzioni.

### 🧠 App

`App` tiene lo stato condiviso tra navbar, gallerie e finestra delle recensioni:

```js
state = {
  searchInput: '',     // testo scritto nella barra di ricerca
  searchQuery: '',     // ricerca in corso ('' = home)
  selectedMovie: null, // film cliccato (null = finestra chiusa)
}
```

Con `searchQuery` vuota mostra la toolbar e una `Gallery` per ogni saga; con una ricerca attiva mostra una sola `Gallery` con i risultati.
Passa ai figli le funzioni `onSearchChange`, `onSearchSubmit`, `onLogoClick` e `onSelectMovie`: i figli le chiamano e App aggiorna lo stato (lifting state up).

### 🖼️ Gallerie

Ogni `Gallery` riceve una `query` e in `componentDidMount` chiama `loadMovies()`. Lo stato è quello classico delle fetch:

```js
state = { movies: [], isLoading: true, error: null }
```

Mentre carica mostra `<Loader />`, se qualcosa va storto `<ErrorAlert />`, altrimenti la griglia di `MovieCard`.
`componentDidUpdate` rifà la fetch quando cambia la `query`, così la stessa galleria serve per ricerche diverse. Il contatore `lastRequest` scarta le risposte arrivate in ritardo: cercando "matrix" e subito dopo "alien", i risultati di "matrix" vengono ignorati.

### 🌐 Fetch a OMDb

`searchMovies(query, type)` costruisce l'URL con `URLSearchParams` e gestisce quattro casi:

1. il server risponde con un errore HTTP (per esempio 401): lancia un `Error` con il messaggio di OMDb;
2. OMDb risponde `Movie not found!`: restituisce un array vuoto, perché nessun risultato non è un errore;
3. OMDb risponde `Too many results.` (ricerca troppo generica): lancia un `Error` che invita a scrivere qualche lettera in più;
4. negli altri casi restituisce `data.Search`, l'array dei film.

Le gallerie della home passano `type=movie`, la ricerca dalla navbar no, così trova anche le serie TV.

### 🔍 Ricerca

L'input della navbar è controllato: il suo valore è `searchInput` di App. La ricerca è in tempo reale:

- a ogni lettera App fa ripartire un timer (`setTimeout` di 400 ms, `SEARCH_DELAY` in `config.js`);
- quando si smette di scrivere per quel tempo, il testo diventa `searchQuery` e la galleria dei risultati fa la fetch;
- così non parte una richiesta a OMDb per ogni lettera, ma solo quando si fa una pausa;
- alla ricerca viene aggiunto un `*` finale: OMDb di base cerca solo parole intere, con l'asterisco trova anche quelle non finite ("bat" trova già Batman);
- la ricerca parte da 3 lettere in su (`MIN_SEARCH_LENGTH`), perché con meno OMDb risponde "troppi risultati"; con 1 o 2 lettere la pagina mostra subito l'invito a continuare a scrivere;
- premendo Invio si cerca subito, senza aspettare il timer (il form chiama `preventDefault()` per evitare il ricaricamento).

Cancellando tutto il testo tornano subito le gallerie. Il click sul logo NETFLIX svuota la ricerca e riporta alla home.

### ⭐ Recensioni

1. Il click su una locandina salva il film in `selectedMovie` e la finestra si apre.
2. Nella finestra c'è `<CommentArea key={movie.imdbID} elementId={movie.imdbID} />`. Il `key` fa ricreare `CommentArea` quando cambia film, così rifà la fetch.
3. `CommentArea` chiama `GET /api/comments/:imdbID` e passa le recensioni a `RatingSummary` e a `CommentList`.
4. `RatingSummary` calcola la media con `reduce` e conta quante recensioni ci sono per ogni voto. Tiene solo i voti da 1 a 5.
5. `AddComment` invia una `POST` con `{ comment, rate, elementId }`, poi `CommentArea` ricarica la lista. Il voto si sceglie con le stelle; senza voto l'invio viene bloccato.
6. Il cestino chiama `DELETE /api/comments/:_id` e anche qui la lista viene ricaricata. L'API è condivisa da tutta la classe: si possono eliminare solo le proprie recensioni, altrimenti compare un avviso sopra la lista.

Il token viaggia nell'header `Authorization: Bearer <token>` (vedi `services/comments.js`).

## 📱 Responsive

Le locandine usano la griglia di Bootstrap, già mobile first:

```jsx
<Col xs={6} md={3} lg={2}>
```

| Schermo | Breakpoint | Colonne su 12 | Locandine per riga |
|---|---|---|---|
| sotto 768px | `xs` | 6 | 2 |
| da 768px | `md` | 3 | 4 |
| da 992px | `lg` | 2 | 6 |

Sotto i 992px link e ricerca della navbar finiscono nel menu hamburger (`expand="lg"`).
Nel footer i link stanno su 2 colonne da mobile e su 4 da 768px, e su schermi grandi il blocco si stringe verso il centro.
In `index.css` le regole base sono per il telefono; le media query con `min-width` aggiungono le modifiche a 768, 992 e 1200px.

## 🎨 Elementi solo grafici

Come richiesto dalla consegna, alcune parti imitano Netflix senza funzionare davvero:

| Elemento | Comportamento |
|---|---|
| Logo NETFLIX | torna alla home |
| Link della navbar, KIDS, campanella, account | solo grafici |
| Barra di ricerca | funziona |
| Menu Genres | si apre ma non filtra |
| Icone griglia | nessuna azione |
| Locandine | al passaggio del mouse si ingrandiscono con un'ombra; il click apre le recensioni |
| Icone social e link del footer | senza hover |
| "Service Code" | finto, ma con hover: bordo e testo diventano bianchi |
