# 🏦 Banca — ParaBank

Sitio: https://parabank.parasoft.com/parabank/

## Alcance

| Flujo | Casos | Estado |
|---|---|---|
| Registro de cliente | Registro exitoso, contraseñas distintas, campos vacíos | 1/3 |
| Login / Logout | Credenciales válidas, inválidas, logout | 0/3 |
| Apertura de cuenta | Cuenta CHECKING y SAVINGS | 0/2 |
| Transferencias | Transferir entre cuentas y validar saldos | 0/2 |
| Pago de servicios | Bill Pay con datos válidos e inválidos | 0/2 |
| API | Consultar cuentas y transacciones del cliente | 0/2 |

## Decisiones

- Cada test registra **su propio usuario**: el usuario demo de ParaBank se resetea y no es confiable.
- Selectores `[id="customer.firstName"]`: los ids tienen punto, que en CSS se leería como clase.
