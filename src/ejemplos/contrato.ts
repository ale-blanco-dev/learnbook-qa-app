import { PactV3, MatchersV3 } from '@pact-foundation/pact';

const { string, integer } = MatchersV3;

export const contrato = new PactV3({ consumer: 'web-pedidos', provider: 'api-clientes' });

contrato
  .given('existe el cliente 42')
  .uponReceiving('una consulta del cliente 42')
  .withRequest({ method: 'GET', path: '/clientes/42' })
  .willRespondWith({
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    // Solo los campos que este consumidor usa, por tipo y no por valor
    body: { id: integer(42), nombre: string('Ana Rojas') },
  });

export const verificar = (consultar: (url: string) => Promise<{ nombre: string }>) =>
  contrato.executeTest(async (servidor) => {
    const cliente = await consultar(`${servidor.url}/clientes/42`);
    if (cliente.nombre !== 'Ana Rojas') throw new Error('El consumidor no leyó el nombre');
  });
