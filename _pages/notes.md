---
layout: single
title: "Notes"
permalink: /notes/
classes: wide
---

My study notes, written out in full so that every step can be followed. Looking for something to play with? See the [interactive models]({{ '/models/' | relative_url }}).

<input id="note-filter" type="search" placeholder="Filter notes by title or course..." aria-label="Filter notes">

{% assign grouped_notes = site.notes | group_by: "subject" %}
{% for group in grouped_notes %}
<section class="note-card" data-subject="{{ group.name }}">
  <h2>{{ group.name }} <span class="pill">{{ group.items.size }} notes</span></h2>
  <ul>
  {% assign sorted_items = group.items | sort: "order" %}
  {% for post in sorted_items %}
    {% assign mins = post.content | number_of_words | divided_by: 200 | plus: 1 %}
    <li>
      <a href="{{ post.url | relative_url }}"><strong>{{ post.title }}</strong></a>
      <small>{{ mins }} min read</small>
    </li>
  {% endfor %}
  </ul>
</section>
{% endfor %}
