---
permalink: /
layout: archive
excerpt: "About me"
author_profile: true
classes: wide
---

<div class="hero">
  <h2>Hi, I am Abhijeet.</h2>
  <p>I am a PhD student at the Indira Gandhi Institute of Development Research (IGIDR) in Mumbai, after a master's at CESP, JNU. I study how human networks form, why people connect, and why those connections sometimes break.</p>
  <p class="muted">Network economics &middot; game theory &middot; contests &middot; public goods &middot; industrial organization</p>
  <div class="btn-row">
    <a class="primary" href="{{ '/notes/' | relative_url }}">Notes</a>
    <a href="{{ '/models/' | relative_url }}">Models</a>
    <a href="{{ '/publications/' | relative_url }}">Research</a>
    <a href="{{ '/cv/' | relative_url }}">CV</a>
  </div>
</div>

### Latest Notes
{% assign latest = site.notes | sort: "date" | reverse %}
<div class="plain-list">
{% for n in latest limit: 3 %}
  {% assign mins = n.content | number_of_words | divided_by: 200 | plus: 1 %}
  <a class="plain-row" href="{{ n.url | relative_url }}"><span>{{ n.title }}</span><span class="muted">{{ n.subject }} &middot; {{ mins }} min</span></a>
{% endfor %}
</div>

### How I think about research
I don't think human behaviour can be predicted. People surprise you, and I'm not sure I'd want it any other way. A model that explained everyone perfectly would take the fun out of it.

What I like is the work itself. I like sitting with a hard bit of maths, changing one equation at a time, and getting to a result that finally comes out clean. The answer matters, but the working-out is the part I enjoy.

---

Outside research, I read a bit of philosophy, mostly Camus, and I spend a lot of time just thinking about what to do next.

Other things I do when I'm not working:
* <i class="fas fa-fw fa-desktop"></i> **Tech and Linux:** soldering small electronics, fiddling with my PC, trying new Linux distros, buying gadgets I don't need.
* <i class="fas fa-fw fa-dumbbell"></i> **Fitness:** gym, bodyweight workouts and badminton.
* <i class="fas fa-fw fa-tv"></i> **Anime:** *Death Note*, *Vinland Saga*, and *Attack on Titan* most of all.

---

> "We're born free. All of us. Free. Some don't believe it, some try to take it away. To hell with them! Water like fire, mountains of ice... Lay your eyes on that, and you'll know what freedom is, that it's worth fighting for! Fight to live, risk it all for even a glimmer of real freedom!... Fight. Fight. Fight. FIGHT! FIGHT!!!"  
> — **Eren Yeager, Attack on Titan**

