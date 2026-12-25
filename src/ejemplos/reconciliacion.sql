CREATE TABLE origen  (id INTEGER, cliente TEXT, valor INTEGER, fecha TEXT);
CREATE TABLE destino (id INTEGER, cliente TEXT, valor INTEGER, fecha TEXT);

INSERT INTO origen VALUES
  (1, 'Ana',  50000, '2026-03-01'),
  (2, 'Luis', 80000, '2026-03-01'),
  (3, 'Sara', 20000, '2026-03-02'),
  (4, 'Iván', NULL,  '2026-03-02');

INSERT INTO destino VALUES
  (1, 'Ana',  50000, '2026-03-01'),
  (2, 'Luis', 8000,  '2026-03-01'), -- perdió un cero
  (2, 'Luis', 8000,  '2026-03-01'), -- y se cargó dos veces
  (4, 'Iván', 0,     '2026-03-02'); -- NULL se volvió cero

-- Conteo: 4 y 4. Todo parece bien.
SELECT (SELECT COUNT(*) FROM origen) AS en_origen, (SELECT COUNT(*) FROM destino) AS en_destino;

-- Reconciliación por llave
WITH d AS (
  SELECT id, COUNT(*) AS veces, MIN(cliente) AS cliente, MIN(valor) AS valor, MIN(fecha) AS fecha
  FROM destino GROUP BY id
)
SELECT o.id, 'falta en destino' AS problema, o.valor AS origen, NULL AS destino
FROM origen o LEFT JOIN d ON d.id = o.id WHERE d.id IS NULL
UNION ALL
SELECT d.id, 'sobra en destino', NULL, d.valor
FROM d LEFT JOIN origen o ON o.id = d.id WHERE o.id IS NULL
UNION ALL
SELECT id, 'duplicado', NULL, NULL FROM d WHERE veces > 1
UNION ALL
SELECT o.id, 'valor distinto', o.valor, d.valor
FROM origen o JOIN d ON d.id = o.id
WHERE o.valor IS NOT d.valor OR o.cliente IS NOT d.cliente OR o.fecha IS NOT d.fecha
ORDER BY 1, 2;
