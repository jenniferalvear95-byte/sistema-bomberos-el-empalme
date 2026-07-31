export interface Bombero {
  id: number;
  nombre: string;
}

export const personalPorGuardia: Record<string, Bombero[]> = {
  "GUARDIA 1": [
    { id: 1, nombre: "SBTE. FREDDY VERA SUAREZ" },
    { id: 2, nombre: "BOM. STEVEN VELIZ MORA" },
    { id: 3, nombre: "ERICK VERA PLUAS" },
    { id: 4, nombre: "BOM. PAUL TAISHA ZUMBA" },
    { id: 5, nombre: "SGTO. ELADIO BRIONES MARTINEZ" },
    { id: 6, nombre: "CABO. DARWIN VELIZ ALCIVAR" },
    { id: 7, nombre: "BOM. DANNI GONZALEZ BARRIONUEVO" },
    { id: 8, nombre: "SBTE. VICENTE ESPINOZA CONFORME" }
  ],
  "GUARDIA 2": [
    { id: 101, nombre: "BC. CARLOS MENDOZA" },
    { id: 102, nombre: "BOM. LUIS MACIAS" },
    { id: 103, nombre: "BOM. JORGE SANCHEZ" },
    { id: 104, nombre: "CABO. MARIO INTRIAGO" }
  ],
  "GUARDIA 3": [
    { id: 201, nombre: "SGTO. ROBERTO ZAMBRANO" },
    { id: 202, nombre: "BOM. PEDRO ALVARADO" },
    { id: 203, nombre: "BOM. ANDRES VERA" },
    { id: 204, nombre: "CABO. JOSE PALACIOS" }
  ]
};