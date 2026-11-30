---
language: "en"
title: "Static Design - Basic Concepts"
description: "From the tensile test to yield and ultimate tensile strength limits: why material data are statistical and how to set up static sizing."
pubDate: 2026-11-30
author: "federico-pappafava"
category: "Meccanica"
tags: ["mechanics"]
level: "Divulgativo"
draft: false
sourceHash: "2b7fa96248ee53f6"
---

How many times has it happened to hold a rubber band and pull it so hard that it snaps at a certain point? We could say that the rubber band's function is then exhausted, along with its usefulness. Now imagine pulling a beam and breaking it like a rubber band: clearly, much more force would be needed, and we would end up with a broken beam in our hands that we wouldn't care about. But what if that beam were an important part of our house, or a part of the frame of the car we drive? Well, in that case, we would care very much whether it breaks or not.

Fortunately, nowadays failure is a heavily studied and thoroughly analyzed topic in structural mechanics. It is possible to know quite easily what the limit of a material is, especially when dealing with common materials or those covered by standards; indeed, we can preliminarily state that these can be characterized in the context of structural resistance by two values, which are fixed and definite numbers (the result of a statistical investigation, which we will discuss shortly).

These two values are generally referred to as the yield strength and the ultimate or tensile strength, which are necessary values for static sizing, but are nevertheless part of an experimental curve derived from a test defined as a tensile test. In fact, what is done in a standard test (defined by regulations) is to take a piece of material whose data we want to know, called a specimen, which must have precise characteristics. The test consists of "pulling" the specimen from both ends with a force whose vector ideally coincides with the axis, gradually increasing this force until failure.

However, this is not enough to obtain truly usable data; imagine having 1,000 specimens of this type: none of them will have the exact same strength, even though the manufacturing process may have been the same. If we repeat the test for all 1,000 specimens, we will get 1,000 different results. This is why it is important to characterize the results statistically; the more data we have, the better we can approximate a Gaussian distribution, thereby describing the randomness of the event.

$$
\sigma = \frac{F}{A}
$$
