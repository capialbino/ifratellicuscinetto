---
language: "en"
title: "Static Design - Basic Concepts"
description: "Static Design Basic Concepts How many times have you held a rubber band and pulled it so hard that it snapped? You could say that after that..."
pubDate: 2026-11-30
author: "federico-pappafava"
category: "Meccanica"
tags: ["mechanics"]
level: "Divulgativo"
draft: false
sourceHash: "793a53f14e6af0db"
---

How many times have you held a rubber band in your hands and pulled it so hard that it snapped? You could say that, after that, its function as a rubber band has ended, and with it, its usefulness. Now imagine pulling a beam and snapping it just like a rubber band—clearly, it would require much more force, and afterward, we would be left holding a broken beam that we wouldn't care much about. But what if that beam were a critical structural element of our house, or part of the chassis of the car we drive? In that case, we certainly would care whether it breaks or not. Fortunately, nowadays structural failure is a thoroughly addressed and dissected topic within structural mechanics. Determining the limit of a material is quite straightforward, especially when dealing with standard materials or those covered by engineering codes. In fact, as a preliminary statement, we can characterize them in the context of structural strength using two values, which are two well-defined numbers (we will get to the fact that they stem from statistical analysis later). These two values are generally referred to as the yield strength and the ultimate tensile strength (or failure limit)—values that are essential for static sizing, yet are derived from an experimental curve obtained through a tensile test. Indeed, what is done for a standard test (defined by standards/regulations) is to take a piece of the material for which data is needed, called a specimen, which must have specific characteristics. The test consists of "pulling" the specimen from both ends with a force whose vector should ideally align with the specimen's axis, gradually increasing this force until failure. However, this is not enough to obtain genuinely usable data; imagine having 1,000 such specimens—none of them will have the exact same strength, even if the manufacturing process was identical. If we repeat this test for these 1,000 specimens, we will get 1,000 different results. For this reason, it is crucial to statistically characterize the results; the more data points we have, the better we can achieve a Gaussian approximation of the statistics, thus accounting for the randomness of the event.

$$
\sigma = \frac{F}{A}
$$
