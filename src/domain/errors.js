export class DomainError extends Error {
    constructor(message) {
      super(message);
      this.name = 'DomainError';
    }
  }
  
  export class NotFoundError extends DomainError {
    constructor(id) {
      super(`Nodo con id ${id} no encontrado`);
      this.name = 'NotFoundError';
    }
  }
  
  export class CycleError extends DomainError {
    constructor(message = 'Se detectó un ciclo en la jerarquía') {
      super(message);
      this.name = 'CycleError';
    }
  }