function formatValue(value: string | number | boolean): string | number | boolean {
    if (typeof value === 'boolean') {
        return !value;
    }
    if (typeof value === 'number') {
        return value * 10;
    }
    return value.toUpperCase();
}


function getLength(value: string | any[]): number {
    if (Array.isArray(value)) {
        return value.length;
    }
    return value.length;
}


