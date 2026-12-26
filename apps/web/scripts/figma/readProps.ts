import ts from 'typescript';
import type { CodeProp } from './types.ts';

/** Reads `<name>Props` and the component's destructuring defaults from a source file. */
export function readProps(file: string, name: string): CodeProp[] {
	const program = ts.createProgram([file], {
		jsx: ts.JsxEmit.ReactJSX,
		strict: true,
		skipLibCheck: true,
		noEmit: true,
	});
	const checker = program.getTypeChecker();
	const source = program.getSourceFile(file);
	if (!source) throw new Error(`Cannot read ${file}`);

	let propsNode: ts.InterfaceDeclaration | ts.TypeAliasDeclaration | undefined;
	const defaults: Record<string, string> = {};

	source.forEachChild((node) => {
		if (
			(ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) &&
			node.name.text === `${name}Props`
		) {
			propsNode = node;
		}
		if (ts.isVariableStatement(node)) {
			for (const decl of node.declarationList.declarations) {
				if (!ts.isIdentifier(decl.name) || decl.name.text !== name) continue;
				const fn = decl.initializer;
				if (!fn || !(ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) continue;
				const param = fn.parameters[0]?.name;
				if (!param || !ts.isObjectBindingPattern(param)) continue;
				for (const el of param.elements) {
					if (
						ts.isIdentifier(el.name) &&
						el.initializer &&
						ts.isStringLiteral(el.initializer)
					) {
						defaults[el.name.text] = el.initializer.text;
					}
				}
			}
		}
	});
	if (!propsNode) throw new Error(`${file} has no ${name}Props`);

	const type = checker.getTypeAtLocation(propsNode.name);
	return checker.getPropertiesOfType(type).map((symbol) => {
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
			values: literals.length === members.length ? literals.map((t) => t.value) : undefined,
			isNode: /ReactNode/.test(typeText),
			isBoolean:
				members.length > 0 &&
				members.every((t) => (t.flags & ts.TypeFlags.BooleanLike) !== 0),
			defaultValue: defaults[symbol.name],
		};
	});
}
