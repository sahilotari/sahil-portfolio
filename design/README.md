# Portfolio design

Approved design for the portfolio, saved on 20 December 2026.

- `portfolio.html`: standalone copy. Double-click to open it; no server needed.
- `screenshots/`: full-page captures at desktop (1280px), tablet (768px) and phone (390px) widths.

This folder is a reference copy and is not part of the built site. The live code is in `src/`.

## Idea

Bright, bold and specific to Sahil. The main picture is a working Huffman tree that compresses his name, because Huffman coding is one of his own C++ projects. Visitors can type their own name into it.

## Colours

Defined as variables at the top of `src/index.css`.

| Name | Value | Used for |
|---|---|---|
| Yellow | `#ffc933` | Navigation, hero, contact |
| Blue | `#2438d6` | Projects background, links, highlights |
| Ink | `#17130c` | Text, buttons, heavy lines, footer |
| Paper | `#ffffff` | Main background, project cards |
| Tint | `#fff3cc` | Education background, hover |
| Muted | `#5c564b` | Secondary text |

The site has one light theme and no dark mode.

## Type

Familjen Grotesk for everything, bundled with the site through `@fontsource-variable/familjen-grotesk`.

| Element | Size |
|---|---|
| Name | 52 to 100px |
| Section headings | 32 to 48px |
| Item headings | 22px and up |
| Body | 17px |
| Technology lists | 15px |

## Page order

| Section | Background | Layout |
|---|---|---|
| Navigation | Yellow | Stays at the top; current section is highlighted |
| Hero | Yellow | Name and buttons on the left, Huffman tree on the right, four key numbers below |
| About | White | Heading left, text right |
| Experience | White | Dates and place left; company, role and technologies right |
| Projects | Blue | Three illustrated cards, then a list of three more |
| Skills | White | Four labelled rows |
| Education | Tint | Three columns led by large scores |
| Coding profiles | White | Four linked rows |
| Achievements and responsibilities | White | Two columns |
| Contact | Yellow | Large heading with email, LinkedIn and GitHub buttons |
| Footer | Ink | Copyright and a link back to the top |

## Screen sizes

- **Up to 900px:** the hero becomes one column, and achievements and responsibilities stack.
- **561 to 900px:** project cards show the picture beside the text.
- **Up to 760px:** remaining side-by-side layouts become one column, and the menu scrolls sideways.

Smooth scrolling and hover transitions are off for visitors who ask for reduced motion.

## Inspiration

- [Ram Maheshwari](https://www.rammaheshwari.com/): bright background, big headline, row of key numbers
- [Brittany Chiang](https://brittanychiang.com/): dates beside each role, highlighted navigation
- [Adham Dannaway](https://www.adhamdannaway.com/): project cards with pictures
- [Josh Comeau](https://www.joshwcomeau.com/): one memorable, personal illustration
