# Portfolio — guida rapida

## Aggiornare i contenuti

1. Aprire il portfolio pubblicato e aggiungere `/editor.html` al suo indirizzo.
2. In **Progetti**, selezionare un progetto o premere **Nuovo**. Compilare il titolo, scegliere la categoria, caricare la copertina e il contenuto richiesto. Descrizione, contributo personale, data e software sono facoltativi.
3. Per la copertina, l'editor ottimizza le immagini compatibili in WebP e genera una miniatura; la copertina è anche l'anteprima del progetto.
4. In **Profilo e contatti**, modificare nome, logo, colore accento, descrizione, biografia, formazione, esperienze, software, email, LinkedIn, ArtStation, fotografia e CV. Disattivare "Portfolio dimostrativo" quando si pubblicano i lavori reali.
5. In **Categorie**, aggiungere, rinominare, riordinare o eliminare categorie, scegliere il visualizzatore (immagini, video oppure 3D), l'icona e la copertina. Eliminando una categoria che contiene progetti, scegliere una categoria di destinazione. Gli ID delle categorie non cambiano durante la rinomina.
6. Premere **Esporta ZIP**. L'editor non pubblica automaticamente: non ha accesso al repository. Scaricare e conservare il pacchetto.
7. Estrarre lo ZIP. Nel repository GitHub del portfolio, usare Add file → Upload files. Sovrascrivere `projects.js` nella cartella principale e caricare gli eventuali nuovi file nelle cartelle indicate, mantenendo le sottocartelle `assets/projects`. Non eliminare gli asset già presenti.
8. Fare Commit changes. Attendere la pubblicazione in GitHub Actions e ricaricare il sito e l'editor. L'editor leggerà i contenuti pubblicati.

## Formati

- Copertine, foto, concept e render: JPG, PNG, WebP, AVIF o GIF.
- Video: MP4 (consigliato H.264), WebM.
- 3D: GLB, preferibilmente con materiali e texture incorporati. Wireframe mostra la geometria triangolata del GLB; esportare il modello con scala, materiali e inquadratura appropriati.
- CV: PDF. Il download compare quando è disponibile il file.
- Per il caricamento web su GitHub mantenere ogni file sotto 95 MB; comprimere video e GLB prima di caricarli se necessario.

Non serve alcun abbonamento. Le modifiche nell'editor restano nella sessione corrente; lo ZIP è il modo per salvarle. Non inserire dati privati che non si vuole rendere pubblici. I loghi dei servizi e dei software sono forniti per identificare i profili e gli strumenti utilizzati.

## Aggiornare il codice

`index.html`, `script.js`, `style.css`, `viewer3d.js` ed `editor.html` sono il sito. `projects.js` è il contenuto personalizzabile; non sovrascriverlo quando si installano aggiornamenti al codice, salvo istruzioni esplicite.
