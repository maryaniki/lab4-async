export function mock(ms: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(ms), ms);
    });
}

export function getData(): Promise<number[]> {
    return Promise.all([mock(100), mock(200), mock(300)]);
}

/*
Исправьте функцию catchException так, чтобы блок try/catch обрабатывал
завершенный с ошибкой Promise и возвращал текст ошибки.
 */
export async function catchException(): Promise<string | undefined> {
    try {
        await Promise.reject(new Error('my error'));
    } catch (err) {
        if (err instanceof Error) {
            return err.message;
        }
    }
}
