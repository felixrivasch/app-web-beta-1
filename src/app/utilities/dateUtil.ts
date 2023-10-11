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

  export function getDateTimeFormat(date: Date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const monthFormat = month < 10 ? `0${month + 1}` : month + 1;
    const day = date.getDate();
    const dayFormat = day < 10 ? `0${day}` : day;
    const hours = date.getHours();
    const hoursFormat = hours < 10 ? `0${hours}` : hours;
    const min = date.getMinutes();
    const minFormat = min < 10 ? `0${min}` : min;
    const sec = date.getSeconds();
    const secFormat = sec < 10 ? `0${sec}` : sec;
    return `${year}_${monthFormat}_${dayFormat}_${hoursFormat}_${minFormat}_${secFormat}`;
}

export function getMonth(date: Date) {
    const month = date.getMonth();
    const monthFormat = month < 10 ? `0${month + 1}` : month + 1;
    return Number(monthFormat);
}

export function dateTimeFormatCurrent() {
    return getDateTimeFormat(new Date());
}
