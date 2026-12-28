# Sumit Yadav · Developer portfolio

[Portfolio](https://my-portfolio-49e7.vercel.app/) · [One-page resume](public/Sumit_Yadav_Resume.pdf)

A single-page portfolio built with React, Vite and Tailwind CSS. It features JobBuddy AI, CineMatch AI and SumoChat AI. Tomato Live and Weather Hub appear under “Show more projects”. The illustrations show example workflows.

## Explore the portfolio

- Use “How it works” on any project to open its walkthrough. Move through all five with Previous and Next. Escape closes the dialog and returns focus to the card.
- Select a category in Skills to see the tools and a repository where I used them.
- The site starts in dark mode. The header theme switch and the animation control next to the tech stack remember the visitor’s choices. A reduced-motion system setting turns animations off on page load.
- The introduction uses Canvas, SVG and CSS. Its animation loop stops while the tab is hidden or the introduction is out of view.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before deploying. Use `npm run preview` to check the production build. Vercel serves the generated `dist` directory.

## Contact form

With no configuration, the form opens a draft in the visitor’s email app. Direct email and phone links remain available. To send through EmailJS, set these public client values in Vercel or an untracked `.env.local` file and rebuild.

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The EmailJS template receives `from_name`, `from_email`, `message` and `to_name`. Use `from_email` for the reply address. Keep private credentials out of Vite environment variables.

## Update content

- Edit profile links in `src/profile.js`, project descriptions in `src/sections/Projects.jsx` and education and coding milestones in `src/sections/About.jsx`.
- Update the skill categories and their example repositories in `src/sections/Skills.jsx`.
- Update certificates, public credential URLs and any Google sign-in hints in `src/sections/Certificates.jsx`.
- Replace `public/Sumit_Yadav_Resume.pdf` to update the download. Keep contact details and the no-script email link in sync.
- The portrait uses a clipping path fitted to `public/profile-photo.jpg`. Adjust the path in `src/Components/Portrait.jsx` if the photo changes.
