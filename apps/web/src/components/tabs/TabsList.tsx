'use client';

import { getClasses } from 'utils/getClasses';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import s from './Tabs.module.css';

import type { TabsListProps } from './types';

const TabsList = ({ children, loop = true, className }: TabsListProps) => {
	const classes = getClasses([s['tabs--list'], className]);

	return (
		<TabsPrimitive.List loop={loop} className={classes}>
			{children}
		</TabsPrimitive.List>
	);
};

TabsList.displayName = TabsPrimitive.List.displayName;

export { TabsList };
