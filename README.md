# saray-web

Static demo of the website for pastry chef Saray Ruiz and her Norte turrones. It was exported from the design mockups so the client can review it in a browser.

- **Pages:** Home (`index.html`), Sobre mí, Turrones, Contacto, and a product page for each of the 8 Norte products.
- **Demo only:** the cart, the "Añadir al carrito" button and the newsletter form are placeholders and don't do anything. Texts marked "PROVISIONAL" still need to be confirmed with Saray.
- **Layout:** the design is desktop-only (1440 px wide). On phones it shows as a scaled-down version of the desktop page.
- **Future:** the final site will be built in Shopify.

## How it works

The pages are plain HTML. `dc-lite.js` is a small script that fills in the product data, the Turrones filters and the quantity buttons. Nothing needs to be built: GitHub Pages serves the files exactly as they are in the repo.

To view it locally:

```
python3 -m http.server
```

Then open http://localhost:8000.
