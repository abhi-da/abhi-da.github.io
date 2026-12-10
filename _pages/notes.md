---
layout: single
title: "Notes"
permalink: /notes/
classes: wide
---

My study notes, written out in full so that every step can be followed. Each course is a folder: click one to see the notes inside. Looking for something to play with? See the [interactive models]({{ '/models/' | relative_url }}).

<div class="note-tools">
  <input id="note-filter" type="search" placeholder="Filter notes by title or course..." aria-label="Filter notes">
  <button type="button" id="note-open-all" class="tool-btn">Open all</button>
  <button type="button" id="note-close-all" class="tool-btn">Close all</button>
</div>

{% assign grouped_notes = site.notes | group_by: "subject" %}
{% for group in grouped_notes %}
<details class="note-card" data-subject="{{ group.name }}">
  <summary>
    <span class="folder-ico"><i class="fas fa-folder ico-closed" aria-hidden="true"></i><i class="fas fa-folder-open ico-open" aria-hidden="true"></i></span>
    <span class="folder-title">{{ group.name }}</span>
    <span class="pill">{{ group.items.size }} notes</span>
  </summary>
  <ul>
  {% assign sorted_items = group.items | sort: "order" %}
  {% for post in sorted_items %}
    {% assign mins = post.content | number_of_words | divided_by: 200 | plus: 1 %}
    <li>
      <a href="{{ post.url | relative_url }}"><i class="far fa-file-alt" aria-hidden="true"></i> <strong>{{ post.title }}</strong></a>
      <small>{{ mins }} min read</small>
    </li>
  {% endfor %}
  </ul>
</details>
{% endfor %}
