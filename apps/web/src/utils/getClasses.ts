type ClassValue = string | null | undefined | false | ClassValue[];

/**
 * Join class names, dropping anything falsy and flattening nested arrays, so
 * `cond && styles.x` is safe to pass. It used to drop only `null`, which put
 * literal "false" and "undefined" classes on the DOM.
 */
export function getClasses(classes: ClassValue[]): string {
	return (classes as unknown[])
		.flat(Infinity as 1)
		.filter((value): value is string => typeof value === 'string' && value.length > 0)
		.join(' ');
}
