---
language: "en"
title: "Static Design - Basic Concepts"
description: "From the tensile test to yield and ultimate tensile strength limits: why material data are statistical and how static sizing is established."
pubDate: 2026-11-30
author: "federico-pappafava"
category: "Meccanica"
tags: ["mechanics"]
level: "Divulgativo"
draft: false
sourceHash: "112141fe07726948"
---

How many times has it happened to hold a rubber band and pull it so hard that it snaps at a certain point? It could be said that the rubber band's function is then exhausted, and therefore its usefulness. Now imagine pulling a beam and breaking it like a rubber band; clearly, much more force would be required, and then we would have a broken beam in our hands that we wouldn't care about. But what if the beam were an important part of our house, or part of the chassis of the car we drive? That's when we would care whether it breaks or not. Fortunately, nowadays structural failure is a widely addressed and thoroughly analyzed topic in structural mechanics. It is easy to know the limit of a material, especially when dealing with common materials or those covered by standards; in fact, we can preliminarily state that these can be characterized in terms of structural strength by two values, which are concrete numbers (we will get later to the fact that these are the result of a statistical investigation). These two values are generally referred to as the yield strength and the ultimate tensile strength, which are necessary for static dimensioning, yet they are part of an experimental curve derived from a test defined as a tensile test. Indeed, what is done for a standard test (defined by standards) is to take a piece of material whose data we want to obtain, called a specimen, which must have precise characteristics. The test consists of "pulling" the specimen from both ends with a force whose vector ideally coincides with the axis, gradually increasing it until failure. However, this is not enough to obtain truly usable data; imagine having 1000 such specimens—none of them will have the exact same strength, despite the manufacturing process being the same. If we repeat this test for these 1000 specimens, we will have 1000 different results. This is why it is important to statistically characterize the results, as a larger number of tests allows us to obtain a Gaussian approximation of the statistics, and thus the randomness of the event.

$$
\sigma = \frac{F}{A}
$$
