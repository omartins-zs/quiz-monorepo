export function getHttpErrorMessage(error: any, fallback: string) {
    const data = error?.response?.data;

    if (data?.errors) {
        const firstField = Object.values(data.errors)[0];

        if (Array.isArray(firstField) && firstField[0]) {
            return String(firstField[0]);
        }
    }

    if (typeof data?.message === 'string' && data.message.trim() !== '') {
        return data.message;
    }

    return fallback;
}
