const { findCategoryById } = require('../src/fases/fase2');
const { structure } = require('../src/data/structure');

describe('Fase 2 - findCategoryById', () => {
  test('encuentra la raíz por id', () => {
    const result = findCategoryById(structure, 1);

    expect(result).not.toBeNull();
    expect(result.node.id).toBe(1);
    expect(result.node.name).toBe('Electrónica');
    expect(result.path).toBe('Electrónica');
    expect(result.depth).toBe(0);
    expect(result.parentId).toBeNull();
    expect(result.isLeaf).toBe(false);
  });

  test('encuentra un nodo intermedio', () => {
    const result = findCategoryById(structure, 2);

    expect(result).not.toBeNull();
    expect(result.node.id).toBe(2);
    expect(result.node.name).toBe('Computadoras');
    expect(result.path).toBe('Electrónica/Computadoras');
    expect(result.depth).toBe(1);
    expect(result.parentId).toBe(1);
    expect(result.isLeaf).toBe(false);
  });

  test('encuentra una hoja activa', () => {
    const result = findCategoryById(structure, 5);

    expect(result).not.toBeNull();
    expect(result.node.id).toBe(5);
    expect(result.node.name).toBe('Laptops');
    expect(result.path).toBe('Electrónica/Computadoras/Laptops');
    expect(result.depth).toBe(2);
    expect(result.parentId).toBe(2);
    expect(result.isLeaf).toBe(true);
  });

  test('encuentra una hoja inactiva (la búsqueda no filtra por active)', () => {
    const result = findCategoryById(structure, 6);

    expect(result).not.toBeNull();
    expect(result.node.id).toBe(6);
    expect(result.node.name).toBe('Desktops');
    expect(result.path).toBe('Electrónica/Computadoras/Desktops');
    expect(result.depth).toBe(2);
    expect(result.parentId).toBe(2);
    expect(result.isLeaf).toBe(true);
    expect(result.node.active).toBe(false);
  });

  test('encuentra un nodo hoja de primer nivel', () => {
    const result = findCategoryById(structure, 3);

    expect(result).not.toBeNull();
    expect(result.node.id).toBe(3);
    expect(result.path).toBe('Electrónica/Celulares');
    expect(result.depth).toBe(1);
    expect(result.parentId).toBe(1);
    expect(result.isLeaf).toBe(true);
  });

  test('devuelve null si el id no existe', () => {
    const result = findCategoryById(structure, 999);
    expect(result).toBeNull();
  });

  test('devuelve null si el id no existe en un árbol vacío', () => {
    const empty = { id: 1, name: 'Root', active: true, subcategories: [] };
    expect(findCategoryById(empty, 2)).toBeNull();
  });

  test('funciona con un árbol de un solo nodo (raíz hoja)', () => {
    const single = { id: 1, name: 'Root', active: true, subcategories: [] };
    const result = findCategoryById(single, 1);

    expect(result).not.toBeNull();
    expect(result.path).toBe('Root');
    expect(result.depth).toBe(0);
    expect(result.parentId).toBeNull();
    expect(result.isLeaf).toBe(true);
  });

  test('respeta profundidad y parentId en árbol más profundo', () => {
    const deep = {
      id: 1,
      name: 'A',
      active: true,
      subcategories: [
        {
          id: 2,
          name: 'B',
          active: true,
          subcategories: [
            {
              id: 3,
              name: 'C',
              active: true,
              subcategories: [
                { id: 4, name: 'D', active: true, subcategories: [] }
              ]
            }
          ]
        }
      ]
    };

    const result = findCategoryById(deep, 4);
    expect(result.path).toBe('A/B/C/D');
    expect(result.depth).toBe(3);
    expect(result.parentId).toBe(3);
    expect(result.isLeaf).toBe(true);
  });
});