---
layout: tech-bite-list
title: "研究文章"
description: "研究资料、考察记录与随笔心得"
---

{{ site.content.pages.tech_bites.list_page.welcome_message | default: "Welcome to my collection of tech insights!" }} {{ site.content.pages.tech_bites.list_page.intro_text | default: "" }}

{{ site.content.pages.tech_bites.list_page.description | default: "" }}

## {{ site.content.pages.tech_bites.list_page.categories_title | default: "Categories" }}

{% for category in site.content.pages.tech_bites.list_page.categories %}
- **{{ category.name }}** - {{ category.description }}
{% endfor %}

{{ site.content.pages.tech_bites.list_page.closing_text | default: "" }}
