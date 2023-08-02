export function subtractDaysFromDate(originalDate: Date, daysToSubtract: number): Date {
    const resultDate = new Date(originalDate);
    resultDate.setDate(resultDate.getDate() - daysToSubtract);
    return resultDate;
}
