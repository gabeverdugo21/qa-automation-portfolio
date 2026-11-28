/**
 * Fábrica de datos de prueba.
 * ParaBank no deja registrar dos veces el mismo username,
 * así que cada test genera uno único con la fecha/hora.
 */
function crearUsuario() {
  const id = Date.now().toString().slice(-8);
  return {
    firstName: 'Karen',
    lastName: 'QA',
    street: 'Blvd. Kino 100',
    city: 'Hermosillo',
    state: 'Sonora',
    zipCode: '83000',
    phone: '6621234567',
    ssn: '123-45-6789',
    username: `karenqa${id}`,
    password: 'Test1234!',
  };
}

module.exports = { crearUsuario };
