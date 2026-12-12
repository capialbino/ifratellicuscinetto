---
language: "it"
title: "Intercapedini e trasmittanza termica"
description: "In questo articolo cercheremo di capire l'utilità delle intercapedini attraverso concetti fisici intuitivi."
pubDate: 2026-12-02
author: "alessandro-rossi"
category: "Meccanica"
tags: ["trasmittanza-termica","isolamento-termico","fisica-tecnica"]
level: "Intermedio"
draft: false
---

L'intercapedine è uno spazio tra 2 superfici parallele, che può essere riempito da aria oppure materiale isolante. Il caso più semplice è quello di uno spazio ricavato tra strutture verticali, una di esse è a contatto con l'ambiente interno mentre l'altra (chiamata muro di tamponamento) è a contatto con l'esterno; in questo modo è come se si aggiungesse un muro d'aria con tutte le sue caratteristiche e proprietà fisiche.

Primo concetto fisico: ogni materiale si riscalda o raffredda in modo diverso; basta pensare al caso eclatante del mestolo della pasta, che tenuto dentro l'acqua bollente da un estremo e in mano dall'altro, se esso è di metallo esso conduce facilmente calore e si scalda velocemente, mentre se è di legno possiamo stare relativamente tranquilli di non scottarci la mano.

Il parametro che rappresenta questo concetto ha il nome di conducibilità termica ($\lambda$), che è una caratteristica intrinseca di ogni materiale. Il fenomeno del mestolo è spiegato dalla maggior coefficiente di conducibilità termica dei materiali metallici rispetto al legno, che quindi si scaldano più facilmente.

Cosa è che fa cambiare la temperatura di un corpo? è il calore! Esso è un mezzo di scambio energetico, si misura in Joule, ed è strettamente collegato al concetto di temperatura. Riprendendo il concetto del mestolo, a parità di calore fornito, un mestolo di metallo aumenterà la sua temperatura di più rispetto a uno realizzato in legno, a causa della sua conducibilità termica maggiore.

Altro ragionamento: se si vuole studiare un corpo non basta conoscere le sue proprietà di conducibilità, ma servono altre info come come le sue dimensioni fisiche. Un'altra esperienza comune è entrare in una chiesa in estate e percepire un ambiente fresco nonostante i 40°C all'esterno: questo non perché i materiali di muratura sono stati scelti con particolare attenzione alle loro proprietà per il risparmio energetico, ma perché i muri sono spessi vari metri e hanno una grande massa! La caratteristica che comunica effettivamente quanto un muro è facilmente attraversabile da un flusso di calore è la trasmittanza termica, che è pari al rapporto tra coefficiente di conducibilità termica e lo spessore del muro (s).

 $U=\frac{\lambda}{s}$

Pensare che più un muro è spesso lascia passare flussi di calore è abbastanza intuitivo! Ed ora siamo pronti a capire il concetto di intercapedine: **l'aria è un materiale con un basso coefficiente di conducibilità termica**, ciò significa che inserendola dentro un muro è come se si aggiungesse ad esso uno strato di isolante, tra l'altro gratis e senza inquinare.

Conoscendo i seguenti parametri:

-   differenza di temperatura tra ambiente interno (climatizzato) ed ambiente esterno $\\Delta T$
-   trasmittanza termica ($U$) della struttura perimentrale 

si può ricavare il flusso di calore (indicato con q) che attraversa il muro (calore per unità di tempo e superficie), che è un informazione fondamentale per dimensionare gli impianti che dovranno garantire il confort termoigrometrico per gli utenti della struttura.

$q=\\U \* \\Delta T

Per rendere l'idea ho realizzato una simulazione attraverso un software (TherMus-G), esso tiene conto dei vari materiali e spessori che costituiscono una struttura, fornendo infine un valore della trasmittanza termica globale della struttura che si è impostata. Ho scelto di simulare inizialmente un muro semplice, e successivamente un muro con l'aggiunta di un'intercapedine d'aria dello spessore di 10cm, mantenendo però invariati gli spessori dei materiali da costruzione (mattoni e intonaco), così da risultare un muro con spessore maggiorato

![stratigrafia muro pieno](/uploads/intercapedini-e-trasmittanza-termica/1796203978610-stratigrafia-muro-pieno.png)

![tabella muro pieno](/uploads/intercapedini-e-trasmittanza-termica/1797099878931-tabella-muro-pieno.png)

![stratigrafia intercapedine spessore maggiorato](/uploads/intercapedini-e-trasmittanza-termica/1796203993435-stratigrafia-intercapedine-spessore-maggiorato.png)

![tabella intercapedine spessore maggiorato](/uploads/intercapedini-e-trasmittanza-termica/1797099931542-tabella-intercapedine-spessore-maggiorato.png)

Cose da notare:

-   L'aria ha il coefficiente di conducibilità termica più basso, pari a $0,29 \frac{W}{K m}$
-   La trasmittanza termica della parete è diminuita notevolmente con l'inserimento dell'intercapedine, passando da 1,319 $\\frac{W}{m^{2} K}$ a  0,906 $\\frac{W}{m^{2} K}$

L'abbassamento della trasmittanza termica causa quindi una diminuzione del flusso di calore che attraversa i muri, ciò significa che l'impianto di condizionamento dovrà essere meno potente, e quindi meno energivoro e costoso, con conseguenti consumi in bolletta più contenuti.

Valutazioni architettoniche sull'aumento dello spessore del muro potranno essere fatte in un successivo studio, oltre alle altre possibili sfaccettature sull'argomento, come le considerazione sull'arieggiamento, i moti convettivi che si generano dentro le intercapedini e le valutazioni su umidità ed eventuale condensa.

  

Grazie per aver letto fino a questo punto!

  

\-Alessandro
