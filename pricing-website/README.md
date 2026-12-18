<div align="center">

# 💳 NoteNest Pricing Cards

A responsive pricing section with a **Monthly / Yearly** billing switch

![NoteNest Pricing Cards](Screenshots.png/Price%20website%20screenshot.png)
</div>

---

## 🎯 About

NoteNest is a fictional study-notes app. This project shows its three pricing plans as cards. One click on the toggle switches every price, billing note and button label between monthly and yearly billing.

Built with plain HTML, CSS and JavaScript for the **Full-Stack Web Development internship at InternCircle**. All prices are made up for practice.

## ✨ Features

- 🔀 Monthly / Yearly toggle built with a real `<button>`
- 🏷️ **Popular** and **Best Value** ribbon badges
- 💸 Yearly prices are 20% lower, so the offer makes sense
- 🖱️ Smooth hover effects, turned off for reduced-motion users
- 📱 Responsive at 360px, 768px and 1280px
- ⌨️ Keyboard accessible with a visible focus outline
- 🎨 Text contrast of at least 4.5:1

## 💰 Plans

| Plan | Monthly | Yearly (per month) |
|:---|:---:|:---:|
| Starter | ₹99 | ₹79 |
| Student ⭐ *Popular* | ₹199 | ₹159 |
| Team 🏆 *Best Value* | ₹399 | ₹319 |

## ⚙️ How It Works

Each price stores both values in HTML attributes, so the script has no repeated numbers:

```html
<strong data-monthly="₹199" data-yearly="₹159">₹199</strong>
```

When the toggle is clicked, `script.js` reads the attribute for the chosen billing cycle:

```js
billing = billing === "monthly" ? "yearly" : "monthly";
el.textContent = el.dataset[billing];
```

## 📁 Structure

```
pricing-cards/
├── index.html
├── style.css
├── script.js
├── Screenshots.png
└── README.md
```

## 🚀 Run Locally

Download the folder and open `index.html` in any browser. No installation needed.

## 👩‍💻 Author

**Praveena M**, Full-Stack Web Development Intern at InternCircle

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/praveena-murugesan-07749336b/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/PraveenaMurugesan)
