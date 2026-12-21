import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '60s',
  thresholds: {
    http_req_duration: ['p(95)<200'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('http://127.0.0.1:3035/productos');
  check(res, {
    'status es 200': (r) => r.status === 200,
    'respuesta es arreglo no vacío': (r) => {
      const body = r.json();
      return Array.isArray(body) && body.length > 0;
    },
  });
  sleep(0.5);
}
