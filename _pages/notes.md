---
layout: single
title: "Notes"
permalink: /notes/
---

Study notes, written out in full so that every step can be followed. Open a folder to see what is inside; the notes in a folder are in reading order.

<input id="note-filter" type="search" placeholder="Filter notes" aria-label="Filter notes">

{% assign visible = site.notes | where_exp: "n", "n.hidden != true" %}
{% for subj in site.data.subjects %}
{% assign items = visible | where: "subject", subj.name | sort: "order" %}
{% if items.size > 0 %}
<details class="note-card" data-subject="{{ subj.name }}">
  <summary>
    <span class="folder-title">{{ subj.name }}</span>
    <span class="muted">{{ items.size }}</span>
  </summary>
  <p class="folder-blurb muted">{{ subj.blurb }}</p>
  {% assign last_part = "" %}
  <ul>
  {% for post in items %}
    {% if post.part and post.part != last_part %}
    <li class="part-label">{{ post.part }}</li>
    {% assign last_part = post.part %}
    {% endif %}
    {% assign mins = post.content | number_of_words | divided_by: 200 | plus: 1 %}
    <li>
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      <small>{{ mins }} min</small>
    </li>
  {% endfor %}
  </ul>
</details>
{% endif %}
{% endfor %}
