export function subtractDaysFromDate(originalDate: Date, daysToSubtract: number): Date {
    const resultDate = new Date(originalDate);
    resultDate.setDate(resultDate.getDate() - daysToSubtract);
    return resultDate;
}

export function convertStringToDate(string: string) {
    const partes = string.split('/');
    if (partes.length === 3) {
      const dia = parseInt(partes[0], 10);
      const mes = parseInt(partes[1], 10) - 1; // Restamos 1 al mes (los meses en JavaScript son de 0 a 11)
      const año = parseInt(partes[2], 10);
      
      if (!isNaN(dia) && !isNaN(mes) && !isNaN(año)) {
        return new Date(año, mes, dia);
      }
    }
    
    return null; // Devuelve null si la cadena no es válida o el formato no coincide
  }