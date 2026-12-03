---
title: "From Woodshop to Code: Eight Years of Shipping Tables Before Shipping Software"
description: "How running my woodworking factory taught me more about building software than I expected, and what the transition to AI engineering looked like from the inside."
date: 2026-03-22
tags: ["Career", "AI/ML"]
draft: false
featured: false
readingTime: 8
lastModified: 2026-12-03
---

Every week for eight years, I solved a bin packing problem by hand.

I didn't know that's what it was called. I just knew I had raw hardwood boards of varying lengths and widths, a stack of customer orders with specific dimensions, and a limited amount of production space to work with. My job was to figure out the most efficient way to cut those boards to fill those orders with minimal waste while maximizing output on a factory floor that never felt big enough.

I was running Armani Fine Woodworking, a custom hardwood countertop factory shipping direct to customers' doors across the country. Every piece of that operation was a system I'd designed from scratch, years before I'd ever written a line of code.

## The Factory Years

The whole thing started with a single Etsy order. I built the first butcher block in a spare bedroom, packed it up, and shipped it myself. Within a few months I'd moved into a garage. Within two years, a proper factory. That trajectory taught me something I keep coming back to: start with one customer, solve their problem well, and the system scales from there.

Running a manufacturing business teaches you that everything is a pipeline. I built the ecommerce website for all our sales. On armanifinewoodworking.com, I built a custom pricing calculator where customers could plug in their countertop dimensions and get an instant quote. That calculator had to account for material costs per board foot, waste factor, labor time, finishing materials, packaging, and shipping weight to their zip code. It was the most complex thing I'd ever built at the time, and I didn't think of myself as a technical person.

Orders flowed in from the site, hit the production queue, moved through cutting, sanding, finishing, and QC, then got packaged and shipped. I was scheduling production runs, batching similar orders together, managing queue priority based on deadlines and material availability. That's a scheduling algorithm. I just called it "Tuesday."

A few years in, I had an amazing team of woodworkers. And something I didn't expect happened: each person started optimizing their own subprocess within the larger production flow. Someone found a way to batch ripsaw cuts that saved material. The finisher developed a rotation system that increased throughput. Nobody asked them to do this. They owned their part of the pipeline and made it better on their own, so the whole operation kept improving week over week.

It was a physical grind, with sawdust in everything, tight margins, long days, and regular shipping damage claims. Still, I was building an end-to-end process that took raw lumber and turned it into finished countertops on someone's kitchen island, and the team I'd hired made it better every week.

I didn't romanticize it at the time. You don't when you're in it. But looking back, we were doing systems engineering with table saws instead of servers.

## The Pivot

After about eight years, two things converged: I was genuinely burnt out on manufacturing, and I was getting more and more fascinated by what was happening in tech.

Part of it was watching my brother. He's a talented software engineer, and at the time he was at MongoDB during their high-growth years. Seeing what he was building, and the pace of it, made something click. I'd been solving engineering problems with lumber for nearly a decade. What if I did it with code?

Then I started reading about machine learning and neural networks, and the fit was immediate. Inputs and outputs, feedback loops, and optimization under constraints were problems I'd worked through intuitively for years, and I wanted to learn the formal version.

Selling a woodworking factory isn't a quick process. It took about a year to find a buyer. But I eventually closed the sale and was ready to start the next chapter.

Then COVID hit the US three weeks later.

It was a crazy, challenging, and in some cases tragic time for all of us. I'd just walked away from my entire livelihood with a plan to go back to school, and the world shut down. Still, it left zero distractions, no commute, and no temptation to ease back into consulting for a while.

## The Accelerated Path

I finished my Computer Science degree in 16 months during the pandemic at CSU Global.

Changing careers in your thirties on a short runway changes your pace. There's a specific kind of focus that comes from having no fallback plan.

After the degree, I spent about a year building Racquet Rivalry from scratch, a mobile app built with Flutter and Firebase to connect local racquet sports players by skill level and match preferences. This was pre-ChatGPT, pre-AI-assisted coding. Every line typed by hand, every bug tracked down manually, every deployment pipeline figured out from documentation and Stack Overflow.

The app shipped and reached roughly 1,900 downloads, including a negative review in the first week, possibly from a competitor, though I'll never know for sure. That one stung more than I expected. You spend a year building something alone, put it in the world, and the first piece of feedback is someone tearing it down. Even so, I learned more about shipping from that single launch than from any course or tutorial: app store review processes, user feedback loops, and the gap between working locally and surviving in production.

What I wanted next was to do meaningful work with a team. Solo building taught me a lot, though I wanted code reviews, shared problem-solving, and a larger engineering team. I found a position as a Senior Software Engineer at the National Cancer Institute, working on the Connect for Cancer Prevention Study, one of the largest prospective cancer studies ever conducted. The study tracks 200,000 participants starting before any cancer diagnosis, collecting specimens over decades, with the goal of finding new early detection markers. The datasets we're building will eventually be anonymized and available to researchers across academia and institutions far beyond the government.

Three years in, and it still feels worth showing up for. The tech isn't always the latest and greatest, but knowing that the data infrastructure I build could help a researcher somewhere find an early detection marker ten years from now makes it worthwhile in a way that's hard to quantify.

Once I was settled at NCI, I went back for my Master's in AI/ML while working full-time. The coursework gave me solid foundations, and pairing those classes with day-to-day engineering work taught me much faster than classes alone.

## The AI Chapter

What kept pulling me deeper into AI was how directly it maps onto systems thinking.

The factory was a production flow I optimized by hand over eight years, and machine learning applies that same optimization mindset with data and feedback loops. I'm post-masters now and focused on that intersection every day. I'm building a spec-driven, multi-agent workflow for test-driven development across production codebases, running [CourtMix](https://courtmix.net) as a verified web directory, and researching reinforcement learning applied to EMini futures trading, which is humbling since financial markets are far harder than textbook benchmarks. Writing about the concrete systems I'm building is my way of keeping notes useful for other engineers working through the same problems.

## Where Software Goes Next

I think Jevons' paradox is playing out in software. When steam engines got more efficient, coal consumption didn't drop. It increased, because efficiency made new applications economically viable. The same thing is happening with code. As AI makes software faster and cheaper to produce, we'll build the internal tools, directories, and niche software that previously never cleared the budget bar.

Agentic development is still early. I run multiple AI agents on different parts of a codebase at the same time now, which wasn't practical two years ago and will likely feel routine two years from now. The developers who do well won't just be the ones who type fast; they'll be the ones who can think in systems, write clear specifications, and steer agents toward verifiable outcomes.

Which brings me back to the factory floor.

The skills that matter most right now didn't all come from a CS program. Many of them came from running a manufacturing operation for eight years: understanding systems end-to-end, knowing what customers need versus what they ask for, optimizing a pipeline under real constraints, and accounting for everything that can break between first input and final delivery.

Eight years of sawdust wasn't a planned path into AI engineering. Even so, building physical products for real customers taught me how to reason about whole systems, and with AI agents generating code faster than any single developer can review carelessly, knowing how the pieces fit together matters more than ever.
