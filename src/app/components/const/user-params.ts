export const _HEADERS: {name: string, width: number}[] = [
    { name: 'ID', width: 10 },
    { name: 'Usuario', width: 15 },
    { name: 'Activo', width: 10 },
    { name: 'Perfil', width: 9 },
    { name: 'Nombre', width: 17 },
    { name: 'Apellido', width: 15 },
    { name: 'Email', width: 20 },
    { name: 'Número de documento', width: 10 },
    { name: 'Nombre persona', width: 15 },
    { name: 'Apellido persona', width: 15 },
];

export const HEADERS_NAME = [
    _HEADERS.map((header) => {
        return header.name;
    })
];
export const HEADERS_WIDTH = _HEADERS.map((header) => {
    return { wch: header.width }
});
