---
layout: post
title: About
permalink: /about/
comments: true
gallery_images:
  - family+cousins.jpeg
  - sibling.jpeg
  - friends.jpeg
  - graduation.jpeg
---

<!-- markdownlint-disable MD033 -->

## As a conversation Starter

Here are some of my hobbies:

- 𓏠 Legos - I like building things and experimenting with how they work
- 📈 Investing - Teen accounts, financial research and DECA
- 🤖 Robotics - Optix 3749 Member, I also participated in Robotics throughout middle school
- 🎮 Video Games - Roblox, Fortnite, Valorant, and Minecraft, I usually play with friends
- 🏈 Football - I play football with my friends and fantasy football
- 🎵 Music - My favorite music artist is Travis Scott



### Journey in Life

Here is what I did over my life:

- 🏥 Born in 2012 in Santa Clara, Northern California
- 🏫 Graduated Del Sur Elementary in 2022, where I joined Math Olympiad.
- 🎒 Graduated Oak Valley Middle School in 2026, joined the coding club and participated in several clubs throughout, including - Astronomy, Investing, and Film.
- 📚 Attending Del Norte High School since 2026, joined the school robotics club: Optix 3749
- 🎓 Expected to graduate high school in 2030
<!-- The OCS grid grammar styles the container; JavaScript uses its id to add locations. -->
<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>


<script>
    // 1. Connect to the HTML container
    var container = document.getElementById("grid_container");

    // 2. Define the image source
    var http_source = "https://upload.wikimedia.org/wikipedia/commons/";

    // 3. Add both locations to the SAME array
    var living_in_the_world = [
        {
            "flag": "0/01/Flag_of_California.svg",
            "greeting": "Born and raised here",
            "description": "California - My home and favorite state"
        },
        {
            "flag": "f/f5/Flag_of_the_United_States_%281912-1959%29.svg",
            "greeting": "The country I was born in",
            "description": "My favorite country"
        }
    ];

    // 4. Build the grid
    for (const location of living_in_the_world) {

        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";

        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag;
        img.alt = location.flag + " Flag";

        var description = document.createElement("p");
        description.textContent = location.description;

        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;

        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        container.appendChild(gridItem);
    }
</script>


Culture, Family, and Fun

Everything for me, as for many others, revolves around family, friends, and making the most of my life.

- I grew up here in San Diego, California. I have one sibling who is a younger sister.
-  I enjoy spending time with my family and have traveled out of the country to places including Iceland, France, Switzerland, England, and Mexico.
- I like exploring accessible things on the internet and have tried lots of things from 3D modeling to drawing animation digitally.
- The gallery of pics has some of my family, friends, and other memorable moments.

<comment>
Gallery of Pics
</comment>
{% comment %}
Assign the one-per-line front matter list for the gallery iteration.
{% endcomment %}
{% assign gallery_images = page.gallery_images %}
<div class="ocs__grid ocs__grid--gallery">
  {% comment %}
  Render one OCS thumbnail for each filename in the list.{% endcomment %}
  {% for image in gallery_images %}
  <div class="ocs__grid-cell">
    <div class="ocs__image-frame ocs__image-frame--cover ocs__image-frame--thumbnail">
      <img src="{{site.baseurl}}/images/about/{{image}}" alt="Image {{forloop.index}}">
    </div>
  </div>
  {% endfor %}
</div>