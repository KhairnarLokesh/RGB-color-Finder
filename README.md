# 🎨 Random RGB Color Finder

This is a simple and interactive web application built using **HTML**, **CSS**, and **JavaScript** that generates a random RGB color on button click. The color is applied as the background of a `div`, and its RGB value is displayed on the screen.

## 🧪 Live Demo

> _Coming soon: Add your GitHub Pages or live link here._

## 📸 Screenshot

> *(Optional: Add a screenshot of the UI here)*

---

## 🚀 Features

- Generates random RGB color values using JavaScript
- Updates the background color of a `div` in real-time
- Displays the RGB color code inside an `h1` element
- Clean, beginner-friendly code using DOM manipulation and event handling

---

## 🧠 How It Works

When the button is clicked:

1. A random RGB color is generated.
2. The background of the `div` is updated to that color.
3. The RGB code is shown in the heading.
4. A message (`"color updated"`) is logged in the browser console.

---


## 🧩 Code Example

```javascript
let btn = document.querySelector("button");
btn.addEventListener("click", function() {
    let h1 = document.querySelector('h1');
    let randomcolor = getrandomcolor();
    h1.innerText = randomcolor;

    let div = document.querySelector("div");
    div.style.background = randomcolor;

    console.log("color updated");
});

function getrandomcolor() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    let color = `rgb(${red},${green},${blue})`;
    return color;
}
