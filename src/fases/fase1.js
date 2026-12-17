/**
 * Fase 1: Obtener rutas completas de categorías hoja activas.
 *
 * @param {Object} structure - Estructura de categorías (nodo raíz).
 * @returns {string[]} - Rutas completas ordenadas alfabéticamente.
 */

/**
   * Recorre el árbol construyendo la ruta acumulada.
   *
   * @param {Object} node        - Nodo actual.
   * @param {string} currentPath - Ruta acumulada hasta el padre.
   */
function getActiveLeafPaths(structure) {
  let results = [];
  function walk(node, currentPath) {

    if (!node || node.active === false) return;
  
    const path = currentPath ? `${currentPath}/${node.name}` : node.name;
  
    if (!node.subcategories || node.subcategories.length === 0) {
      results.push(path);
      return;
    }
  
    for (const child of node.subcategories) {
      walk(child, path);
    }
  
  }
  
  walk(structure, '');
  return results.sort();
}
  
  module.exports = { getActiveLeafPaths };