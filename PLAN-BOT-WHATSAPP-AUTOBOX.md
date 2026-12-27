# Plan: Bot de WhatsApp para AutoBox

Este documento es para dárselo a Claude Code en una sesión nueva. Contiene todo lo que hay que saber para construir el bot.

## 1. Qué queremos

Un bot que corra las 24 horas en una PC con **Linux** (8 GB de RAM, disco de 250–500 GB) y responda a los clientes de WhatsApp de AutoBox con la IA de Claude. Debe:

- Responder con los precios y la información de abajo. **Nunca inventar precios, modelos ni servicios.**
- Pedir los datos del cliente cuando quiera comprar: nombre, ciudad, número de salidas y controlador (Estándar o Pro).
- **Avisarle a Danny** (por ejemplo, con un mensaje a su WhatsApp personal) cuando un cliente esté listo para comprar o pida algo que el bot no sabe. **El cierre y el cobro los hace Danny, no el bot.**
- Guardar un registro de los clientes y las conversaciones (por ejemplo, en SQLite).

## 2. Decisiones tomadas

- Conexión a WhatsApp por la **vía oficial: WhatsApp Cloud API de Meta**. No usar librerías no oficiales (whatsapp-web.js, Baileys, etc.), porque pueden bloquear el número del negocio.
- Meta permite usar la app de WhatsApp Business y la API en el mismo número (coexistencia). Verificar que siga disponible para Ecuador.
- IA: API de Claude (Anthropic). Modelo a elegir por Danny: Sonnet 5.5 (recomendado para empezar) o Haiku 5.5 (más barato).
- Costos estimados: entre $1 y $10 al mes. Responder a quien escribe primero, dentro de 24 h, es gratis en Meta. Las plantillas o promociones que envía el negocio se pagan (unos $0,07 cada una en Ecuador; confirmar en la tabla de Meta).

## 3. Lo que Danny tiene que hacer (sus cuentas)

1. Crear una cuenta en **Meta for Developers**, crear una app de tipo Business, agregar el producto WhatsApp y conectar el número de AutoBox. Obtener: token permanente (usuario del sistema), Phone Number ID y WABA ID.
2. Crear una cuenta en **Claude Console** (platform.claude.com) y cargar unos $5 de saldo.
3. Los tokens y claves **no se pegan en el chat**: van en un archivo `.env` en la PC.

## 4. Arquitectura propuesta

- Python (FastAPI) o Node.js, corriendo como servicio `systemd` en la PC Linux, con reinicio automático.
- Meta envía los mensajes a un **webhook HTTPS público**. Como la PC está en casa, se puede usar **Cloudflare Tunnel** (gratis) para exponerlo sin abrir puertos.
- Flujo: llega el mensaje → se guarda en la base → se llama a Claude con las instrucciones y el historial del cliente → se responde por la Cloud API → si detecta intención de compra o una duda fuera de lo conocido, se avisa a Danny.
- Opción "pausa": si Danny responde a mano en un chat, el bot deja de contestar en ese chat por unas horas.

## 5. Información del negocio

**La fuente de verdad de precios y modelos es `AUTOBOX-CATALOGO-OFICIAL.md`. Si algo de aquí no coincide, manda ese archivo.**

**AutoBox** fabrica máquinas dispensadoras automáticas a medida en **Quito, Ecuador**. Web: https://primcorp.github.io/AutoBox/

### Controladores
- **Estándar:** Arduino Mega con finales de carrera. **Acumula monedas** (acepta varias monedas hasta completar el valor). Garantía de 6 meses.
- **Pro:** PLC industrial. Trabaja con **moneda única** (no suma monedas). Garantía de 1 año (9 meses en los dispensadores de cigarrillos).

### Precios (USD)
| Máquina | Estándar | Pro |
|---|---|---|
| Líquidos 1 salida | $350 | $500 |
| Líquidos 2 salidas | $450 | $600 |
| Líquidos 3 salidas | No existe | $670 (solo PLC) |
| Cigarrillos 3 salidas (40 × 35 × 50 cm) | $600 | $670 |
| Cigarrillos 4 salidas | $675 | $745 |
| Productos de limpieza 6 salidas (100 × 50 × 160 cm) | — | $1.100 (PLC, 1 año) |
| Agua en botellones 20 L (60 × 50 × 80 cm, acero inoxidable) | — | $1.300 (PLC, 1 año) |

Automotriz (autolavado), 3 salidas, solo PLC:
| Máquina | Moneda única | Acumulador de monedas |
|---|---|---|
| Automotriz completa (incluye compresor de 2 HP, mangueras y pistolas) | $950 | $1.100 |
| Automotriz sin compresor | $700 | $850 |

### Reglas
- **No existe** máquina de 5 salidas. No ofrecer modelos que no estén en la tabla. Los pedidos especiales los cotiza un asesor.
- **Nunca** decir que hacen "automatización de cobro para hidrolavadoras": no es un servicio de AutoBox.
- La máquina de agua **no purifica**: solo lava, llena y para. No prometer registros ARCSA ni certificaciones.
- **Descuentos:** no dar porcentajes ni montos. Si compra 2 o más máquinas o ya es cliente, decir que hay descuento desde la segunda máquina y que un asesor confirmará el valor.
- **Pedido:** anticipo de $100. No pedirlo en el primer contacto. La entrega es en unos **15 días desde el anticipo**. Antes de enviar se manda un **video de la máquina funcionando** para que el cliente la revise.
- **Envíos** a todo Ecuador por centro de entrega. El costo lo coordina el asesor.
- **Visitas al taller:** fines de semana, con cita.
- Tono: español, amable y breve, como de WhatsApp.
- Pasar a Danny cuando: quiera comprar, pida descuento, pida algo personalizado, tenga un reclamo o el bot no sepa la respuesta.

## 6. Pendientes por confirmar con Danny
- Si el acero de la máquina de agua es 304.
- A qué número personal se le avisa cuando hay un cliente listo.
- Horario: ¿el bot responde siempre o solo fuera del horario de atención?
- Modelo de Claude: Sonnet 5.5 o Haiku 5.5.

## 7. Repositorio
- Web de AutoBox: repo `PrimCorp/AutoBox` (los precios están en `src/data/prices.js`).
- Sugerencia: crear un repo nuevo y privado para el bot (por ejemplo, `PrimCorp/autobox-bot`).
