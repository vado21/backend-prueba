import { describe, it, expect } from 'vitest';
import { buildTree } from '../src/domain/buildTree.js';
import { DomainError, CycleError } from '../src/domain/errors.js';

const flatData = [
  { id: 1, name: 'Electrónica', parentId: null },
  { id: 2, name: 'Computación', parentId: 1 },
  { id: 3, name: 'Laptops', parentId: 2 },
  { id: 4, name: 'Celulares', parentId: 1 },
  { id: 5, name: 'Smartphones', parentId: 4 },
];

describe('buildTree', () => {
  it('construye el árbol con una sola raíz', () => {
    const tree = buildTree(flatData);
    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe(1);
    expect(tree[0].children).toHaveLength(2);
  });

  it('anida correctamente los nietos', () => {
    const tree = buildTree(flatData);
    const computacion = tree[0].children.find(n => n.id === 2);
    expect(computacion.children).toHaveLength(1);
    expect(computacion.children[0].id).toBe(3);
  });

  it('trata huérfanos como raíces', () => {
    const data = [
      { id: 1, name: 'A', parentId: null },
      { id: 2, name: 'Huérfano', parentId: 99 },
    ];
    const tree = buildTree(data);
    expect(tree).toHaveLength(2);
  });

  it('lanza error con IDs duplicados', () => {
    const data = [
      { id: 1, name: 'A', parentId: null },
      { id: 1, name: 'B', parentId: null },
    ];
    expect(() => buildTree(data)).toThrow(DomainError);
  });

  it('lanza CycleError si un nodo es su propio padre', () => {
    const data = [{ id: 1, name: 'A', parentId: 1 }];
    expect(() => buildTree(data)).toThrow(CycleError);
  });

  it('lanza error si flatList no es array', () => {
    expect(() => buildTree(null)).toThrow(TypeError);
  });
});