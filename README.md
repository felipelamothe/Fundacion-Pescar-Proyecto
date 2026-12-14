# Cancha5 - Motor de turnos

Proyecto Integrador de Fundación Pescar. Script en JavaScript que simula la reserva de turnos de Cancha5: valida la disponibilidad, aplica descuentos, calcula el IVA y muestra el resumen de facturación por consola.

## Ficha del emprendimiento

- **Plataforma:** Cancha5
- **Rubro:** Deportes y recreación
- **Propuesta de valor:** plataforma integral de gestión y reserva de canchas de fútbol 5. Los jugadores ven los horarios libres y reservan solos, sin llamar ni escribir por WhatsApp. El complejo organiza turnos, asistencias y pagos en una agenda digital.

## Requisitos

- [Node.js](https://nodejs.org/)

En Fedora:

```bash
sudo dnf install nodejs
```

No tiene dependencias externas, así que no hace falta `npm install`.

## Cómo ejecutarlo

```bash
git clone https://github.com/felipelamothe/Fundacion-Pescar-Proyecto.git
cd Fundacion-Pescar-Proyecto
node Modulo2/motor_turnos.js
```

## Reglas de negocio

1. La reserva se autoriza solo si la agenda está abierta y quedan cupos. Al autorizarse, se descuenta un cupo.
2. Se aplica un 20% de descuento si el jugador es VIP o ingresa el cupón `PROMO20`. Los dos beneficios no se acumulan.
3. El IVA (21%) se calcula sobre el precio ya descontado.
4. Si la reserva se rechaza, no se emite cobro.

## Escenarios de prueba

| Escenario | Jugador | Situación | Resultado |
|---|---|---|---|
| A | Lucía Gómez | Estándar, con cupo | Total: $24200.00 |
| B | Mariano López | VIP y con cupón | Total: $23232.00 |
| C | Carlos Rossi | Sin cupos | Reserva rechazada |

## Estructura

- `Modulo1/`: ficha del emprendimiento, diccionario de datos, diagrama de flujo y pseudocódigo (PDF).
- `Modulo2/motor_turnos.js`: constantes del negocio, la función `processBooking()` y los tres escenarios.
- `.gitignore`: archivos y carpetas que no se suben al repositorio.
- `README.md`: este archivo.

## Limitaciones actuales

- Los datos de cada reserva están escritos en el código; no se piden al usuario.
- No se guardan las reservas: los cupos se reinician en cada ejecución.