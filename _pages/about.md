---
permalink: /
layout: archive
excerpt: "About me"
author_profile: true
classes: wide
---
Hi, I am Abhijeet! I study Economics and I am currently doing my PhD at the Indira Gandhi Institute of Development Research (IGIDR) in Mumbai. Before this, I completed my master's degree at CESP, JNU. 

My research focuses on network economics—basically trying to understand how human networks form, why people connect, and why those connections sometimes break. 

### My View on Research
I do not believe we can predict human behavior. We are not like physical matter—our actions are far too unpredictable. To me, trying to predict people misses the point, and if we ever fully figured people out, life would lose its charm!

What I truly enjoy is the process itself: sitting down with complex math, tweaking equations step-by-step, and working through problems until everything lands on a clean result. For me, the beauty is in doing the work, not just the final answer.

---

Outside of my main research, I am deeply interested in philosophy—especially the ideas of Albert Camus. I often spend time just sitting and reflecting, genuinely curious about where life goes next.

I also love exploring random hobbies in my free time:
* <i class="fas fa-fw fa-desktop"></i> **Tech & Linux:** Building electronics, tinkering with my PC setup, trying out different Linux Distributions, and collecting cool gadgets.
* <i class="fas fa-fw fa-dumbbell"></i> **Fitness:** Gym workouts, bodyweight training, and playing badminton.
* <i class="fas fa-fw fa-tv"></i> **Anime:** Big fan of story-driven shows like *Death Note*, *Vinland Saga*, and especially *Attack on Titan*.

---



### What I Work On
* **Networks:** how people choose whom to connect to, and why links form or break.
* **Public goods and contests:** who contributes, who free rides, and what strategic rivalry does to effort.
* **Industrial organization:** strategic interaction between firms, platforms and regulators.

### Latest Notes
{% assign latest = site.notes | sort: "date" | reverse %}
<ul>
{% for n in latest limit: 5 %}
  <li><a href="{{ n.url | relative_url }}"><strong>{{ n.title }}</strong></a> <small>({{ n.subject }})</small></li>
{% endfor %}
</ul>
Want to play with the models instead of reading about them? Try the [interactive Solow and overlapping-generations explorers]({{ '/models/' | relative_url }}).

---

> "We're born free. All of us. Free. Some don't believe it, some try to take it away. To hell with them! Water like fire, mountains of ice... Lay your eyes on that, and you'll know what freedom is, that it's worth fighting for! Fight to live, risk it all for even a glimmer of real freedom!... Fight. Fight. Fight. FIGHT! FIGHT!!!"  
> — **Eren Yeager, Attack on Titan**

