export interface TabsProps {
	children?: React.ReactNode;
	/** The tab shown first, when uncontrolled. */
	defaultValue?: string;
	/** The tab shown, when controlled. Pair with `onValueChange`. */
	value?: string;
	onValueChange?: (value: string) => void;
	orientation?: 'vertical' | 'horizontal';
	dir?: 'ltr' | 'rtl';
	/** `automatic` switches tabs on arrow-key focus; `manual` waits for Enter or Space. */
	activationMode?: 'automatic' | 'manual';
	className?: string;
}

export interface TabsTriggerProps {
	children?: React.ReactNode;
	value: string;
	disabled?: boolean;
	className?: string;
}

export interface TabsContentProps {
	children?: React.ReactNode;
	value: string;
	/** Keep the panel mounted while hidden. */
	forceMount?: boolean;
	className?: string;
}

export interface TabsListProps {
	children?: React.ReactNode;
	/** Arrow keys wrap from the last tab to the first. */
	loop?: boolean;
	className?: string;
}
