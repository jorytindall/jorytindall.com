/** One Figma component property, as `figma:sync` stores it (the `#id` suffix dropped). */
export interface FigmaProperty {
	type: 'VARIANT' | 'TEXT' | 'BOOLEAN' | 'INSTANCE_SWAP' | 'SLOT';
	variantOptions?: string[];
}

/** `properties.json`: Figma component node ID → its properties, keyed by name. */
export type FigmaSnapshot = Record<
	string,
	{ name: string; properties: Record<string, FigmaProperty> }
>;

/** What the generator learns about a React component from its TypeScript source. */
export interface CodeProp {
	name: string;
	/** String-literal union members, when the prop is one (`'primary' | 'secondary'`). */
	values?: string[];
	/** True for `ReactNode`-typed props, which take a nested Figma instance or a slot. */
	isNode: boolean;
	/** True for `boolean` props, which a Figma `true`/`false` variant or a boolean property maps to. */
	isBoolean: boolean;
	/** The default from the component's parameter destructuring, if it is a string literal or `true`. */
	/** The default from the component's parameter destructuring, if it is a string literal or `true`. */
	defaultValue?: string;
	/** For an object prop, its fields; for an array, each element's. Absent when unresolved. */
	fields?: () => CodeProp[] | undefined;
}

/**
 * How a component's objects and lists come out of Figma. Names are the code's; with `prop`,
 * they are that object's fields. Figma `show <name>` booleans leave an optional value out.
 */
export interface ContentSpec {
	/** The prop that holds everything as one object: `input` for Sanity modules. */
	prop?: string;
	/** Strings whose text sits in a nested Headline or Paragraph instance of the same name. */
	text?: string[];
	/**
	 * Values Figma can't supply, written as this source code (an image, a URL). A Figma
	 * boolean named after the prop, or `show <prop>`, leaves it out.
	 */
	values?: Record<string, string>;
	/** Arrays filled from the instances in the Figma slot of the same name. */
	items?: Record<string, { component: string; rename?: Record<string, string> }>;
	/** Object props, or one-object arrays (`list`), whose fields are Figma text. */
	objects?: Record<
		string,
		{
			fields: string[];
			/** Source written before or after the fields, e.g. `...image`. */
			before?: string;
			after?: string;
			list?: boolean;
			/** Source for more list entries, by the option of a Figma variant named after the prop. */
			rest?: Record<string, string>;
		}
	>;
	/** Text whose surrounding quotation marks code adds itself. */
	stripQuotes?: string[];
	/** Set on list items: `true` when the props are the object, or the prop that holds it. */
	item?: true | string;
}

export interface ComponentSpec {
	/** The exported component, which must also be the name of its `<Name>Props` interface. */
	name: string;
	/** Path from apps/web to the component's source file. */
	source: string;
	/** Module specifier used in the snippet's import line. */
	importFrom: string;
	/** Figma node ID of the component set in the Jory Tindall file. */
	nodeId: string;
	/** Where the snippet's children come from: a text layer, with a fallback for variants that hide it. */
	children?: { layer: string; fallback: string };
	/** Props written into every snippet as-is, e.g. a placeholder `href` or `{ expression: 'data' }`. */
	staticProps?: Record<string, string | { expression: string }>;
	/**
	 * Object props that Figma shows as a boolean (BentoItem's image area): the expression to
	 * write while the boolean is on.
	 */
	objectProps?: Record<string, string>;
	/**
	 * Figma variant options with no code value. Each maps to `null`, which leaves the prop out
	 * (Button's iconPosition "none" means no icon at all).
	 */
	figmaOnlyOptions?: Record<string, string[]>;
	/**
	 * Defaults that depend on another prop, which the TypeScript reader can't see. The prop is
	 * left out of the snippet when it equals `map[other prop]`, or `otherwise`.
	 */
	derivedDefaults?: Record<
		string,
		/** Without `otherwise`, the default is the `from` prop's own value. */
		{ from: string; map: Record<string, string>; otherwise?: string }
	>;
	/**
	 * Figma variants with no code prop: interaction states a designer needs to see but code
	 * gets from CSS or the browser. Lists every option with the attribute it adds to the
	 * snippet, or '' for none.
	 */
	figmaOnlyProps?: Record<string, Record<string, string>>;
	/**
	 * For a component that only wraps another mapped one (DownloadButton around Button): the
	 * Figma component holds a nested instance, and the snippet reads its props from there.
	 */
	wraps?: { name: string; layer: string };
	/**
	 * Code props with no Figma property, set from a Figma variant: `map[value]`, or the value
	 * itself. Left out when it equals the code default. Headline's tag follows its size.
	 */
	derivedProps?: Record<string, { from: string; map: Record<string, string> }>;
	/** Emit a prop only while another prop has one of these code values. */
	onlyWhen?: Record<string, { prop: string; values: string[] }>;
	/** Objects, lists and nested text. Handled by buildContentTemplate instead of the rules above. */
	content?: ContentSpec;
}
