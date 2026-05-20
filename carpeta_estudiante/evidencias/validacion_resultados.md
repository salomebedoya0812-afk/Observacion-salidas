# Validación de resultados y salidas

## Objetivo del sistema

Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.

---

## Observación inicial

Describe qué pasó cuando ejecutaste la primera prueba manual.

---

## Tabla de pruebas

| Nº| Datos ingresados                     | Resultado E | Resultado o.|¿Cumple?| Interpretación                                       |
|---|---                                   |---          |---          |---       |---                                                 |
| 1 | Lunes, leche 10, maíz 20, Ana        | Éxito       | éxito       | No       |Pendiente: interpreta si el mensaje es error, advertencia o éxito |
| 2 | Día vacío, leche 10, maíz 20, Ana    | Error       |éxito        | NO       |Pendiente: interpreta si el mensaje es error, advertencia o éxito |
| 3 | Martes, leche abc, maíz 20, Luis     | Error       |Éxito        | No       | Pendiente: interpreta si el mensaje es error, advertencia o éxito |
| 4 | Miércoles, leche -5, maíz 15, Marta  | Error       | éxito       | No       | Pendiente: interpreta si el mensaje es error, advertencia o éxito |
| 5 | Jueves, leche 0, maíz 12, Pedro      | Advertencia | éxito       | No       | Pendiente: interpreta si el mensaje es error, advertencia o éxito |
| 6 | Viernes, leche 3, maíz 8, Sofía      | Advertencia | Éxito       | No       | Pendiente: interpreta si el mensaje es error, advertencia o éxito |
| 7 | Sábado, leche 99999, maíz 2000, Elena| Advertencia | Éxito       | No       | Pendiente: interpreta si el mensaje es error, advertencia o éxito |

---

## Mensajes interpretados

Escribe dos mensajes que mostró el sistema y explica qué significan.

1. Mensaje:
   - Interpretación: Pendiente: interpreta si el mensaje es error, advertencia o éxito.

2. Mensaje: Para todos los casos muestra la misma interpretación

---

## Mejora aplicada en el código

Explica qué función o parte del código mejoraste.

Modifique el código de manera que la tabla de casos de prueba no mostrara las mismas interpretaciones para todos los casos, si no una interpretación diferente de acuerdo a cada caso.

---

## Conclusión

Explica si el sistema cumple o no cumple el objetivo funcional después de tus cambios.

Si los cumple y ahora mucho mejor.
