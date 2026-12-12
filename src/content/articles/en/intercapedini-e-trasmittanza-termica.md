---
language: "en"
title: "Cavities and thermal transmittance"
description: "In this article we will try to understand the usefulness of cavities through intuitive physical concepts."
pubDate: 2026-12-02
author: "alessandro-rossi"
category: "Meccanica"
tags: ["thermal-transmittance","thermal-insulation","technical-physics"]
level: "Intermedio"
draft: false
sourceHash: "8ef216c77ec28870"
---

The cavity is a space between 2 parallel surfaces, which can be filled with air or insulating material. The simplest case is that of a space created between vertical structures, one of them is in contact with the internal environment while the other (called an infill wall) is in contact with the outside; in this way it is as if a wall of air were added with all its characteristics and physical properties.

First physical concept: each material heats or cools differently; just think of the striking case of the pasta ladle, which, held in boiling water at one end and in the hand at the other, if it is made of metal it easily conducts heat and heats up quickly, while if it is made of wood we can be relatively confident of not burning our hand.

The parameter that represents this concept is called thermal conductivity ($\lambda$), which is an intrinsic characteristic of every material. The ladle phenomenon is explained by the greater coefficient of thermal conductivity of metallic materials compared to wood, which therefore heat up more easily.

What causes a body's temperature to change? it's the heat! It is a medium of energy exchange, measured in Joules, and is closely linked to the concept of temperature. Going back to the concept of the ladle, for the same amount of heat supplied, a metal ladle will increase its temperature more than one made of wood, due to its greater thermal conductivity.

Another reasoning: if you want to study a body it is not enough to know its conductivity properties, but you need other information such as its physical dimensions. Another common experience is entering a church in summer and feeling a cool environment despite the 40°C temperature outside: this is not because the masonry materials were chosen with particular attention to their energy-saving properties, but because the walls are several meters thick and have a large mass! The characteristic that effectively communicates how easily a heat flow can pass through a wall is the thermal transmittance, which is equal to the ratio between the coefficient of thermal conductivity and the thickness of the wall (s).

 $U=\frac{\lambda}{s}$

Thinking that the thicker a wall allows heat flows to pass is quite intuitive! And now we are ready to understand the concept of cavity: **air is a material with a low coefficient of thermal conductivity**, this means that by inserting it inside a wall it is as if a layer of insulation were added to it, among other things free and without polluting.

Knowing the following parameters:

- temperature difference between the internal (air-conditioned) environment and the external environment $\\Delta T$
- thermal transmittance ($U$) of the perimeter structure 

it is possible to obtain the heat flow (indicated with q) that passes through the wall (heat per unit of time and surface area), which is fundamental information for sizing the systems that will have to guarantee thermo-hygrometric comfort for the users of the structure.

$q=\\U \* \\Delta T

To give an idea, I created a simulation using software (TherMus-G), which takes into account the various materials and thicknesses that make up a structure, finally providing a value of the global thermal transmittance of the structure that has been set. I chose to initially simulate a simple wall, and subsequently a wall with the addition of an air gap 10cm thick, while maintaining the thicknesses of the construction materials (brick and plaster) unchanged, so as to result in a wall with increased thickness

![full wall stratigraphy](/uploads/intercapedini-e-trasmittanza-termica/1796203978610-stratigrafia-muro-pieno.png)

![full wall table](/uploads/intercapedini-e-trasmittanza-termica/1797099878931-tabella-muro-pieno.png)

![interspace stratigraphy increased thickness](/uploads/intercapedini-e-trasmittanza-termica/1796203993435-stratigrafia-intercapedine-spessore-maggiorato.png)

![interspace table increased thickness](/uploads/intercapedini-e-trasmittanza-termica/1797099931542-tabella-intercapedine-spessore-maggiorato.png)

Things to note:

- Air has the lowest coefficient of thermal conductivity, equal to $0,29 \frac{W}{K m}$
- The thermal transmittance of the wall decreased significantly with the insertion of the cavity, going from 1.319 $\\frac{W}{m^{2} K}$ to 0.906 $\\frac{W}{m^{2} K}$

The lowering of thermal transmittance therefore causes a decrease in the flow of heat that passes through the walls, which means that the air conditioning system will have to be less powerful, and therefore less energy-intensive and expensive, with consequent lower consumption in the bill.

Architectural evaluations on the increase in the thickness of the wall can be made in a subsequent study, in addition to other possible facets on the topic, such as considerations on ventilation, the convective motions that are generated inside the cavities and evaluations of humidity and possible condensation.

  

Thanks for reading this far!

  

\-Alexander
