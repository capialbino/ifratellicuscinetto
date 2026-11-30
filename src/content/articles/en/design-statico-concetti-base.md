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
sourceHash: "a0a70b81d9c667ee"
---

How many times have you held a rubber band in your hands and pulled it so hard that it snapped at a certain point? You could say that the function of the rubber band is then exhausted, and thus its usefulness. Now imagine pulling a beam and breaking it like a rubber band; clearly, it would take much more force, and then we would have a broken beam in our hands that we wouldn't care about. But what if that beam were an important part of our house, or part of the chassis of the car we drive? Well, in that case, we would care very much whether it broke or not. Fortunately, nowadays structural failure is a widely studied and thoroughly examined topic in structural mechanics. It is easy to determine the limits of a material, especially when dealing with common materials or those covered by standards. In fact, we can preliminarily state that these materials can be characterized in the context of structural strength by two values, which are concrete numbers (ultimately the result of a statistical investigation, which we will get to later). These two values are generally referred to as the yield strength and the ultimate or tensile strength—values necessary for static sizing, yet derived from an experimental curve obtained through what is known as a tensile test. Indeed, the standard procedure (defined by regulations) involves taking a piece of material whose data we want to acquire, called a specimen, which must possess precise characteristics. The test consists of "pulling" the specimen from both ends with a force vector that ideally coincides with the axis, gradually increasing it until fracture occurs. However, this is not enough to obtain truly usable data. Imagine having 1,000 such specimens; none of them will have the exact same strength, despite the manufacturing process being identical. If we repeat this test for all 1,000 specimens, we will get 1,000 different results. This is why it is important to characterize the results statistically: the more data we have, the closer we get to a Gaussian approximation of the statistics, and thus to accounting for the randomness of the event.

$$
\sigma = \frac{F}{A}
$$
