---
permalink: /
layout: single
excerpt: "About me"
---

<div class="intro">
  <img src="{{ '/assets/images/avatar.svg' | relative_url }}" alt="Illustrated portrait of Abhijeet">
  <div>
    <h1>Abhijeet Mishra</h1>
    <p class="muted">PhD student in economics, IGIDR, Mumbai</p>
  </div>
</div>

<p class="lead">I study how human networks form, why people connect, and why those connections sometimes break. My work is in game theory, network economics, contests and public goods. I did my master's at CESP, JNU.</p>

<p><a href="{{ '/publications/' | relative_url }}">Research</a> &middot; <a href="{{ '/notes/' | relative_url }}">Notes</a> &middot; <a href="{{ '/models/' | relative_url }}">Interactive models</a> &middot; <a href="{{ '/cv/' | relative_url }}">CV</a></p>

<p class="section-label">Latest notes</p>
{% assign latest = site.notes | sort: "date" | reverse %}
<div class="rows">
{% for n in latest limit: 3 %}
  {% assign mins = n.content | number_of_words | divided_by: 200 | plus: 1 %}
  <a class="row" href="{{ n.url | relative_url }}"><span>{{ n.title }}</span><span class="muted">{{ n.subject }} &middot; {{ mins }} min</span></a>
{% endfor %}
</div>

<p class="section-label">How I think about research</p>

I don't think human behaviour can be predicted. People surprise you, and I'm not sure I'd want it any other way. A model that explained everyone perfectly would take the fun out of it.

What I like is the work itself. I like sitting with a hard bit of maths, changing one equation at a time, and getting to a result that finally comes out clean. The answer matters, but the working-out is the part I enjoy.

---

Outside research, I read a bit of philosophy, mostly Camus, and I spend a lot of time just thinking about what to do next.

Other things I do when I'm not working:
* **Tech and Linux:** soldering small electronics, fiddling with my PC, trying new Linux distros, buying gadgets I don't need.
* **Fitness:** gym, bodyweight workouts and badminton.
* **Anime:** *Death Note*, *Vinland Saga*, and *Attack on Titan* most of all.

---

> "We're born free. All of us. Free. Some don't believe it, some try to take it away. To hell with them! Water like fire, mountains of ice... Lay your eyes on that, and you'll know what freedom is, that it's worth fighting for! Fight to live, risk it all for even a glimmer of real freedom!... Fight. Fight. Fight. FIGHT! FIGHT!!!"  
> — **Eren Yeager, Attack on Titan**

