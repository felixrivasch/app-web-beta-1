export const HEADERS: {name: string, width: number}[] = [
    { name: 'ID', width: 7 },
    { name: 'Fecha de creación', width: 20 },
    { name: 'Usuario', width: 15 },
    { name: 'Estado', width: 10 },
    { name: 'Perfil', width: 17 },
    { name: 'Número de documento', width: 20 },
    { name: 'Nombres', width: 25 },
    { name: 'Apellidos', width: 30 },
];

export const HEADERS_NAME = HEADERS.map((header) => header.name);
export const HEADERS_WIDTH = HEADERS.map((header) => header.width);
