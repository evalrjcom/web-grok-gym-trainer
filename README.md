# Expert Gym Trainer

A complete, production-ready single-page web app for gym training. Fully client-side (HTML + CSS + JS). No frameworks, no backend, no external APIs.

## Features

- **Dark, modern UI** with green accents, high contrast, mobile-friendly, and smooth animations
- **67 expert-level exercises** across compounds, Olympic/power, bodyweight, isolation, and specialty/machines
  - Each includes: name, category, primary + secondary muscles, equipment, difficulty, practical form cues, and common mistakes
- **Powerful search & filters** by name, muscle, equipment, category, and difficulty
- **Ready-to-use program templates**:
  - Beginner Full Body (3x/week)
  - Strength-focused (5x5 style)
  - Hypertrophy Upper/Lower
  - Push / Pull / Legs
  - Powerbuilding
  - Olympic-focused
- **Workout logger** with localStorage persistence
  - Log sets, reps, weight (lbs/kg)
  - Session history
  - Simple stats (sessions, total sets, exercises used)
  - Recent muscle focus summary (last 14 days)
  - Personal records (highest weight per exercise)
  - Progressive overload suggestions
  - Export / Import logs as JSON
- Fully offline-capable after load. Data stays in your browser.

## Hosting on GitHub Pages

1. This repository includes a `.nojekyll` file (required for static sites that don't use Jekyll).
2. Go to **Settings → Pages**.
3. Source: Deploy from branch → `main` → `/ (root)`.
4. Save. The site will be live at `https://evalrjcom.github.io/web-grok-gym-trainer/` within a minute or two.

## Local Use

Open `index.html` in any modern browser. All data is stored in `localStorage` under the key `gymTrainerLogs_v1`.

## Exercise Categories Included

- **Compound**: Back Squat, Front Squat, Conventional & Sumo Deadlift, RDL, Bench, Incline Bench, OHP, Rows, Pull-ups, Chin-ups, Hip Thrust, Bulgarian Split Squat, Good Morning, Zercher, Pause Squat, Rack Pull, Close-Grip Bench, T-Bar Row
- **Olympic**: Power Clean, Hang Clean, Snatch, Clean & Jerk, Kettlebell Swing, Turkish Get-Up, KB Snatch, Power Snatch
- **Bodyweight**: Push-up variations, Dips, Lunges, Planks, Hanging Leg Raises, Burpees, Bodyweight Squat, Pistol, Muscle-Up, L-Sit
- **Isolation**: Lateral Raises, Face Pulls, Curls, Tricep work, Leg Curl/Extension, Calf Raises, Reverse Fly, Shrugs, Wrist Curls
- **Specialty**: Cable Row, Lat Pulldown, Cable Fly, Farmer’s Carry, Ab Wheel, Leg Press, Machine Press, Woodchop, Hip Abduction, Glute Kickback

Form cues emphasize bracing, neutral spine, bar path, tempo, and practical coaching points.

## Tech

- Pure vanilla HTML/CSS/JS
- Responsive design
- CSS animations (fade, hover, toast)
- Accessible markup where practical
- Secure client-side handling (textContent / escaped output)

Built for serious training. Focus on form, progressive overload, and consistency.
