const { getActiveLeafPaths } = require('../src/fases/fase1');
const { structure } = require('../src/data/structure');

describe('Fase 1 - getActiveLeafPaths', () => {
  test('devuelve las rutas de hojas activas ordenadas alfabéticamente', () => {
    const result = getActiveLeafPaths(structure);

    expect(result).toEqual([
      'Electrónica/Accesorios',
      'Electrónica/Celulares',
      'Electrónica/Computadoras/Laptops'
    ]);
  });

  test('excluye hojas inactivas', () => {
    // Desktops tiene active: false, no debe aparecer
    const result = getActiveLeafPaths(structure);
    expect(result).not.toContain('Electrónica/Computadoras/Desktops');
  });

  test('excluye toda la rama si un ancestro está inactivo', () => {
    const custom = {
      id: 1,
      name: 'Electrónica',
      active: false,
      subcategories: [
        { id: 2, name: 'Computadoras', active: true, subcategories: [
          { id: 5, name: 'Laptops', active: true, subcategories: [] }
        ]}
      ]
    };

    const result = getActiveLeafPaths(custom);
    expect(result).toEqual([]);
  });

  test('devuelve array vacío si la raíz es hoja inactiva', () => {
    const custom = { id: 1, name: 'Electrónica', active: false, subcategories: [] };
    expect(getActiveLeafPaths(custom)).toEqual([]);
  });

  test('incluye la raíz si es hoja activa', () => {
    const custom = { id: 1, name: 'Electrónica', active: true, subcategories: [] };
    expect(getActiveLeafPaths(custom)).toEqual(['Electrónica']);
  });

  test('ordena alfabéticamente sin importar el orden de entrada', () => {
    const custom = {
      id: 1,
      name: 'Root',
      active: true,
      subcategories: [
        { id: 2, name: 'Zeta', active: true, subcategories: [] },
        { id: 3, name: 'Alfa', active: true, subcategories: [] },
        { id: 4, name: 'Beta', active: true, subcategories: [] }
      ]
    };

    expect(getActiveLeafPaths(custom)).toEqual([
      'Root/Alfa',
      'Root/Beta',
      'Root/Zeta'
    ]);
  });

  test('excluye hojas inactivas aunque el padre esté activo', () => {
    const custom = {
      id: 1,
      name: 'Root',
      active: true,
      subcategories: [
        { id: 2, name: 'Activa', active: true, subcategories: [] },
        { id: 3, name: 'Inactiva', active: false, subcategories: [] }
      ]
    };

    expect(getActiveLeafPaths(custom)).toEqual(['Root/Activa']);
  });
});