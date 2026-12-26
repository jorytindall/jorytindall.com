import ts from 'typescript';
import type { CodeProp } from './types.ts';

/** One program for every component: starting TypeScript once per file is most of the run time. */
export function createProgram(files: string[]): ts.Program {
	return ts.createProgram(files, {
		jsx: ts.JsxEmit.ReactJSX,
		strict: true,
		skipLibCheck: true,
		noEmit: true,
	});
}

/** Reads `<name>Props` and the component's destructuring defaults from a source file. */
export function readProps(program: ts.Program, file: string, name: string): CodeProp[] {
	const checker = program.getTypeChecker();
	const source = program.getSourceFile(file);
	if (!source) throw new Error(`Cannot read ${file}`);

	const defaults: Record<string, string> = {};
	let takesNoProps = false;

	source.forEachChild((node) => {
		if (ts.isVariableStatement(node)) {
			for (const decl of node.declarationList.declarations) {
				if (!ts.isIdentifier(decl.name) || decl.name.text !== name) continue;
				const fn = decl.initializer;
				if (!fn || !(ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) continue;
				takesNoProps = fn.parameters.length === 0;
				const param = fn.parameters[0]?.name;
				if (!param || !ts.isObjectBindingPattern(param)) continue;
				for (const el of param.elements) {
					if (!ts.isIdentifier(el.name) || !el.initializer) continue;
					if (ts.isStringLiteral(el.initializer)) {
						defaults[el.name.text] = el.initializer.text;
					} else if (el.initializer.kind === ts.SyntaxKind.TrueKeyword) {
						defaults[el.name.text] = 'true';
					}
				}
			}
		}
	});
	// In scope rather than declared here: Tabs keeps its props in a sibling types.ts.
	const inScope = checker
		.getSymbolsInScope(
			source,
			ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias | ts.SymbolFlags.Alias,
		)
		.find((s) => s.name === `${name}Props`);
	if (!inScope && takesNoProps) return [];
	if (!inScope) throw new Error(`${file} has no ${name}Props`);
	const propsSymbol =
		inScope.flags & ts.SymbolFlags.Alias
			? checker.getAliasedSymbol(inScope)
			: checker.getExportSymbolOfSymbol(inScope);

	const type = checker.getDeclaredTypeOfSymbol(propsSymbol);
	const read = (type: ts.Type): CodeProp[] =>
		checker.getPropertiesOfType(type).map((symbol) => {
			const decl = symbol.valueDeclaration ?? symbol.declarations?.[0];
			const propType = checker.getNonNullableType(
				checker.getTypeOfSymbolAtLocation(symbol, decl!),
			);
			const members = propType.isUnion() ? propType.types : [propType];
			const literals = members.filter((t): t is ts.StringLiteralType => t.isStringLiteral());
			const typeText =
				decl && 'type' in decl && decl.type ? (decl.type as ts.TypeNode).getText() : '';
			return {
				name: symbol.name,
				values:
					literals.length === members.length ? literals.map((t) => t.value) : undefined,
				isNode: /ReactNode/.test(typeText),
				isBoolean:
					members.length > 0 &&
					members.every((t) => (t.flags & ts.TypeFlags.BooleanLike) !== 0),
				fields: () => {
					const inner =
						checker.getIndexTypeOfType(propType, ts.IndexKind.Number) ?? propType;
					const isObject =
						(inner.flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection)) !== 0;
					const fields = isObject ? checker.getPropertiesOfType(inner) : [];
					return fields.length ? read(inner) : undefined;
				},
			};
		});
	return read(type).map((prop) => ({ ...prop, defaultValue: defaults[prop.name] }));
}
