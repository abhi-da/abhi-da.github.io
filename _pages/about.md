---
permalink: /
layout: single
excerpt: "Abhijeet Mishra, PhD student in economics at IGIDR, Mumbai"
---

<div class="home" markdown="1">

<aside class="home-side">
  <img class="home-photo" src="{{ '/assets/images/avatar.svg' | relative_url }}" alt="Illustrated portrait of Abhijeet Mishra">
  <h1>Abhijeet Mishra</h1>
  <p class="home-role">PhD student in Development Studies (economics)<br>Indira Gandhi Institute of Development Research<br>Mumbai, India</p>
  <ul class="home-links">
    <li><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></li>
    <li><a href="{{ '/cv/' | relative_url }}">Curriculum vitae</a></li>
    <li><a href="https://scholar.google.com/citations?user=5b_2BM8AAAAJ&hl=en&oi=ao">Google Scholar</a></li>
    <li><a href="https://ssrn.com/abstract=6237059">SSRN</a></li>
    <li><a href="https://github.com/{{ site.author.github }}">GitHub</a></li>
    <li><a href="https://www.linkedin.com/in/{{ site.author.linkedin | strip }}">LinkedIn</a></li>
  </ul>
</aside>

<div class="home-main" markdown="1">

<h2>About</h2>

I am a PhD student at IGIDR, Mumbai (2023 batch). My work is in game theory and network economics: how networks form, how people compete and contribute to public goods when they are linked to each other, and how beliefs move through a network. I did my MA and MPhil in economics at the Centre for Economic Studies and Planning, JNU.

I like theory, and I like the working-out more than the answer. Most of my time goes into setting up a model and changing one assumption at a time to see what breaks.

<p class="home-research"><b>Research interests:</b> game theory, network economics, contest theory, public goods, industrial organisation.</p>

<h2>Working paper</h2>

<div class="paper">
  <a class="paper-title" href="{{ '/publications/digital-piracy/' | relative_url }}">Pricing, Technology, and Enforcement in Markets with Digital Piracy: A Hotelling Approach</a>
  <div class="muted">with Prabhat Sahu &middot; SSRN working paper, February 2026 &middot; <a href="https://papers.ssrn.com/sol3/Delivery.cfm/6237059.pdf?abstractid=6237059&mirid=1">PDF</a></div>
  <p>A spatial model of an original content provider and a pirate firm, where consumer adoption depends on how hard piracy is technically and how likely enforcement is. We solve for equilibrium prices, effort and market shares, and show how enforcement and technology change them.</p>
</div>

<h2>Thesis: Essays in the Economics of Networks</h2>

<ol class="home-essays">
  <li>Contests on bipartite networks: efficient contest and equilibrium effort</li>
  <li>Contests on bipartite networks: equilibrium contest and equilibrium effort</li>
  <li>Competitive altruism in public goods provision</li>
  <li>Clustering and polarization in social networks</li>
</ol>

<p><a href="{{ '/thesis/' | relative_url }}">Read the summary of each essay &rarr;</a></p>

<h2>Talks</h2>

<div class="rows">
  <div class="row"><span>Crossroads, Centre for Development Studies, Trivandrum</span><span class="muted">March 2026</span></div>
  <div class="row"><span>Young Scholar Conference, CESP, JNU, New Delhi</span><span class="muted">October 2025</span></div>
</div>

<h2>Teaching</h2>

<p>Teaching assistant at IGIDR: Mathematics for Economists (2025, 2026), Microeconomics II (2026), Macroeconomics I (2024). I also keep <a href="{{ '/notes/' | relative_url }}">lecture notes</a> for these courses.</p>

<h2>Recent notes</h2>

{% assign latest = site.notes | where_exp: "n", "n.hidden != true" | sort: "date" | reverse %}
<div class="rows">
{% for n in latest limit: 4 %}
  {% assign mins = n.content | number_of_words | divided_by: 200 | plus: 1 %}
  <a class="row" href="{{ n.url | relative_url }}"><span>{{ n.title }}</span><span class="muted">{{ n.subject }} &middot; {{ mins }} min</span></a>
{% endfor %}
</div>

<h2>Outside research</h2>

I read a bit of philosophy, mostly Camus. I like Linux and small electronics (soldering, trying new distros, gadgets I don't need), the gym and badminton, and anime: *Death Note*, *Vinland Saga*, and *Attack on Titan* most of all.

> "We're born free. All of us. Free. Some don't believe it, some try to take it away. To hell with them! Water like fire, mountains of ice... Lay your eyes on that, and you'll know what freedom is, that it's worth fighting for! Fight to live, risk it all for even a glimmer of real freedom!... Fight. Fight. Fight. FIGHT! FIGHT!!!"  
> — **Eren Yeager, Attack on Titan**
{: .quote}

</div>
</div>
