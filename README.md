# Cicli Ambrosini · proposta per il nuovo sito

Demo **non ufficiale** di un possibile nuovo sito per Cicli Ambrosini, negozio di bici a Varese.
Non è il sito del negozio, che è [cicliambrosini.it](https://www.cicliambrosini.it).

Carrello e pagamento sono simulati: nessun ordine, prenotazione o richiesta viene inviato.
I collegamenti a Stripe nelle schede aprono pagine in modalità di prova.
Prezzi, disponibilità e condizioni di vendita sono da confermare con il negozio.

## Come aprirla

Non c'è nulla da installare. Apri `index.html` nel browser, oppure avvia un server locale:

```sh
python3 -m http.server 8000
```

e vai su <http://localhost:8000>. Serve la rete per i font, la mappa e molte foto dei prodotti.

## Le pagine

| File | Contenuto |
|---|---|
| `index.html` | Home |
| `catalogo.html` | Catalogo, schede, carrello, pagamento simulato, officina e pagine informative |
| `prodotto.html` | Esempio di scheda prodotto (Merida Reacto 7000) |
| `proposta.html` | La proposta |
| `style.css`, `menu.js` | Stile e menu condivisi |

## Prima di modificare

- `catalogo.html` è **generato** da un modello tenuto fuori da questo repository. Le modifiche fatte a mano si perdono alla rigenerazione.
- `catalogo.html` contiene una copia di `style.css`: se cambi lo stile, va rigenerato.
- Le pagine sono nascoste ai motori di ricerca di proposito (`noindex`).

## Foto e marchi

Foto, nomi e marchi appartengono ai rispettivi proprietari. Prima di un uso reale vanno verificati i diritti.
I crediti delle foto delle categorie sono in `img/categorie/CREDITI.txt`.
