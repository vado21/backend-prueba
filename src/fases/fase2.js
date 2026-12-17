function findCategoryById(structure, id) {
  let result = null;

  function walk(node, path, depth, parentId) {
    if (!node) return;

    const currentPath = path ? `${path}/${node.name}` : node.name;

    if (node.id === id) {
      result = {
        node,
        path: currentPath,
        depth,
        parentId,
        isLeaf: !node.subcategories || node.subcategories.length === 0
      };
      return;
    }

    if (Array.isArray(node.subcategories)) {
      for (const child of node.subcategories) {
        walk(child, currentPath, depth + 1, node.id);
      }
    }
  }

  walk(structure, '', 0, null);
  return result;
}
  module.exports = { findCategoryById };