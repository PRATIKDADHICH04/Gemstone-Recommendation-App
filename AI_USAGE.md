# AI Usage Declaration - AstraGem

This document declares the AI tools, methodologies, and prompts used during the design and development of the **AstraGem** full-stack gemstone recommendation system.

---

## 🎨 Asset Generation (Gemstones)

The high-quality faceted gemstone images displayed on the user interfaces were generated using the text-to-image AI model.

The specific prompts used for generating each asset are listed below:

1. **Ruby** (`ruby.png`):
   > *"A beautiful faceted ruby gemstone, glowing with a deep red brilliance under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
2. **Pearl** (`pearl.png`):
   > *"A large, flawless white natural pearl gemstone, displaying a soft iridescent lustre under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
3. **Emerald** (`emerald.png`):
   > *"A beautiful emerald cut green emerald gemstone, displaying vibrant deep green brilliance under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
4. **Blue Sapphire** (`blue_sapphire.png`):
   > *"A beautiful faceted deep blue sapphire gemstone, sparkling with royal blue brilliance under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
5. **Yellow Sapphire** (`yellow_sapphire.png`):
   > *"A beautiful faceted yellow sapphire gemstone, glowing with golden yellow brilliance under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
6. **Opal** (`opal.png`):
   > *"A beautiful oval cabochon cut natural opal gemstone, showing play of fire colors (red, green, blue flashes) under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
7. **Red Coral** (`red_coral.png`):
   > *"A polished oval red coral gemstone, with a rich crimson red color under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*
8. **Amethyst** (`amethyst.png`):
   > *"A beautiful faceted violet amethyst gemstone, sparkling with purple brilliance under professional studio lighting, resting on a luxurious dark velvet surface. High definition, realistic close-up photo."*

---

## 💻 Code and Architecture Generation

AI code-generation was utilized to create:

* **MERN Boilerplate Layouts**: Scaffolding directories, routing hierarchies, and model files.
* **Astrological Calculations**: Generating date-boundary algorithms to evaluate standard gregorian birth dates into corresponding Zodiac signs.
* **Tailwind CSS v4 Integration**: Leveraging modern Tailwind CSS v4 `@theme` variables, Google Fonts imports, custom keyframes, and fluid layouts (cosmic themes, glassmorphism overlays).
* **Database Resiliency Patterns**: Modifying standard database adapters (`db.js`) to log offline database states without crashing the server, improving testability.
* **CRUD Safety Constraints**: Incorporating custom relational constraints (e.g. blocking gemstone deletes if associated rules exist) inside Express route controllers.
