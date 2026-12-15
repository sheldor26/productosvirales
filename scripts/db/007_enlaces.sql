-- Tabla de links de la pagina /enlaces (la de la bio de Instagram/Threads/X).
-- La pagina lee esta tabla sola: sumar o apagar un link NO requiere deploy.
--
-- Correr UNA vez en el SQL Editor de Neon (dashboard de Vercel -> Storage ->
-- tu base -> Open in Neon -> SQL Editor). Despues correr 008_enlaces_carga_inicial.sql.
--
-- COMO AGREGAR UN LINK NUEVO (SQL Editor de Neon):
--
--   INSERT INTO enlaces (titulo, url, imagen, precio_anterior, precio_actual, descuento_pct)
--   VALUES ('Nombre del producto', 'https://meli.la/xxxxxxx',
--           'https://http2.mlstatic.com/....webp', 150000, 120000, 20);
--
--   - Solo 'titulo' y 'url' son obligatorios. 'imagen', 'descripcion' y los tres
--     precios son opcionales (sin precios la tarjeta sale sin el bloque de precio).
--   - Los precios van en pesos, sin puntos (120000 se muestra como 120.000).
--   - La fila nueva aparece arriba de todo y en ~60 segundos se ve en /enlaces.
--   - Para esconder un link:   UPDATE enlaces SET activo = false WHERE id = 123;
--   - Para volver a mostrarlo: UPDATE enlaces SET activo = true  WHERE id = 123;
--   - Para fijar uno arriba de todo, ponerle un 'orden' mas grande que el resto.
--   - Los links de afiliado de ML salen siempre con rel="sponsored".

CREATE TABLE IF NOT EXISTS enlaces (
  id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo          TEXT NOT NULL,
  descripcion     TEXT,                       -- opcional: linea chica debajo del titulo
  url             TEXT NOT NULL,              -- link de afiliado (meli.la/...)
  imagen          TEXT,                       -- opcional: foto del producto (mlstatic)
  -- Mayor = mas arriba. Si no lo pones, usa la hora actual en segundos, asi la
  -- fila nueva queda siempre primera sin tener que acordarte de ningun numero.
  orden           BIGINT NOT NULL DEFAULT (EXTRACT(EPOCH FROM now()))::BIGINT,
  activo          BOOLEAN NOT NULL DEFAULT true,
  creado_en       TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- Opcionales, para que la tarjeta se vea igual que hoy (con precio tachado,
  -- precio actual y % OFF). Salen del diseno actual de /enlaces.
  precio_anterior INTEGER,
  precio_actual   INTEGER,
  descuento_pct   INTEGER
);

-- El indice que usa la pagina: solo activos, de mayor a menor orden.
CREATE INDEX IF NOT EXISTS enlaces_activo_orden_idx
  ON enlaces (activo, orden DESC);
