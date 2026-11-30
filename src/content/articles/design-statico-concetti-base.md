---
language: "it"
title: "Design Statico - Concetti Base"
description: "Dalla prova a trazione ai limiti di snervamento e rottura: perché i dati dei materiali sono statistici e come si imposta il dimensionamento statico."
pubDate: 2026-11-30
author: "federico-pappafava"
category: "Meccanica"
tags: ["meccanica"]
level: "Divulgativo"
draft: false
---

Quante volte è capitato di avere tra le mani un elastico e tirarlo così forte da spezzarlo in un punto? Si può dire che poi la funzione di elastico sia esaurita, e quindi la sua utilità. Si immagini ora di tirare una trave e spezzarla come un elastico: chiaramente servirà molta più forza, e poi avremo una trave rotta tra le mani di cui non ci importerebbe nulla. Se la trave però fosse un pezzo importante della nostra casa, o una parte del telaio della macchina che guidiamo? Ecco, lì ci importerebbe eccome se questa si rompesse o meno.

Per fortuna al giorno d’oggi la rottura è un argomento molto affrontato e sviscerato nell’ambito della meccanica delle strutture. Si può sapere in maniera semplice quale sia il limite di un materiale, soprattutto se si parla di materiali comuni o presenti in normativa; infatti questi diremo in maniera preliminare che si possono caratterizzare nell'ambito della resistenza strutturale con due valori, che sono due numeri fatti e finiti (frutto di un’indagine statistica, a cui ci arriveremo poi).

Questi due valori vengono generalmente indicati come limite di snervamento e limite ultimo o a rottura, valori necessari al fine di un dimensionamento statico, ma comunque facenti parte di una curva sperimentale, proveniente da una prova definita come prova a trazione. Infatti quello che si fa per una prova standard (definita da normativa) è avere un pezzo di materiale di cui si vogliono conoscere i dati, chiamato provino, che deve avere delle caratteristiche precise. La prova consiste nel “tirare” da entrambe le estremità il provino, con una forza il cui vettore idealmente dovrà essere coincidente con l’asse, aumentando questa in maniera graduale fino a rottura.

Questo però non basta per avere dei dati effettivamente utilizzabili; si immagini di avere 1000 provini di questo tipo: nessuno di questi avrà la stessa resistenza, nonostante il processo di produzione possa essere stato lo stesso. Se ripetiamo la prova per tutti questi 1000 provini, avremo 1000 risultati differenti. Per questo è importante caratterizzare statisticamente i risultati, che più sono e più ci permettono di avere un'approssimazione gaussiana, descrivendo così la casualità dell’evento.

$$
\sigma = \frac{F}{A}
$$
