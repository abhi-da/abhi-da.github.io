---
layout: single
title: "Notes"
permalink: /notes/
author_profile: true
classes: wide
---

Study notes, written out in full so that every step can be followed. Open a folder to see what is inside. Looking for something to play with? Try the [interactive models]({{ '/models/' | relative_url }}).

<input id="note-filter" type="search" placeholder="Filter notes" aria-label="Filter notes">

{% assign grouped_notes = site.notes | group_by: "subject" %}
{% for group in grouped_notes %}
<details class="note-card" data-subject="{{ group.name }}">
  <summary>
    <span class="folder-ico"><i class="far fa-folder ico-closed" aria-hidden="true"></i><i class="far fa-folder-open ico-open" aria-hidden="true"></i></span>
    <span class="folder-title">{{ group.name }}</span>
    <span class="muted">{{ group.items.size }}</span>
  </summary>
  <ul>
  {% assign sorted_items = group.items | sort: "order" %}
  {% for post in sorted_items %}
    {% assign mins = post.content | number_of_words | divided_by: 200 | plus: 1 %}
    <li>
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      <small>{{ mins }} min</small>
    </li>
  {% endfor %}
  </ul>
</details>
{% endfor %}
