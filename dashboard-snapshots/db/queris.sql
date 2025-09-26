-- Total gestiones
SELECT COUNT(*) AS total_gestiones FROM calls;

-- Total contactos (outcome_id = 1 o 2)
SELECT COUNT(*) AS total_contactos FROM calls WHERE outcome_id IN (1,2);

-- Total ventas (outcome_id = 1)
SELECT COUNT(*) AS total_ventas FROM calls WHERE outcome_id = 1;

-- Métricas calculadas directamente
SELECT
    COUNT(*) AS total_gestiones,
    SUM(CASE WHEN outcome_id IN (1,2) THEN 1 ELSE 0 END) AS total_contactos,
    SUM(CASE WHEN outcome_id = 1 THEN 1 ELSE 0 END) AS total_ventas,
    SUM(CASE WHEN outcome_id IN (1,2) THEN 1 ELSE 0 END)/COUNT(*) AS contactabilidad,
    SUM(CASE WHEN outcome_id = 1 THEN 1 ELSE 0 END)/COUNT(*) AS penetracion_bruta,
    SUM(CASE WHEN outcome_id = 1 THEN 1 ELSE 0 END)/NULLIF(SUM(CASE WHEN outcome_id IN (1,2) THEN 1 ELSE 0 END),0) AS penetracion_neta
FROM calls;
