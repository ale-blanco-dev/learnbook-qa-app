import http from 'k6/http';
import { check } from 'k6';
import type { Options } from 'k6/options';

export const options: Options = {
  scenarios: {
    consulta: {
      executor: 'constant-arrival-rate',
      rate: 50, // peticiones por segundo en hora pico
      timeUnit: '1s',
      duration: '10m',
      preAllocatedVUs: 60,
      maxVUs: 200,
    },
  },
  thresholds: {
    'http_req_duration{operacion:consulta}': ['p(95)<400', 'p(99)<1000'],
    http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true, delayAbortEval: '30s' }],
    checks: ['rate>0.99'],
    dropped_iterations: ['count==0'],
  },
};

export default function () {
  const r = http.get(`${__ENV.BASE_URL}/saldos/1`, { tags: { operacion: 'consulta' } });
  check(r, {
    'responde 200': (x) => x.status === 200,
    'trae el saldo': (x) => x.status === 200 && x.json('saldo') !== undefined,
  });
}
