# AI_USAGE

## Herramienta utilizada

- Asistente de IA conversacional (ChatGPT) como apoyo durante el desarrollo.

## Para qué se usó

- Resolver dudas puntuales de sintaxis y conceptos de JavaScript (recursión, `forEach`/`for...of`, `const` vs `let`, `push` vs `return` en recursión).
- Revisión de borradores de código que yo escribí, señalando errores y explicando por qué estaban mal (por ejemplo: propagación del `return` en recursión, construcción del `path`, manejo de `parentId` y `depth`).
- Generación de plantillas base para la estructura del proyecto (archivos por fase, `package.json`, `.gitignore`, `README.md`, archivos de tests con Jest).
- Redacción de este documento `AI_USAGE.md` y del `README.md`.

## Qué partes corregí manualmente

- La lógica de las funciones `getActiveLeafPaths` y `findCategoryById` fue implementada por mí; la IA solo señaló errores en mis borradores y explicó conceptos, pero yo reescribí y validé el código final.
- Ajusté manualmente los criterios de `parentId` de la raíz (`null`), `depth` de la raíz (`0`), y el retorno `null` cuando no se encuentra un ID, para que coincidieran con la especificación de la prueba.
- Verifiqué y ejecuté los tests localmente con `npm test` para confirmar que las fases implementadas pasaban.
- Revisé y adapté la estructura de carpetas y los archivos de configuración a mi repositorio.

## Decisiones que puedo explicar

- Uso de recursión (DFS) para recorrer el árbol jerárquico.
- Uso de un acumulador externo (`results` / `result`) en lugar de propagar `return` por la recursión.
- Poda temprana por `active` en Fase 1 para excluir ramas completas.
- Ordenamiento alfabético al final con `results.sort()`.
- Criterios de `depth`, `parentId`, `path` e `isLeaf` según la especificación.
- Búsqueda por ID sin filtrar por `active` en Fase 2.

## Nota

El uso de IA fue como apoyo para dudas y revisión, no como reemplazo del razonamiento. Puedo explicar con precisión cada decisión y cada línea del código entregado.