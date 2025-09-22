export class Vehiculo {
  public encendido: boolean = false;

  constructor(public marca: string, public modelo: string, public color: string) {}

  encender(): void {
    this.encendido = true;
    console.log(`El ${this.marca} ${this.modelo} se ha encendido.`);
  }

  apagar(): void {
    this.encendido = false;
    console.log(`El ${this.marca} ${this.modelo} se ha apagado.`);
  }

  acelerar(): void {
    console.log(`El ${this.marca} ${this.modelo} está acelerando.`);
  }
}

export class Coche extends Vehiculo {
  constructor(marca: string, modelo: string, color: string, public puertas: number) {
    super(marca, modelo, color);
  }
}

export class Motocicleta extends Vehiculo {
  constructor(marca: string, modelo: string, color: string, public tipo: string) {
    super(marca, modelo, color); // <<-- ¡Este es el error que tienes! Faltan los parámetros.
  }
}
