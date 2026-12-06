# saray-web

Sitio informativo de la pastelera Saray Ruiz: Home, Sobre mí y Contacto. Es una exportación estática de los diseños, lista para GitHub Pages.

- **Colaboración:** este año los turrones se hacen con Dzurt Jaipur, así que todos los enlaces de compra llevan a [dzurtjaipur.es](https://dzurtjaipur.es). No hay tienda en esta versión.
- **Contacto:** sarayruizrodriguez@gmail.com · [Instagram](https://www.instagram.com/sarayruizrodriguez/)
- **Diseño:** hay una versión de escritorio (raíz del repo) y una versión móvil (carpeta `movil/`). Un pequeño script en cada página lleva al visitante a la versión que corresponde a su pantalla (menos de 768 px = móvil). Para forzar una u otra: `?escritorio` o `?movil` al final de la dirección.
- **Versión con tienda:** la web completa (Turrones, 8 fichas de producto y carrito de demostración) se conserva en la rama `version-con-tienda`, para enlazarla más adelante a Shopify.

## Cómo verlo en local

Son páginas HTML simples, sin build:

```
python3 -m http.server
```

Luego abre http://localhost:8000.
