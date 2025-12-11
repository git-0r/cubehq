# GTG Perfumes Webpage

## Project Objective

This project aims to convert a Figma design into a fully responsive, pixel-perfect webpage using pure HTML, CSS, and JavaScript. The core goal is to demonstrate front-end development skills, attention to detail, and the ability to produce clean, maintainable code that accurately reflects a given design.

## Project Details

The original design can be found here:
[Figma Design Link](https://www.figma.com/design/1AL9FkPV5ZoD0lC2TKSLQH/HTML-Developer-Assignment-New?node-id=21001-8&t=yQXbeqawxTtTBchu-0)

## Technologies Used

- **HTML5:** For semantic structure and content.
- **CSS3:** For styling, layout, and responsiveness.
- **JavaScript (ES6+):** For interactive elements and dynamic behavior.
- **No frameworks or libraries (e.g., React, Vue, jQuery) were used.**

## Key Features & Requirements

### General

- **Pixel-Perfect Implementation:** The final output meticulously matches the Figma design.
- **Full Responsiveness:** The page is fully functional and visually appealing across desktop, tablet, and mobile screen sizes.
- **Clean & Maintainable Code:** Well-structured, readable, and organized code adhering to best practices.
- **Cross-Browser Compatibility:** Tested and functional on modern browsers (Chrome, Firefox, Edge, Safari).
- **Performance Optimization:** Minimized unnecessary CSS/JS and optimized asset usage.

### UI Specific

- **Responsive Header:** Transforms into a functional hamburger menu for tablet and mobile views.
- **Product Section (GTG Perfumes):**
  - **Functional Image Gallery:** Allows users to change the main product image by clicking on navigation arrows, dots, or thumbnail images.
  - **Dynamic Purchase Options:**
    - Radio buttons for fragrance selection and subscription type (Single/Double).
    - The "Add to Cart" link dynamically updates based on the user's selections (e.g., reflecting chosen fragrance(s) and subscription plan).
    - Single and Double Subscription options are expandable/collapsible, revealing nested choices and details.
- **"Our Collection" Section:** Implemented as an accordion component for organizing content.
- **Animated Stats Counter:** Numbers in the percentage section animate (count up from 0) when the user scrolls the section into view.
- **Comparison Table:** A fully functional and styled HTML table comparing product qualities.

## Installation & Setup

To run this project locally:

1.  **Clone the repository:**
    ```bash
    git clone [repository_url]
    cd [project-folder]
    ```
2.  **Open `index.html`:** Simply open the `index.html` file in your preferred web browser.

No build tools or server configurations are required due to the pure HTML, CSS, and JavaScript nature of the project.

## Project Structure

The project follows a clean and organized file structure:

```
/project-folder
├── index.html              # Main HTML file
├── css/
│   └── style.css           # All custom CSS styles
├── js/
│   └── script.js           # All custom JavaScript logic
├── assets/images/          # All image and SVG assets
│   ├── perf-1.png
│   ├── perf-2.png
│   ├── perf-3.png
│   ├── perf-4.png
│   ├── perf-lily.png
│   ├── perf-original.png
│   ├── perf-rose.png
│   ├── arose.png
│   ├── bella.png
│   ├── daisies.png
│   ├── gtg.png
│   ├── hero-background.png
│   ├── our-collection.png
│   ├── medal.svg
│   ├── check.svg
│   ├── cross.svg
│   ├── facebook.svg
│   ├── instagram.svg
│   ├── x.svg
│   ├── arrow-left.svg
│   ├── arrow-right.svg
│   └── chevron-down.svg
├── instructions.txt        # Original project instructions (for reference)
└── README.md               # This README file
```

## Evaluation Criteria

The project was developed with the following criteria in mind:

- **Accuracy in design implementation**
- **Code quality and structure**
- **Responsiveness and cross-browser compatibility**
- **Performance optimization**

## Bonus Points Implemented

- **CSS Animations:** Utilized for smoother UI experiences (e.g., hamburger menu, stats counter).
- **Lazy loading:** for images.
