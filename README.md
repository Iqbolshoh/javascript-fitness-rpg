# 🏋️ Fitness RPG

Turn workouts into **XP** and level up a real-life fitness character. 🎮 Fitness RPG is a small three-page web app: log a run, a workout or a hardcore session, watch the XP bar fill, and level up every 100 XP.

Plain **HTML, CSS and JavaScript**. No build step, no dependencies, no tracking: progress stays in your browser. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🎯 XP and Levels](#-xp-and-levels)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🎮 **Three missions:** 🏃 Run (+10 XP), 💪 Workout (+20 XP) and 🔥 Hardcore (+50 XP).
- ⚡ **Levels:** every 100 XP raises your level, and the leftover XP carries into the next one.
- 📊 **Animated XP bar** with a green-to-cyan gradient.
- 👤 **Player profile** with class, level, XP, total XP and missions done.
- 🏅 **Achievements that unlock:** First Workout (1 mission), Consistency Starter (10 missions) and XP Collector (500 XP); locked ones are greyed out with a 🔒.
- 💾 **Progress is saved** in `localStorage`, so it survives reloads and is shared by every page.
- 🌄 **Background slider:** three gym photos cross-fade every 4 seconds.
- 🎨 **Dark glassmorphism UI:** blurred cards, a sticky blurred navbar and the Inter font.
- 📱 **Mobile-friendly** layout down to 390 px.

## 📸 Screenshots

### 🏠 Home

![Home page](./screenshots/home.webp)

### ⚡ Training Center

| Fresh start | After three missions |
| :---: | :---: |
| ![Training page](./screenshots/training.webp) | ![Training with 80 XP](./screenshots/training-progress.webp) |

| Level up | Progress kept after a reload |
| :---: | :---: |
| ![Level 2 reached](./screenshots/training-level-up.webp) | ![Training after reload](./screenshots/training-after-reload.webp) |

### 👤 Player Profile

| New player, achievements locked | After six missions, first achievement unlocked |
| :---: | :---: |
| ![Profile page](./screenshots/profile.webp) | ![Profile after training](./screenshots/profile-after-training.webp) |

### 📱 Mobile (390 px)

| Home | Training | Profile |
| :---: | :---: | :---: |
| ![Mobile home](./screenshots/mobile-home.webp) | ![Mobile training](./screenshots/mobile-training.webp) | ![Mobile profile](./screenshots/mobile-profile.webp) |

## 🕹 How to Use

1. 🏠 Open **Home** to see the XP rules.
2. ⚡ Go to **Training** and press a mission button after each real workout.
3. 📈 Watch the XP bar fill. At 100 XP you reach the next level.
4. 👤 Open **Profile** to see your level, total XP, missions done and which achievements are unlocked.
5. 💾 Come back later: your progress is still there. To start over, clear this site's data in the browser.

## 🎯 XP and Levels

| Mission | XP |
| --- | --- |
| 🏃 Run | +10 |
| 💪 Workout | +20 |
| 🔥 Hardcore | +50 |

- 🔁 Every **100 XP** = **+1 level**; the XP above 100 stays as progress toward the next level.
- 📊 The XP bar width equals the current XP in percent.

| Achievement | How to unlock |
| --- | --- |
| 🥉 First Workout | Complete 1 mission |
| 🔥 Consistency Starter | Complete 10 missions |
| ⚡ XP Collector | Earn 500 XP in total |

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-fitness-rpg.git
cd javascript-fitness-rpg
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You can also open `index.html` directly in a browser. 🌐 An internet connection is needed for the background photos and the Inter font.

## 🗂 Structure

```text
javascript-fitness-rpg/
├── index.html      # 🏠 Home: welcome card and XP rules
├── training.html   # ⚡ Training Center: level, XP bar, mission buttons
├── profile.html    # 👤 Player profile and achievements
├── style.css       # 🎨 Glassmorphism theme, navbar, cards, XP bar, background slider
├── script.js       # 🧠 XP, levels, achievements, localStorage, background slider
└── screenshots/    # 📸 Images used in this README
```

## 🛠 Tech Stack

- 🧱 **HTML5** for the three pages
- 🎨 **CSS3**: `backdrop-filter` glass cards, gradients, transitions
- ⚙️ **Vanilla JavaScript**: XP logic, `localStorage` and the background slider
- 🖼 **Unsplash** photos and the **Inter** font from Google Fonts

## 🤝 Contributing

Ideas and pull requests are welcome. 💡 Some directions:

- 🏅 More missions and achievements
- ♻️ A reset-progress button
- 🔊 Sound and a level-up animation
- 📅 A workout history with daily streaks

Fork the repo, create a branch, commit your change and open a pull request.

## 📄 License

Released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business and creative ideas. Let's connect!

<div align="center">
  <table>
    <tr>
      <td><a href="https://iqbolshoh.uz" target="_blank"><img src="https://img.icons8.com/color/48/domain.png" height="40" width="40" alt="Website" title="Website" /></a></td>
      <td><a href="mailto:iilhomjonov777@gmail.com" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/gmail.svg" height="40" width="40" alt="Email" title="Email" /></a></td>
      <td><a href="https://github.com/iqbolshoh" target="_blank"><img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg" height="40" width="40" alt="GitHub" title="GitHub" /></a></td>
      <td><a href="https://linkedin.com/in/iqbolshoh" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/linkedin.svg" height="40" width="40" alt="LinkedIn" title="LinkedIn" /></a></td>
      <td><a href="https://t.me/+998997799333" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/telegram.svg" height="40" width="40" alt="Telegram" title="Telegram" /></a></td>
      <td><a href="https://wa.me/998997799333" target="_blank"><img src="https://github.com/gayanvoice/github-active-users-monitor/blob/master/public/images/icons/whatsapp.svg" height="40" width="40" alt="WhatsApp" title="WhatsApp" /></a></td>
      <td><a href="https://instagram.com/iqbolshoh.dev" target="_blank"><img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg" height="40" width="40" alt="Instagram" title="Instagram" /></a></td>
      <td><a href="https://x.com/iqbolshoh_dev" target="_blank"><img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" height="40" width="40" alt="X" title="X (Twitter)" /></a></td>
      <td><a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank"><img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg" height="40" width="40" alt="YouTube" title="YouTube" /></a></td>
    </tr>
  </table>
</div>
