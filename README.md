# Proyecto Final de Calidad de Software – SauceDemo y API Local

**Autor:** Juan Pablo Gonzalez Enriquez (Modalidad individual)  
**Asignatura:** Pruebas de Software – ESEIT  
**Fecha:** 20 de diciembre de 2026  
**Repositorio GitHub:** https://github.com/pablocfes/proyecto-final-qa-saucedemo/issues

## Descripción
Evaluación funcional, automatizada y de rendimiento sobre:
- **Plataforma Web:** [SauceDemo](https://www.saucedemo.com) (10 casos manuales en Excel, 5 defectos documentados en GitHub Issues `BUG-001` a `BUG-005`, y 8 pruebas automatizadas con Playwright).
- **API Local de Productos:** `http://127.0.0.1:3035` (`api.cjs` con 5 operaciones CRUD en Postman y 2 escenarios de rendimiento en k6).

## Estructura del entregable
- `01_Plan/`: Plan de pruebas en PDF/DOCX.
- `02_Casos/`: Matriz de 10 casos manuales ejecutados (`Casos.xlsx`).
- `03_Hallazgos/`: Índice y enlaces a los 5 GitHub Issues (`BUG-001` a `BUG-005`).
- `04_Playwright/`: Configuración (`playwright.config.js` con `testIdAttribute: 'data-test'`), 8 tests independientes (`tests/login.spec.js`), `package.json` y reporte HTML (`playwright-report/`). *(Excluye `node_modules`)*.
- `05_Postman/`: API local (`api.cjs`), colección exportada (`Productos_API_Local.postman_collection.json`) y resumen de ejecución.
- `06_k6/`: Scripts `humo.js` y `carga.js`, y salidas `salida_humo.txt` y `salida_carga.txt`.
- `07_Evidencias/`: Capturas de pantalla identificadas por ID (`TC-SD-XX.png`, `postman_runner.png`).
- `08_Informe/`: Informe final de resultados (`Informe_Final.pdf`).

## Resumen de Issues en GitHub (`BUG-001` a `BUG-005`)
- **BUG-001** (`bug`, `ui/content`, Baja): Fragmento de código expuesto (`carry.allTheThings()`) en la descripción de *Sauce Labs Backpack*.
- **BUG-002** (`bug`, `ui`, Alta): Imagen incorrecta (fotografía de un perro) mostrada en los productos del inventario (`problem_user`).
- **BUG-003** (`bug`, `functional`, Alta): El campo *Last Name* no permite escritura y sobrescribe *First Name* en Checkout (`problem_user`, Windows 11 / Brave).
- **BUG-004** (`bug`, `ui/css`, Media): Elementos desalineados y botón *Checkout* fuera de posición en `/cart.html` (`visual_user`, Windows 11 / Brave).
- **BUG-005** (`bug`, `functional`, `data-integrity/content`, Alta): Página de detalle muestra `ITEM NOT FOUND`, precio inválido (`$ -1`) y botón *Add to cart* habilitado (`problem_user`, Windows 11 / Brave).

## Requisitos y comandos para reproducir

### 1. API Local (`api.cjs`)
Requiere Node.js 20 o superior.
```bash
cd 05_Postman
node api.cjs
```
Comprobar en `http://127.0.0.1:3035/productos`.

### 2. Pruebas automatizadas con Playwright (`tests/login.spec.js`)
```bash
cd 04_Playwright
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```
Para ejecutar un caso puntual (p. ej. la validación mejorada de ordenamiento en `TC-SD-04`):
```bash
npx playwright test -g "TC-SD-04"
```

### 3. Pruebas de API con Postman
Importar `05_Postman/Productos_API_Local.postman_collection.json` en Postman Desktop y ejecutar mediante **Collection Runner** en orden (`01` a `05`) con `node api.cjs` activo.

### 4. Pruebas de rendimiento con k6
Con `node api.cjs` activo:
```bash
cd 06_k6
k6 run humo.js | tee salida_humo.txt
k6 run carga.js | tee salida_carga.txt
```

## Uso de Inteligencia Artificial
Se utilizó asistencia de IA para estructurar las plantillas de documentación, redactar los issues a partir de la evidencia observada, armar el borrador de la colección de Postman y los scripts base de Playwright (`tests/login.spec.js`) y k6. Todas las pruebas, ejecuciones, capturas de pantalla, hallazgos en GitHub Issues y análisis de métricas (`p95`, RPS y tasa de error) fueron ejecutados y verificados localmente por el autor.
