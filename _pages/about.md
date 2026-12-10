---
permalink: /
layout: archive
excerpt: "About me"
author_profile: true
classes: wide
---

<div class="hero">
  <p class="kicker">PhD student &middot; Economics &middot; Mumbai</p>
  <h2>Hi, I am Abhijeet.</h2>
  <p>I am doing my PhD at the Indira Gandhi Institute of Development Research (IGIDR) in Mumbai, after a master's at CESP, JNU. My research is about how human networks form, why people connect, and why those connections sometimes break.</p>
  <div class="btn-row">
    <a class="primary" href="{{ '/notes/' | relative_url }}">Read my notes</a>
    <a href="{{ '/models/' | relative_url }}">Play with the models</a>
    <a href="{{ '/publications/' | relative_url }}">Research</a>
    <a href="{{ '/cv/' | relative_url }}">CV</a>
  </div>
</div>

{% assign subjects = site.notes | map: "subject" | uniq %}
<div class="stat-strip">
  <div class="stat"><b>{{ site.notes.size }}</b><span>Study notes</span></div>
  <div class="stat"><b>{{ subjects.size }}</b><span>Courses covered</span></div>
  <div class="stat"><b>2</b><span>Interactive models</span></div>
  <div class="stat"><b>{{ site.talks.size }}</b><span>Talks given</span></div>
</div>

### What I Work On
<div class="card-grid">
  <div class="card"><div class="meta">Networks</div><h4>Who links to whom</h4><p>How people choose their connections, and why links form or break.</p></div>
  <div class="card"><div class="meta">Public goods and contests</div><h4>Free riding and rivalry</h4><p>Who contributes, who free rides, and what rivalry does to effort.</p></div>
  <div class="card"><div class="meta">Industrial organization</div><h4>Strategic markets</h4><p>Interaction among firms, platforms and regulators, such as digital piracy.</p></div>
</div>

### Latest Notes
{% assign latest = site.notes | sort: "date" | reverse %}
<div class="card-grid">
{% for n in latest limit: 3 %}
  {% assign mins = n.content | number_of_words | divided_by: 200 | plus: 1 %}
  <div class="card"><a class="stretch" href="{{ n.url | relative_url }}">
    <div class="meta">{{ n.subject }} &middot; {{ mins }} min read</div>
    <h4>{{ n.title }}</h4>
  </a></div>
{% endfor %}
</div>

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



> "We're born free. All of us. Free. Some don't believe it, some try to take it away. To hell with them! Water like fire, mountains of ice... Lay your eyes on that, and you'll know what freedom is, that it's worth fighting for! Fight to live, risk it all for even a glimmer of real freedom!... Fight. Fight. Fight. FIGHT! FIGHT!!!"  
> — **Eren Yeager, Attack on Titan**

