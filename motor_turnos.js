const BUSINESS_NAME = "Cancha5";           
const VAT_RATE = 0.21;                     
const DISCOUNT_RATE = 0.20;                
const PROMO_CODE = "PROMO20";              

let playerName = "Mariano López";                 
let selectedService = "Turno nocturno con iluminación"; 
let baseServicePrice = 24000;                     
let availableSlotsToday = 3;                      
let isVipPlayer = true;                           
let enteredCouponCode = "PROMO20";                
let isScheduleOpen = true;                        

function processBooking() {
    console.log(`====================================================`);
    console.log(`BIENVENIDO A ${BUSINESS_NAME.toUpperCase()}`);
    console.log(`Procesando solicitud de reserva para: ${playerName}`);
    console.log(`====================================================\n`);

    let bookingAuthorized = false;

    if (availableSlotsToday > 0 && isScheduleOpen === true) {
        bookingAuthorized = true;
        availableSlotsToday--; 
        console.log(`[ÉXITO] Reserva autorizada. Cupos restantes para el día: ${availableSlotsToday}`);
    } else {
        console.log(`[RECHAZADO] No es posible reservar. Cupos agotados o agenda bloqueada.`);
    }

    if (bookingAuthorized === true) {
        let discountPercentage = 0;

        if (isVipPlayer === true || enteredCouponCode === PROMO_CODE) {
            discountPercentage = DISCOUNT_RATE;
            console.log(`[BENEFICIO] Se aplicó un 20% de descuento por jugador VIP o cupón válido.`);
        } else {
            console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
        }

        const discountAmount = baseServicePrice * discountPercentage;
        const priceWithDiscount = baseServicePrice - discountAmount;
        const vatAmount = priceWithDiscount * VAT_RATE;
        const finalTotalPrice = priceWithDiscount + vatAmount;

        console.log(`\n----------------------------------------------------`);
        console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
        console.log(`- Jugador: ${playerName}`);
        console.log(`- Servicio: ${selectedService}`);
        console.log(`- Precio Base: $${baseServicePrice}`);
        console.log(`- Descuento Aplicado: -$${discountAmount}`);
        console.log(`- IVA (21%): +$${vatAmount.toFixed(2)}`);
        console.log(`- TOTAL FINAL A PAGAR: $${finalTotalPrice.toFixed(2)}`);
        console.log(`----------------------------------------------------`);
    } else {
        console.log(`\nProceso finalizado sin emisión de cobro.`);
    }
}

console.log(`\n########## ESCENARIO A: Jugador estándar con cupo ##########`);
playerName = "Lucía Gómez";
selectedService = "Turno de cancha de fútbol 5 (horario diurno)";
baseServicePrice = 20000;
isVipPlayer = false;
enteredCouponCode = "";
availableSlotsToday = 2;
isScheduleOpen = true;
processBooking();

console.log(`\n########## ESCENARIO B: Jugador VIP con descuento ##########`);
playerName = "Mariano López";
selectedService = "Turno nocturno con iluminación";
baseServicePrice = 24000;
isVipPlayer = true;
enteredCouponCode = "PROMO20";
availableSlotsToday = 5;
isScheduleOpen = true;
processBooking();

console.log(`\n########## ESCENARIO C: Sin disponibilidad ##########`);
playerName = "Carlos Rossi";
selectedService = "Turno en cancha techada";
baseServicePrice = 26000;
isVipPlayer = false;
enteredCouponCode = "";
availableSlotsToday = 0;
isScheduleOpen = true;
processBooking();