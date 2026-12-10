---
layout: archive
title: "Notes"
permalink: /notes/
classes: wide
---

My study notes, written out in full so that every step can be followed. Looking for something to play with? See the [interactive models]({{ '/models/' | relative_url }}).

{% assign grouped_notes = site.notes | group_by: "subject" %}

{% for group in grouped_notes %}
  <h2>{{ group.name }}</h2>

  <ul>
  {% assign sorted_items = group.items | sort: "order" %}
  {% for post in sorted_items %}
    <li>
      <a href="{{ post.url | relative_url }}"><strong>{{ post.title }}</strong></a>
      {% if post.date %}
        <small>— {{ post.date | date: "%B %d, %Y" }}</small>
      {% endif %}
    </li>
  {% endfor %}
  </ul>

  <hr>
{% endfor %}
