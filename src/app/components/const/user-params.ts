export const _HEADERS: {name: string, width: number}[] = [
    { name: 'ID', width: 10 },
    { name: 'Fecha de creación', width: 15 },
    { name: 'Usuario', width: 15 },
    { name: 'Estado', width: 10 },
    { name: 'Perfil', width: 9 },
    { name: 'Número de documento', width: 10 },
    { name: 'Nombres', width: 15 },
    { name: 'Apellidos', width: 15 },
];

export const HEADERS_NAME = _HEADERS.map((header) => {
    return header.name;
});
export const HEADERS_WIDTH = _HEADERS.map((header) => {
    return { wch: header.width }
});
