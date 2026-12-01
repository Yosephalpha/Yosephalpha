# Zomato Restaurant Discovery UI

A responsive restaurant discovery frontend inspired by Zomato, built with semantic HTML5, custom CSS3, and Bootstrap, paired with standalone CSS styling demos.

## Project Structure

```text
zomato-frontend-ui/
├── index.html                   # Primary Zomato homepage (hero banner, city search, meal categories)
├── CSS/
│   ├── Style.css                # Layout styles for hero wrapper, banner, and meal cards
│   └── Style.html               # Comparison of inline, internal, and external CSS
├── HTML/
│   ├── one.htm                  # Restaurant search form (city dropdown, meal preference, filters)
│   └── home-bootstrap.html      # Bootstrap-styled homepage layout variant
└── IMAGE/
    ├── banner.png               # Hero banner image
    ├── breakfast.png            # Quick-search meal category assets
    ├── lunch.png
    ├── Dinner.png
    ├── Drinks.png
    ├── Snacks.png
    └── NightLife.png
```

## Features

- **Hero Search Section**: Full-width banner with location dropdown selector and restaurant search bar.
- **Quick Search Meal Grid**: Categorized discovery cards for Breakfast, Lunch, Drinks, Snacks, Dinner, and Nightlife.
- **Form & Styling Exercises**: Dedicated pages demonstrating Bootstrap grid layouts, form inputs, and inline/internal/external CSS cascade rules.

## Preview Locally

Because `index.html` references `/CSS/Style.css` and `/IMAGE/*.png` from the web root, serve this folder with any static HTTP server from inside `projects/zomato-frontend-ui`:

```bash
npx serve .
```

Then open the local URL printed in your terminal (typically `http://localhost:3000`).
