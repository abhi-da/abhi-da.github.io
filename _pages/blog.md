---
title: "Blog"
permalink: /blog/
layout: single
classes: wide
---

Welcome to my blog. Here I write about travel, research, thoughts, and experiences.

{% assign grouped_by_category = site.posts | group_by: "category" %}

{% for cat_group in grouped_by_category %}
{% if cat_group.name != "" %}

## {{ cat_group.name | capitalize }}

{% assign sub_grouped = cat_group.items | group_by: "subcategory" %}

{% for sub_group in sub_grouped %}

{% if sub_group.name != "" %}
### {{ sub_group.name }}
{% endif %}

<div class="post-list">
{% for post in sub_group.items %}
  <a class="post-row" href="{{ post.url | relative_url }}">
    <span class="post-title">{{ post.title }}</span>
    <span class="post-date">{% if post.date %}{{ post.date | date: "%b %d, %Y" }}{% endif %}</span>
  </a>
{% endfor %}
</div>

{% endfor %}

{% endif %}
{% endfor %}
