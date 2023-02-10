

export function findIndexById(id: number, list: any[]): number {
    let index = -1;
    for (let i = 0; i < list.length; i++) {
        if (list[i].id === id) {
            index = i;
            break;
        }
    }
    return index;
}



