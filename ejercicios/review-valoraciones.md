# Ejercicio 2 — Caza los fallos del código generado

## Fallo 1 - SUPLANTACIÓN DE IDENTIDAD

### Localización

El fallo se encuentra en la siguiente línea de código:

const { usuarioId, cafeId, puntuacion, comentario } = body;
El identificador del usuario se obtiene directamente de los datos enviados por el cliente, sin comprobar su identidad mediante una sesión autenticada.

### Consecuencias en producción

Un usuario podría modificar el valor de usuarioId y publicar o sustituir valoraciones en nombre de otros socios del club.
Esto comprometería la seguridad y la fiabilidad de las valoraciones almacenadas.

### Propuesta de corrección

Comprobar en el servidor que existe una sesión válida mediante Better Auth y obtener el identificador del usuario directamente de dicha sesión.
Si el usuario no está autenticado, se debe rechazar la petición devolviendo un código HTTP 401.

## Fallo 2 - INYECCIÓN SQL

### Localización

El fallo se encuentra en las consultas de eliminación de valoraciones de los métodos POST y DELETE, donde se utiliza sql.raw() introduciendo directamente valores recibidos del cliente dentro de las instrucciones SQL.

### Consecuencias en producción

Un usuario malintencionado podría introducir datos manipulados para alterar el comportamiento de las consultas SQL.
Esto podría provocar la eliminación de valoraciones de otros socios o incluso de todos los registros de la tabla de valoraciones.

### Propuesta de corrección

Sustituir las consultas SQL construidas mediante interpolación directa de variables por consultas parametrizadas utilizando Drizzle ORM.

De esta manera, los datos proporcionados por el usuario se interpretarán como valores y no como instrucciones SQL.

## Fallo 3 - HARDCODING DE SECRETOS

### Localización

El fallo se encuentra en la declaración de la constante ADMIN_TOKEN, donde el valor del token de administración está escrito directamente en el código fuente.

### Consecuencias en producción

Si el código se sube a GitHub, cualquier persona con acceso al repositorio podría conocer el token y utilizarlo para eliminar valoraciones sin autorización.

Además, aunque posteriormente se elimine el token del código, podría seguir apareciendo en el historial de Git.

### Propuesta de corrección

Guardar el token en una variable de entorno, utilizando el archivo .env.local durante el desarrollo local y los secretos de Cloudflare en producción.

El archivo .env.local debe estar excluido del repositorio mediante .gitignore.

Si el token ya ha sido expuesto, deberá sustituirse por uno nuevo.

## Fallo 4 - AUSENCIA DE VALIDACIÓN DE DATOS

### Localización

El fallo se encuentra en el método POST, donde se reciben los datos enviados por el cliente y se utilizan directamente sin realizar una validación previa.

### Consecuencias en producción

Un usuario podría enviar puntuaciones fuera del rango permitido, como 47 o -3, o introducir valores de un tipo incorrecto.

Esto podría provocar el almacenamiento de información inválida, errores en la base de datos y resultados incorrectos en las estadísticas de valoraciones del club.

Además, podría perderse la valoración anterior si se elimina antes de comprobar que los nuevos datos son válidos.

### Propuesta de corrección

Validar en el servidor el tipo, rango, longitud y formato de los datos recibidos.

La puntuación debe ser un número entero comprendido entre 1 y 5.

Si los datos no son válidos, se debe rechazar la petición devolviendo un código HTTP 400.

Estas comprobaciones deben realizarse antes de eliminar la valoración anterior o insertar la nueva.

## Otras posibles mejoras

Falta de atomicidad en las operaciones:

El método POST elimina primero la valoración anterior y después inserta la nueva mediante dos operaciones independientes.

Si la eliminación se realiza correctamente, pero se produce un error durante la inserción, el usuario podría perder su valoración anterior sin llegar a guardar la nueva.

Como propuesta de mejora, se podrían agrupar ambas operaciones dentro de una transacción, siempre que el sistema de base de datos lo permita.

De esta manera, si alguna de las operaciones falla, se desharían los cambios realizados mediante un rollback, evitando la pérdida de información.

## Nota sobre la realización del ejercicio

Para la realización de este ejercicio he utilizado ChatGPT como herramienta de aprendizaje, mediante preguntas, explicaciones y una revisión guiada de los fallos de seguridad.

También he contado con su ayuda para redactar las conclusiones. Por tanto, la revisión no se ha realizado de forma completamente autónoma, como solicitaba el enunciado.