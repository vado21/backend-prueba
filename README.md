# Prueba Técnica Backend - Categorías

Solución a la prueba técnica de categorías jerárquicas en Node.js.

## Stack

- Node.js (JavaScript)
- Jest para testing

## Instalación

npm install

## Ejecutar tests

npm test

## Fases implementadas

### Fase 1: getActiveLeafPaths(structure)

Devuelve las rutas completas de todas las categorías hoja activas, ordenadas alfabéticamente.

- Solo incluye nodos hoja (subcategories vacío o inexistente) con active: true.
- Si un nodo o cualquiera de sus ancestros está inactivo, la rama completa se excluye.
- Las rutas se ordenan alfabéticamente al final.

Ejemplo:

getActiveLeafPaths(structure);
// [
//   "Electrónica/Accesorios",
//   "Electrónica/Celulares",
//   "Electrónica/Computadoras/Laptops"
// ]

### Fase 2: findCategoryById(structure, id)

Busca una categoría por ID sin importar la profundidad y devuelve:

- node: el nodo encontrado
- path: ruta completa desde la raíz
- depth: profundidad (raíz = 0)
- parentId: ID del padre (null para la raíz)
- isLeaf: si es hoja o no

Ejemplo:

findCategoryById(structure, 5);
// {
//   node: { id: 5, name: "Laptops", active: true, subcategories: [] },
//   path: "Electrónica/Computadoras/Laptops",
//   depth: 2,
//   parentId: 2,
//   isLeaf: true
// }

## Decisiones técnicas

- Recursión (DFS) para recorrer el árbol: enfoque natural para estructuras jerárquicas y código legible.
- Acumulador externo (results / result) en lugar de propagar return por la recursión.
- Poda temprana por active en Fase 1: si un nodo está inactivo, no se recursa en sus hijos.
- Ordenamiento al final (results.sort()): se recolecta durante el recorrido y se ordena una sola vez.
- parentId de la raíz = null y depth de la raíz = 0.
- No encontrado = null en Fase 2.
- La búsqueda por ID en Fase 2 no filtra por active.

## Supuestos

- La estructura de entrada es válida en Fase 1 y Fase 2 (según la especificación).
- Los IDs son únicos en la estructura de ejemplo.

## Qué no se implementó / próximos pasos

- Fases 3+ (validación de estructuras inválidas, nodos nulos, IDs duplicados, referencias circulares, estructuras profundas).
- Si se avanza a Fase 3, se planea validar node y subcategories, usar un Set de nodos visitados para detectar referencias circulares, y considerar recorrido iterativo con stack explícito para evitar stack overflow.