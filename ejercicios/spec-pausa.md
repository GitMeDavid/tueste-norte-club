# Spec: Pausa y reanudación de suscripciones

## Contexto

Actualmente, Tueste Norte Club permite a los socios contratar una suscripción mensual de café y consultar sus datos desde su área privada.
Algunos socios necesitan interrumpir temporalmente sus envíos por vacaciones o porque todavía disponen de suficiente café.
Estas solicitudes se gestionan manualmente, lo que dificulta su administración.
El cliente desea que los socios puedan pausar y reanudar su suscripción de forma autónoma, sin tener que darse de baja.

## Objetivo

Permitir que los socios autenticados puedan pausar y reanudar su suscripción mensual de café desde su área privada, sin necesidad de darse de baja ni solicitar la intervención del personal de Tueste Norte.

## Requisitos

1. Solo los socios autenticados podrán pausar o reanudar su propia suscripción.

2. La suscripción podrá encontrarse en dos estados: activa o pausada.

3. Los socios con una suscripción activa dispondrán de un botón «Pausar suscripción» en su área privada.

4. Antes de realizar la pausa o la reanudación de la suscripción, el sistema solicitará la confirmación del socio.

5. La pausa tendrá efecto inmediato desde su confirmación y la suscripción quedará identificada como no disponible para futuros envíos mientras permanezca pausada.

6. Los pedidos generados antes de la pausa no serán cancelados ni modificados.

7. La suscripción podrá permanecer pausada indefinidamente, hasta que el socio decida reanudarla.

8. Durante la pausa, el socio conservará su cuenta, su plan contratado y su historial de pedidos.

9. El socio podrá consultar el estado de su suscripción desde su área privada.

10. Los socios con una suscripción pausada dispondrán de un botón «Reanudar suscripción».

11. La reanudación tendrá efecto inmediato tras su confirmación y la suscripción volverá a estar activa y disponible para futuros envíos, sin generar pedidos automáticamente.

12. El estado de la suscripción deberá guardarse en la base de datos y mantenerse al cerrar y volver a iniciar sesión.

13. El sistema comprobará en el servidor la identidad del socio, la propiedad de la suscripción y la validez de la operación solicitada.

14. No se permitirá pausar una suscripción ya pausada ni reanudar una suscripción que ya esté activa.

15. El sistema mostrará un mensaje informando del éxito o del error de cada operación.

## Criterios de aceptación

1. Si un socio autenticado tiene una suscripción activa, entonces podrá visualizar el botón «Pausar suscripción».

2. Si el socio confirma la pausa, entonces su suscripción cambiará al estado «Pausada» y se mostrará un mensaje de éxito.

3. Si el socio cancela la confirmación de la pausa, entonces su suscripción permanecerá activa.

4. Si una suscripción está pausada, entonces su estado será «Pausada» y quedará identificada como no disponible para futuros envíos hasta que el socio decida reanudarla.

5. Si existen pedidos anteriores a la pausa, entonces estos permanecerán sin modificaciones.

6. Si un socio tiene una suscripción pausada, entonces podrá consultar su plan contratado, su historial de pedidos y el botón «Reanudar suscripción».

7. Si el socio confirma la reanudación, entonces su suscripción cambiará al estado «Activa» y se mostrará un mensaje de éxito.

8. Si el socio cancela la confirmación de la reanudación, entonces su suscripción permanecerá pausada.

9. Si el socio reanuda su suscripción, entonces esta volverá a estar disponible para futuros envíos sin generar nuevos pedidos automáticamente.

10. Si el socio cierra sesión y vuelve a iniciarla, entonces el estado de su suscripción se mantendrá.

11. Si un usuario no autenticado intenta pausar o reanudar una suscripción, entonces el servidor rechazará la operación.

12. Si un socio intenta modificar la suscripción de otro socio, entonces el servidor rechazará la operación.

13. Si un socio intenta pausar una suscripción ya pausada, entonces el sistema rechazará la operación sin modificar los datos.

14. Si un socio intenta reanudar una suscripción ya activa, entonces el sistema rechazará la operación sin modificar los datos.

15. Si se reciben datos inválidos, entonces el servidor rechazará la operación.

16. Si se produce un error al guardar el nuevo estado en la base de datos, entonces el sistema mostrará un mensaje de error y conservará el estado anterior.

## Fuera de alcance

- El cambio de plan de suscripción.
- La cancelación definitiva de la suscripción.
- La eliminación de la cuenta del socio.
- La programación de fechas automáticas de pausa y reanudación.
- La cancelación o modificación de pedidos generados anteriormente.
- La gestión de devoluciones y reembolsos.
- El envío de notificaciones por correo electrónico.
- La modificación de los precios y las condiciones de los planes existentes.
- La creación de un nuevo sistema de generación automática de pedidos.
- El rediseño general de la aplicación.

## Revisión simulada con inteligencia artificial

Revisión de la especificación propia realizada con ayuda de ChatGPT.
La funcionalidad podría implementarse en gran medida sin preguntas adicionales.
Queda por concretar el comportamiento ante usuarios sin suscripción contratada.
Como alternativa, podría contemplarse una fecha de reanudación automática.
Falta el caso negativo de un usuario autenticado sin suscripción que intenta pausarla o reanudarla.