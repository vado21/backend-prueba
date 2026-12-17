import { DomainError, CycleError } from './errors.js';

/**
 * Convierte una lista plana de categorías en un árbol jerárquico.
 *
 * @param {Array<{id: number|string, name: string, parentId: number|string|null}>} flatList
 * @returns {Array} Array de nodos raíz, cada uno con children: []
 *
 * Supuestos:
 * - IDs únicos. Si hay duplicados, lanza error.
 * - Si parentId apunta a un nodo inexistente, el nodo se trata como raíz (huérfano).
 * - Si id === parentId, lanza CycleError.
 */
export function buildTree(flatList) {

  if (!Array.isArray(flatList)) {
    throw new TypeError('flatList debe ser un array');
  }

  const nodesById = new Map();

   for (const item of flatList) {
    // Validar que tenga id
    if (item.id === undefined || item.id === null) {
      throw new DomainError('Cada nodo debe tener un id');
    }

    // Validar que no haya ids duplicados
    if (nodesById.has(item.id)) {
      throw new DomainError(`ID duplicado: ${item.id}`);
    }

    // Validar que no sea su propio padre
    if (item.id === item.parentId) {
      throw new CycleError(`El nodo ${item.id} es su propio padre`);
    }

    // Guardar el nodo en el Map con su lista de hijos vacía
    nodesById.set(item.id, {
      id: item.id,
      name: item.name,
      parentId: item.parentId ?? null,
      children: [],
    });
  }

  // PASO 4: Conectar cada nodo con su padre
  const roots = []; // Aquí guardaremos las raíces

  for (const node of nodesById.values()) {
    // Si no tiene padre, es una raíz
    if (node.parentId === null) {
      roots.push(node);
      continue;
    }

    // Buscar el padre en el Map
    const parent = nodesById.get(node.parentId);

    // Si el padre no existe (huérfano), también lo tratamos como raíz
    if (!parent) {
      roots.push(node);
      continue;
    }

    // Si el padre existe, le agregamos este nodo a sus hijos
    parent.children.push(node);
  }


  
}