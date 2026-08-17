declare module 'yargs/helpers' {
    export function hideBin(args: string[]): string[];
}

declare module 'yargs' {
    export type Arguments<T = Record<string, unknown>> = T & Record<string, unknown>;

    type YargsInstance = {
        argv: Record<string, unknown>;
    };

    const yargs: (args: string[]) => YargsInstance;
    export default yargs;
}
