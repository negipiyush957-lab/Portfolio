# Piyush Singh Negi: portfolio

React 18 + TypeScript + Tailwind CSS 3 + Framer Motion, built with Vite 5 (runs on Node 18).

## Run

```
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, then production build into dist/
```

## Edit content

Everything is in `src/data.ts`. You never need to edit the section files to change text.

| To do | Where |
|---|---|
| Add your photo | Put `photo.png` in `public/`, then set `profile.photo = '/photo.png'` |
| Add GitHub / LinkedIn / LeetCode / CodeChef | Fill the `href`s in `socials` (empty ones are hidden) |
| Link a project | Set `link` on the project (empty hides the button) |
| Add project screenshots | Put images in `public/projects/` and list up to 3 paths in `images` |

## Structure

```
src/
  data.ts              content
  components/          FadeIn, Magnet, AnimatedText, Buttons
  sections/            Hero, Marquee (skills), About, Experience, Projects, Contact
```
