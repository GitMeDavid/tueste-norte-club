ALTER TABLE `clientes` ADD COLUMN `estado_suscripcion` text DEFAULT 'activa' NOT NULL
  CONSTRAINT `clientes_estado_suscripcion_check`
  CHECK (`estado_suscripcion` IN ('activa', 'pausada'));
