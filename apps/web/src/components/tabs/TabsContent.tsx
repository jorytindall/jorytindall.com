'use client';

import { getClasses } from 'utils/getClasses';
import * as TabsPrimitive from '@radix-ui/react-tabs';

import type { TabsContentProps } from './types';

const TabsContent = ({ children, value, forceMount = false, className }: TabsContentProps) => {
	const classes = getClasses([className]);

	return (
		<TabsPrimitive.Content
			value={value}
			// Radix only accepts `true`; undefined means "unmount when hidden".
			forceMount={forceMount || undefined}
			className={classes}
		>
			{children}
		</TabsPrimitive.Content>
	);
};

TabsContent.displayName = TabsPrimitive.Content.displayName;

export { TabsContent };
