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
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container"); // This container connects to the HTML div

    // 2. Define a JavaScript object for our http source and our data rows for the Living in the World grid
    var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
    var living_in_the_world = [
        {"flag": "0/01/Flag_of_California.svg", "greeting": "Born and raised here", "description": "California - My home and favorite state"},
    ];
 var http_source = "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Flag_of_the_United_States_%281912-1959%29.svg/250px-Flag_of_the_United_States_%281912-1959%29.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail";
    var living_in_the_world = [
        {"flag": "USA.svg.webp", "greeting": "The country I was born in", "description": "My favorite country"},
    ];
    // 3a. The OCS card grid adjusts its columns to the available space.

    // 3b. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        // Create a grid cell for each location
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";
        // Add "img" HTML tag for the flag
        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag; // concatenate the source and flag
        img.alt = location.flag + " Flag"; // add alt text for accessibility

        // Add "p" HTML tag for the description
        var description = document.createElement("p");
        description.textContent = location.description; // extract the description

        // Add "p" HTML tag for the greeting
        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;  // extract the greeting

        // Append img and p HTML tags to the grid item DIV
        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        // Append the grid item DIV to the container DIV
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