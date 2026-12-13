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

L'intercapedine è uno spazio tra 2 superfici parallele, che può essere riempito da aria, oppure materiale isolante. Tra i casi più comuni: lo spazio ricavato tra strutture verticali, una delle quali è a contatto con l'ambiente interno, mentre l'altra (chiamata muro di tamponamento), con l'esterno; in questo modo è come se, alle due pareti, si sommasse un muro d'aria, con tutte le sue caratteristiche e proprietà fisiche.

![foto intercapedine](/uploads/intercapedini-e-trasmittanza-termica/1797189519155-foto-intercapedine.jpg#w=60)

Primo concetto fisico: ogni materiale si riscalda o raffredda in modo diverso.

Un esperienza che vi è probabilmente capitata, è quella del mestolo della pasta: tenuto con la mano da un estremo, e posta l'altra estremità in acqua bollente, avrete notato che, a seconda del materiale, cambia la temperatura.

Se fosse fatto di metallo, ottimo conduttore di calore, la nostra mano rischierebbe di scottarsi in poco tempo; diversamente, se il materiale fosse legno, potremmo stare relativamente tranquilli di non scottarci la mano.

Il parametro che rappresenta questo concetto ha il nome di **conducibilità termica** ($\lambda$), caratteristica intrinseca di ogni materiale. Il fenomeno del mestolo è spiegato dal fatto che, generalmente, i materiali metallici assumono un valore di conducibilità termica maggiore di quello del legno, di conseguenza i primi tendono a riscaldarsi più velocemente dei secondi.

Risulta spontaneo chiedersi: cosa è che fa cambiare la temperatura di un corpo? 

Il **calore**! Esso è un mezzo di scambio energetico, si misura in Joule, ed è strettamente collegato al concetto di temperatura. Riprendendo il concetto del mestolo, a parità di calore fornito, un mestolo di metallo aumenterà la sua temperatura di più rispetto a uno realizzato in legno, a causa della sua conducibilità termica maggiore.

Ragionamento successivo: se si vuole studiare una struttura reale non basta sapere di che materiali è fatta, servono altre informazioni come le sue dimensioni fisiche. Altra esperienza comune è entrare in chiesa in estate e percepire un ambiente fresco nonostante i 40°C all'esterno; questo non perché i muri sono stati costruiti con materiali isolanti, bensì perché il loro **spessore** misura svariati metri ( e hanno una grande massa!). La caratteristica che comunica quanto un muro è attraversabile da un flusso di calore, è la **trasmittanza termica**, che è pari al rapporto tra coefficiente di conducibilità ($\lambda$) termica e lo spessore del muro (s).

 $U=\frac{\lambda}{s}$

Un muro spesso lascia passare con difficoltà flussi di calore, questo è abbastanza intuitivo! Siamo ora pronti a capire il concetto di intercapedine: **l'aria è un materiale con un basso coefficiente di conducibilità termica**, ciò significa che inserendola dentro un muro, è come se si sommasse ad esso uno strato di isolante, gratuito e non inquinante.

Cerchiamo ora di vedere cosa cambia dal punto di vista energetico, attraverso il **flusso di calore**, che si può calcolare conoscendo i seguenti parametri:

-   differenza di temperatura tra ambiente interno (climatizzato) ed ambiente esterno $\Delta T$
-   trasmittanza termica ($U$) della struttura perimetrale (muro)

$q = U * \Delta T$

si può ricavare il flusso di calore (indicato con **q**) che attraversa il muro, fondamentale per dimensionare gli impianti che dovranno garantire il confort termoigrometrico per gli utenti della struttura.

Per rendere l'idea ho realizzato una simulazione attraverso un software (TherMus-G), che tiene conto dei vari materiali e spessori che costituiscono una struttura, fornendo infine un valore della trasmittanza termica globale della struttura costruita. Ho scelto di simulare inizialmente un muro semplice, aggiungendoci  successivamente un'intercapedine d'aria dello spessore di 10cm, mantenendo però invariati gli spessori dei materiali da costruzione (mattoni e intonaco).

Ecco stratigrafia e risultati:

![stratigrafia muro pieno](/uploads/intercapedini-e-trasmittanza-termica/1796203978610-stratigrafia-muro-pieno.png)

![tabella muro pieno](/uploads/intercapedini-e-trasmittanza-termica/1797099878931-tabella-muro-pieno.png)

![stratigrafia intercapedine spessore maggiorato](/uploads/intercapedini-e-trasmittanza-termica/1796203993435-stratigrafia-intercapedine-spessore-maggiorato.png)

![tabella intercapedine spessore maggiorato](/uploads/intercapedini-e-trasmittanza-termica/1797099931542-tabella-intercapedine-spessore-maggiorato.png)

Da notare:

-   L'aria ha il coefficiente di **conducibilità termica** più basso, pari a $0,29 \frac{W}{K m}$
-   La **trasmittanza termica** della parete è diminuita notevolmente con l'inserimento dell'intercapedine, passando da $1,319 \frac{W}{m^{2} K}$ a  $0,906 \frac{W}{m^{2} K}$

L'abbassamento della trasmittanza termica causa una diminuzione del flusso di calore che attraversa i muri, ciò significa che l'impianto di condizionamento potrà essere meno potente, quindi meno energivoro e costoso, con conseguenti **costi e consumi in bolletta più contenuti.**

Valutazioni architettoniche sull'aumento dello spessore del muro potranno essere fatte in un successivo studio, oltre alle altre possibili sfaccettature sull'argomento, come le considerazione sull'arieggiamento, i moti convettivi che si generano dentro le intercapedini e le valutazioni su umidità ed eventuale condensa.

Grazie per aver letto fino a questo punto!

\-Alessandro
