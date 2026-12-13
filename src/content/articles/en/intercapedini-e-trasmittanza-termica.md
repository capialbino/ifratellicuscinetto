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
sourceHash: "bcbb49805f1137e2"
---

The cavity is a space between 2 parallel surfaces, which can be filled with air or insulating material. Among the most common cases: the space created between vertical structures, one of which is in contact with the internal environment, while the other (called an infill wall) is in contact with the outside; in this way it is as if a wall of air were added to the two walls, with all its characteristics and physical properties.

![interspace photo](/uploads/intercapedini-e-trasmittanza-termica/1797189519155-foto-intercapedine.jpg#w=60)

First physical concept: each material heats or cools differently.

An experience that has probably happened to you is that of the pasta ladle: held with the hand at one end, and placed the other end in boiling water, you will have noticed that, depending on the material, the temperature changes.

If it were made of metal, an excellent conductor of heat, our hand would risk burning in a short time; otherwise, if the material were wood, we could be relatively safe not to burn our hand.

The parameter that represents this concept is called **thermal conductivity** ($\lambda$), an intrinsic characteristic of every material. The ladle phenomenon is explained by the fact that, generally, metallic materials take on a higher thermal conductivity value than that of wood, consequently the former tend to heat up faster than the latter.

It is natural to ask: what causes the temperature of a body to change? 

The **heat**! It is a medium of energy exchange, measured in Joules, and is closely linked to the concept of temperature. Going back to the concept of the ladle, for the same amount of heat supplied, a metal ladle will increase its temperature more than one made of wood, due to its greater thermal conductivity.

Subsequent reasoning: if you want to study a real structure it is not enough to know what materials it is made of, you need other information such as its physical dimensions. Another common experience is entering the church in summer and feeling a cool environment despite the 40°C outside; this is not because the walls were built with insulating materials, but because their **thickness** measures several meters (and they have a large mass!). The characteristic that communicates how much a heat flow can pass through a wall is the **thermal transmittance**, which is equal to the ratio between the thermal conductivity coefficient ($\lambda$) and the thickness of the wall (s).

 $U=\frac{\lambda}{s}$

A thick wall allows heat flows to pass through with difficulty, this is quite intuitive! We are now ready to understand the concept of cavity: **air is a material with a low coefficient of thermal conductivity**, this means that by inserting it inside a wall, it is as if a layer of insulation were added to it, free and non-polluting.

Let's now try to see what changes from an energy point of view, through the **heat flow**, which can be calculated by knowing the following parameters:

- temperature difference between the internal (air-conditioned) environment and the external environment $\Delta T$
- thermal transmittance ($U$) of the perimeter structure (wall)

$q = U * \Delta T$

the heat flow (indicated with **q**) that passes through the wall can be obtained, which is fundamental for sizing the systems that will have to guarantee thermo-hygrometric comfort for the users of the structure.

To give an idea, I created a simulation using software (TherMus-G), which takes into account the various materials and thicknesses that make up a structure, finally providing a value of the global thermal transmittance of the constructed structure. I chose to initially simulate a simple wall, subsequently adding an air gap 10cm thick, while keeping the thicknesses of the building materials (brick and plaster) unchanged.

Here is the stratigraphy and results:

![full wall stratigraphy](/uploads/intercapedini-e-trasmittanza-termica/1796203978610-stratigrafia-muro-pieno.png)

![full wall table](/uploads/intercapedini-e-trasmittanza-termica/1797099878931-tabella-muro-pieno.png)

![interspace stratigraphy increased thickness](/uploads/intercapedini-e-trasmittanza-termica/1796203993435-stratigrafia-intercapedine-spessore-maggiorato.png)

![interspace table increased thickness](/uploads/intercapedini-e-trasmittanza-termica/1797099931542-tabella-intercapedine-spessore-maggiorato.png)

Of note:

- Air has the lowest coefficient of **thermal conductivity**, equal to $0,29 \frac{W}{K m}$
- The **thermal transmittance** of the wall decreased significantly with the insertion of the cavity, going from $1,319 \frac{W}{m^{2} K}$ to $0,906 \frac{W}{m^{2} K}$

The lowering of thermal transmittance causes a decrease in the flow of heat that passes through the walls, this means that the air conditioning system can be less powerful, therefore less energy-intensive and expensive, with consequent **costs and lower consumption in the bill.**

Architectural evaluations on the increase in the thickness of the wall can be made in a subsequent study, in addition to other possible facets on the topic, such as considerations on ventilation, the convective motions that are generated inside the cavities and evaluations of humidity and possible condensation.

Thanks for reading this far!

\-Alexander
