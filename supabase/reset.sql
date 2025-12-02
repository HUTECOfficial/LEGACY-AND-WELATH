-- ============================================
-- RESET COMPLETO - CRM CIN CASTAÑEDA
-- ============================================
-- Este script elimina TODAS las tablas y datos
-- Úsalo para empezar desde cero

-- Eliminar tablas en orden (por dependencias)
DROP TABLE IF EXISTS cobranzas CASCADE;
DROP TABLE IF EXISTS citas CASCADE;
DROP TABLE IF EXISTS prospectos CASCADE;
DROP TABLE IF EXISTS polizas CASCADE;
DROP TABLE IF EXISTS clientes CASCADE;

-- Eliminar función de trigger si existe
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Mensaje de confirmación
SELECT 'Base de datos reseteada completamente. Ahora ejecuta schema.sql para recrear las tablas.' as mensaje;
