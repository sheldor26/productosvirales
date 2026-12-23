# Auditoría SEO integral — 2026-12-23

Pedido por Juan: "revisión integral de cómo ganar posiciones en GSC, con todos los agentes necesarios, nivel experto". Se desplegaron 5 agentes en paralelo (modelo Fable) sobre el snapshot GSC #100 (28 días, 24/11 a 21/12): minería de oportunidades, SEO técnico, brecha de contenido vs. SERP real, competitividad en AI Overviews, y estructura de enlazado interno/silos. Ninguno tocó archivos del repo; los fixes de código de la sección 0 los aplicó Claude después, por separado.

## 0. Ya corregido en esta sesión (código, sin tocar contenido)

1. **Bug de raíz del enlazado automático.** `getRelatedGuides` (`src/data/guides.ts`) y el fallback por silo de `nextStepLinksForGuide` (`src/lib/related-guides.ts`) ordenaban siempre por `publishedDate` descendente → las 4 guías más recientes de cada categoría/silo se quedaban con todos los enlaces automáticos, dejando **149 de 325 guías sin ningún link entrante automático** (confirmado por 2 agentes de forma independiente: el de enlazado interno y el técnico). Cambiado a una rotación determinística por hash de `(slug origen + slug destino)`: mismo build da siempre el mismo resultado, pero reparte los enlaces entre todas las hermanas en vez de concentrarlos en las últimas publicadas.
2. **Link roto `/categoria/cuidado-personal`** (no existe esa categoría) en la ficha `kit-de-maquillaje` → corregido a `/categoria/belleza`.
3. **Token de precio roto `{{preciodif:MLA24601443:MLA8933826}}`** en la guía de pavas eléctricas (comparación Philips vs. Liliana): ambos productos están hoy a $59.999, la diferencia da $0 y se mostraba literal sin resolver. No era un bug de token, era que los precios convergieron. Reescribí la frase para mostrar los dos precios con `{{precio:...}}` en vez de un diff que hoy no existe, manteniendo el resto de la comparación (acero vs. función mate) intacto.
4. **Imagen principal (hero) de 324/325 guías con lazy-load** en vez de precarga — es la imagen más grande arriba del pliegue (LCP) y tenía menos prioridad que dos íconos del banner "Seguir en ML". Agregado `preload` (prop correcta en Next 16, reemplazó a `priority`) al `<Image>` del hero en `GuideRenderer.tsx`, igual que ya tenía el hero inline de las secciones.

Verificado: `tsc --noEmit` limpio, `check-price-tokens`/`check-canonical-product-links`/`check-guide-internal-links` en verde, `npm run build` exitoso. **Sin commitear** — diff abajo, a la espera de que Juan dé el OK.

## 1. Decisión que es de Juan (no la tomé yo)

**Riesgo de datos estructurados: 1.341 de 1.358 bloques `Product` en las guías llevan `aggregateRating` con reseñas de MercadoLibre, no propias.** Las directrices de Google no permiten mostrar rating agregado de reseñas ajenas como si fueran del sitio — hay riesgo real de acción manual por "Fragmentos de reseñas"/"Fichas de comerciantes". Hoy probablemente esas estrellas están ayudando el CTR en la SERP. Sacarlo es más seguro pero resigna esa ventaja visual; dejarlo mantiene el riesgo. Decisión de negocio, no técnica — avisar antes de tocar `src/components/guides/ProductCard.tsx`.

## 2. El hallazgo más grande: canibalización en las dos páginas de más impresiones del sitio

La ficha de producto `/producto/perfume-erba-pura-arabe-masculino-100ml-generico-mlau3671070084` pasó de 510 a 13.343 impresiones (24/11→21/12) mientras la guía principal `/guias/mejores-perfumes-arabes-hombre` (30.765 impresiones) retrocedió en sus queries de cabecera (pos. 4,2→6,2 en "perfume arabe hombre"). La ficha hoy tiene CTR de 0,1% en posiciones 2-5, consistente con que Google la muestra en un carrusel de producto o imágenes, no como link azul — está "ganando" la query sin convertir ese triunfo en clics.

**Acción:** sacar del title/H1/meta de la ficha el genérico "perfume árabe masculino/hombre" (dejarla como "Erba Pura — dupe de X — 100 ml, el nombre real del perfume que imita) y sumar arriba de la ficha un bloque con ancla exacta "perfumes árabes de hombre" hacia la guía. No toca la guía, solo la ficha.

## 3. Patrón transversal: falta el bloque "Mejores marcas de X"

Confirmado por 2 agentes independientes (brecha de contenido + AI Overviews) en al menos 5 guías: **heladera-no-frost, lavarropas-automatico, cafetera-express, licuadora, smartwatch**. El SERP y el AI Overview de "mejores marcas de X" resuelven con un H3 por marca + tabla (Marca / Origen / Garantía / Service / Rango de precio); nuestras guías son por modelo, no por marca, y mencionan 0-3 veces la palabra marca. Son queries donde **ya estamos indexados en pos. 3-7**, así que el techo es bajo y el esfuerzo es acotado (un bloque reutilizable, no reescribir la guía).

**Acción:** armar un bloque estándar de "Marcas" (con datos verificables, no inventados) y sumarlo a las 5 guías, empezando por heladera y lavarropas (ya en pos. 3-6).

## 4. Silo de cafeteras: declive sostenido + sin estructura

5 guías (`cafetera-express`, `cafetera-automatica`, `cafetera-de-capsulas`, `cafetera-smartlife`, `cafetera-nespresso`) cayendo a la vez en queries de cabecera, y ninguna tiene `silo` asignado. La query "mejores cafeteras" se reparte sin ganador claro entre 4 URLs. El pilar `cafetera-express` no enlaza a sus 7 satélites de marca.

**Acción:** asignarles silo, declarar a `que-cafetera-comprar` como dueña de "mejores cafeteras/cuál es la mejor", enlazarla con ancla exacta desde las 5+fichas, y que el pilar baje a sus 7 satélites.

## 5. GEO/AI Overviews: no reescribir en masa

De 24 queries revisadas en vivo, las 24 tienen AI Overview y **ya nos citan en 20**. Solo 5 casos justifican tocar el bloque de apertura:
- `yara-lattafa-guia-completa` (no citados en "perfume yara", directAnswer responde la pregunta equivocada)
- `camara-de-seguridad-exterior` (no citados, falta tabla por tipo: fija/domo/batería/PoE)
- `monopatin-electrico` (no citados, falta rango por gama de potencia)
- `planchita-de-pelo` (dudoso, re-chequear: el AIO ordena por tipo de pelo, nosotros por precio)
- `lattafa-asad-comparativa` (sin `directAnswer`, único caso)

El resto (incluida `unas-soft-gel`, `heladera-no-frost`, `gadnic`, `mejores-perfumes-arabes-hombre`) ya están citados: ahí la acción es sumar 1-2 FAQ de preguntas de seguimiento reales (sacadas del "Más preguntas" de cada SERP), nunca tocar título/H1.

## 6. Enlazado interno: mapa de silos y huérfanas de alto tráfico

Más allá del fix de código (sección 0.1), hay huecos de contenido real que el fix automático no cubre porque faltan las hermanas naturales:

- **0 links editoriales y 0 automáticos, con tráfico real:** `maquina-de-coser` (3.958 impr.), `bomba-de-agua` (3.774), `purificador-de-agua` (4.551), `maquina-de-helados` (2.219), `estabilizador-de-tension` (2.381), `cortadora-de-fiambre` (1.946), `hidrolavadora-inalambrica` (2.808), `bicicleta-bmx` (2.080), `casco-de-moto` (1.961).
- **Pilares que no bajan a sus satélites:** freidoras (7 sin enlazar, incluida `recetas-freidora-de-aire`), cafeteras (7), perfumes (5: `perfumes-arabes-por-color`, `lattafa-asad-comparativa`, `perfumes-arabes-originales`, `donde-comprar-perfumes-arabes-buenos-aires`, `khamrah-lattafa`), robot-aspiradora (3), gaming (11 de 14 satélites no enlazan al pilar `setup-gamer`).
- **Sin pilar declarado:** `tensiometro-digital`, `smartwatch`, `alarma-para-casa`, `procesadora-de-alimentos`, `botella-termica`, `guitarras`. `cuidado-personal` tiene 3 pilares a la vez (confuso) y `fechas-especiales` 2.
- **Cola de 83 guías en backup** (`docs/backups/guides.ts.stash1-67f9a017-82-guias-extra.bak`), ya conocida: por impresiones del pilar que completarían, el orden sugerido es ventilador-techo-control-remoto/silencioso (15.791) → frigorias-aire-acondicionado-portatil (9.721) → bicicleta-slp-rodado-29 (9.038) → smartwatch-con-gps/sumergible (8.998) → bordeadora-tramontina/gamma (7.333) → el resto.

**Acción:** 20-30 ediciones puntuales de `internalLinks`/prosa (sin tocar título/H1), en tandas de 3-4 por sesión.

## 7. Otros hallazgos técnicos (sin aplicar, menor urgencia)

- 2 guías con problema real de indexación: `articulo-personal-avion-argentina` (descubierta, nunca rastreada — le faltan links contextuales) y `masajeador-donde-comprar-argentina` (rastreada hace 5 meses, sin indexar — evaluar reescribir con intención propia o 308 al pilar).
- `lastmod` del sitemap de fichas inflado: 744 de 1.081 comparten fecha (21/12) porque toma `priceLastChecked` (se actualiza aunque el precio no cambie). Tocar `mostRecentPriceCheck` afecta también lo que ve el usuario en la ficha (misma función que usa `ProductDetail.tsx`) — **lo dejo para avisar aparte**, no es un ajuste de una línea aislado.
- 17 `seoTitle` y 24 `metaDescription` pasados de largo (misma tanda de guías de noviembre).
- 28 fichas `deprioritized` siguen enlazadas desde guías/categorías — reemplazar por la ficha activa cuando corresponda.
- `recetas-freidora-de-aire` sin schema `Recipe` (el carrusel de recetas de Google no la puede tomar sin eso).
- Patrón de autoría: nuestras guías firman como "Organization"; los competidores que mejor rankean firman con persona + bio, y muestran "Actualizado" en vez de la fecha de publicación original en la SERP. Cambio de plantilla, afecta las 325 guías — avisar antes.
- Oportunidad de video: los 6 SERPs informacionales revisados traen bloque de Videos; nosotros no tenemos ningún embed. El flujo CapCut/Remotion ya existe para esto.

## Próxima acción concreta

1. **Hoy:** aprobar el diff de la sección 0 (ya verificado, solo falta el OK para commitear) y decidir sobre el `aggregateRating` (sección 1).
2. **Esta semana:** arreglar la canibalización de perfumes (sección 2, solo la ficha) — es la de mayor impacto esperado y el cambio más chico.
3. **Después:** bloque de marcas (sección 3) en heladera y lavarropas primero (ya en pos. 3-6), después seguir con la cola de `conservadora` → `reposera` → `sombrilla-de-playa` ya acordada, intercalando 2-3 de las huérfanas de alto tráfico (sección 6) por sesión.
