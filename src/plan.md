# Spec: Landing Page — El Fogón de Evelin

> Documento de especificación para desarrollo dirigido por especificación (spec-driven development) con IA.
> Cualquier asistente de IA que implemente esta landing debe seguir esta spec como fuente de verdad.

## 1. Resumen del proyecto

- **Nombre del negocio:** Bar Restaurante El Fogón de Evelin
- **Tipo de cocina:** Comida dominicana / sabor tradicional (no mallorquina, confirmado por la carta)
- **Dirección:** Carrer del Pare Bartomeu Pou, 18a, Nord, 07003 Palma, Illes Balears
- **Teléfono:** 871 96 12 18
- **Instagram:** [@elfogondeevelin1](https://www.instagram.com/elfogondeevelin1/)
- **Precio medio:** 10-20 € por persona
- **Popularidad:** 110 personas lo tienen guardado/notificado (Google)
- **Objetivo de la landing:** generar llamadas, visitas y conocimiento del menú/local. Una sola página (one-pager) con secciones ancla.

## 2. Horario de apertura (confirmado)

| Día | Horario |
|---|---|
| Lunes | 13:00–23:00 |
| Martes | 13:00–17:00 |
| Miércoles | Cerrado |
| Jueves | 13:00–23:00 |
| Viernes | 13:00–23:00 |
| Sábado | 13:00–23:00 |
| Domingo | 13:00–23:00 |

## 3. Identidad visual

### 3.1 Logo
- Archivo: `logo.png` (ya proporcionado)
- Estilo del logo: placa/insignia negra con borde rojo, tipografía en degradado naranja/dorado con efecto metálico y brillo cálido, ícono de gorro de chef y llama de fuego, banda blanca "RESTAURANTE" en rojo.
- El logo tiene un efecto de "glow" cálido (naranja/dorado), no neón frío. Este resplandor cálido es el que se debe usar como inspiración del acento de color de la web (NO verde/cian/rosa neón).

### 3.2 Paleta de colores (ACTUALIZADO — el cliente SÍ quiere colores claros)
Se sustituye la paleta oscura propuesta inicialmente. Nueva dirección: **fondo claro, con acentos cálidos tomados del logo** (rojo, naranja/dorado, negro como color de texto/contraste).

- **Fondo principal:** blanco cálido / crema claro (`#FAF6EF` o `#FFFBF5`)
- **Fondo secundario (secciones alternas):** beige muy claro (`#F2E9DC`)
- **Color primario (CTA, acentos):** rojo del logo (`#D32B1F` aprox.)
- **Color secundario:** naranja/dorado del logo (`#E8A23C` / `#D4791F`)
- **Texto principal:** negro/carbón (`#1C1A18`), no negro puro
- **Texto secundario:** gris cálido (`#6B6258`)
- **Detalles/líneas:** dorado apagado, sin efectos neón ni brillos saturados — el resplandor del logo se usa solo en el propio logo, no se replica como efecto neón en toda la web.
- **Regla:** evitar tonos flúor (verde lima, magenta, cian eléctrico). Los rojos/naranjas deben leerse como "cálidos y apetitosos", no como neón de cartel.

### 3.3 Tipografía
- Títulos: tipografía con carácter, ligeramente condensada o con peso bold, que dialogue con el logo (ej. estilo "letrero de restaurante" pero más sobria para textos largos).
- Cuerpo: sans-serif legible (ej. Inter, Poppins o similar) para buena lectura en móvil.

## 4. Estructura de información (secciones de la landing)

1. **Header / Nav fijo:** Logo + enlaces ancla (Inicio, Carta, Sobre nosotros, Ubicación, Contacto) + icono Instagram (@elfogondeevelin1) + botón CTA "Llamar ahora" / "Cómo llegar"
2. **Hero:** Logo o imagen de plato destacado + título ("Sabor Tradicional Dominicano en el corazón de Palma") + subtítulo + 2 CTAs (Llamar / Ver carta)
3. **Sobre el restaurante:** breve historia/concepto (cocina dominicana, ambiente familiar) — **texto pendiente de redactar/confirmar con cliente**
4. **Carta destacada:** selección de categorías con 4-6 platos más representativos (ver sección 5), ilustrados con fotos reales de `assets/img/menufotos/` + botón "Ver carta completa" (enlaza al PDF o sección ampliada)
5. **Galería:** fotos de platos desde `assets/img/menufotos/` (y fotos del local cuando se reciban)
6. **Ubicación y horario:** mapa embebido (Google Maps), dirección, tabla de horario (sección 2), botón "Cómo llegar"
7. **Contacto / CTA final:** teléfono clicable (`tel:+34871961218`), enlace a Instagram, formulario opcional de reserva
8. **Footer:** dirección, teléfono, horario resumido, Instagram (@elfogondeevelin1), aviso legal

## 5. Contenido de la carta (extraído del PDF `menu_restaurante_ajustado.pdf`)

### Bebidas
| Producto | Precio |
|---|---|
| Agua 0,5L | 1,00€ |
| Agua 1,5L | 2,00€ |
| Refresco de lata | 1,50€ |
| Refresco botella 350ml | 1,80€ |
| Postobón uva/manzana | 2,00€ |
| Malta India | 2,00€ |
| Malteada | 3,00€ |
| Batidos (ver carta de batidos) | 4,00€ |
| Zumos naturales (limón, piña) | 3,00€ |
| Redbull | 2,00€ |
| Vino blanco | 1,50€ |
| Vino tinto | 2,00€ |
| Caña | 1,50€ |
| Cerveza (Estrella, Mahou, Sandy) | 1,50€ |
| Cerveza (Heineken, Budweiser) | 2,00€ |
| Cerveza Coronita | 3,00€ |
| Cerveza Presidente 350ml | 2,50€ |
| Cerveza Presidente 650ml | 4,00€ |
| Cubetazo cervezas (6 uds) | 10,00€ |

### Ron y whisky
| Producto | Precio |
|---|---|
| Chupito de Mamajuana | 1,50€ |
| Chupito de Ron | 1,50€ |
| Chupito de Whisky | 2,00€ |
| Cubata de Ron | 5,00€ |
| Cubata de Whisky | 5,00€ |
| Cubata Whisky reserva 12 años | 7,00€ |
| Gin tonic | 5,00€ |

### Platos principales (todos 10,00€)
- Bandera Dominicana (arroz, frijoles, carne, ensalada)
- Bandera de ternera guisada
- Bandera de pollo (guisado o frito)
- Bandera de costillas de cerdo
- Bandera de bistec (ternera a la plancha)
- Bandera de pechuga a la plancha
- Bandera de chuleta de aguja
- Bandera de chuleta ahumada
- Bandera de pescado (guisado, frito, plancha o vapor)
- Bandera de chivo (cabrito)
- Arroz moro de guandules (+ carne y ensalada)
- Arroz moro de frijoles negros (+ carne y ensalada)
- Mofongo (bolas de plátano con chicharrón, con carne guisada)

### Especialidades dominicanas
| Producto | Precio |
|---|---|
| Mangú (con chuleta/queso/salami/huevo/carne, etc.) | según acompañamiento |
| Picapollo 4 piezas | 8,00€ |
| Picapollo 6 piezas | 10,00€ |
| Picapollo 8 piezas | 15,00€ |
| Picapollo 12 piezas | 20,00€ |
| Picada 1-2 personas | 8,00€ |
| Picada 2-4 personas | 10,00€ |
| Picada 4-6 personas | 15,00€ |
| Picada 6+ personas | 20,00€ |
| Sancocho ración grande (con arroz y aguacate) | 10,00€ |
| Sancocho ración pequeña | 8,00€ |
| Mondongo (con arroz, yuca o patacón) | 10,00€ |
| Manitas de cerdo | 10,00€ |
| Pata de vaca | 10,00€ |

*Nota: Picadas y picapollos se pueden acompañar con yuca, patatas o patacón.*

### Alérgenos
La carta indica que dispone de varios alérgenos (apio, mostaza, sésamo, sulfitos, leche, moluscos, soja, cacahuetes, crustáceos, altramuces, huevos, pescado, frutos de cáscara, gluten). Se debe comunicar al camarero cualquier alergia/intolerancia antes de la comanda. Esta nota debe figurar en la sección de carta o en un pie de página.

## 6. Activos disponibles

- `logo.png` — logo oficial, ya disponible para el header/hero/footer
- `menu_restaurante_ajustado.pdf` — carta completa, ya disponible (se puede enlazar como descarga y/o usar su contenido para la sección de carta destacada en HTML)
- **Teléfono confirmado:** 871 96 12 18 → `tel:+34871961218`
- **Instagram confirmado:** [@elfogondeevelin1](https://www.instagram.com/elfogondeevelin1/) → usar como icono/enlace en header y footer
- **Imágenes del menú (fotos de platos):** ubicadas en `assets/img/menufotos/`. Deben usarse para ilustrar la sección de "Carta destacada" (sección 4.4) y/o la galería, asociando cada foto al plato correspondiente cuando sea posible. Nombres de archivo recomendados en kebab-case (ej. `mofongo.webp`, `bandera-dominicana.webp`) para facilitar el mapeo automático plato → imagen en el desarrollo.

## 7. Pendiente de recibir / confirmar

- Texto definitivo de "Sobre nosotros" (historia del restaurante / Evelin)
- Confirmar si el teléfono 871 96 12 18 también es WhatsApp, o si quieren solo botón de llamada
- Coordenadas exactas o enlace de Google Maps del local
- Métodos de pago aceptados
- Accesibilidad (movilidad reducida)
- Facebook u otras redes adicionales (Instagram ya confirmado, ver sección 6)

## 8. Requisitos funcionales

- F1: Botón de llamada directa `tel:+34871961218`
- F2: Mapa embebido con la dirección exacta
- F3: Sección de carta con categorías y precios extraídos del PDF (tabla 5)
- F4: Botón/enlace para descargar o ver el PDF original de la carta
- F5: Tabla de horario semanal visible (footer y/o sección ubicación)
- F6: Diseño responsive mobile-first
- F7: Indicador "Abierto/Cerrado ahora" calculado en base al horario (opcional, JS simple)
- F8: Botón flotante de WhatsApp (si se confirma número)

## 9. Requisitos no funcionales

- N1: Carga rápida — imágenes optimizadas (`.webp`)
- N2: SEO local — meta title/description, Open Graph, schema.org `Restaurant` con dirección, teléfono, horario y rango de precios
- N3: Accesibilidad — contraste AA mínimo entre texto y fondo claro, textos alternativos en imágenes
- N4: Sin uso de colores neón/flúor en ningún elemento de UI, aunque el fondo sea claro

## 10. Stack técnico sugerido

- HTML/CSS/JS plano o React (artifact) para la landing
- Tailwind o CSS con variables para theming (paleta sección 3.2)
- Sin frameworks pesados (no necesario backend para una landing informativa)

### Estructura de carpetas

```
/el-fogon-de-evelin
  index.html
  /assets
    /img
      /menufotos      ← fotos de los platos (ya disponibles)
    /css
    /js
  logo.png
  menu_restaurante_ajustado.pdf
  plan.md
```

## 11. Criterios de aceptación

- [ ] La paleta de color es clara/cálida, sin neón, inspirada en el logo
- [ ] El horario semanal coincide exactamente con la tabla de la sección 2
- [ ] Todos los platos del PDF están reflejados o enlazados desde la sección de carta
- [ ] El logo se integra correctamente en header, hero y footer
- [ ] El teléfono y la dirección son clicables (llamada y mapa)
- [ ] La página es completamente usable en móvil (375px de ancho mínimo)

## 12. Skills necesarias para la implementación (Claude)

- **frontend-design**: obligatoria para lograr una estética cuidada y no genérica, especialmente al trabajar con una paleta clara + acentos cálidos del logo.
- **pdf-reading**: ya utilizada para extraer el contenido de la carta (sección 5 de esta spec).
- **pdf** (opcional): si se desea regenerar o ajustar el PDF de la carta para enlazarlo como descarga limpia desde la web.
