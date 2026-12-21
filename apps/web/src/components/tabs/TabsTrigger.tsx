'use client';

import { getClasses } from 'utils/getClasses';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import s from './Tabs.module.css';

import type { TabsTriggerProps } from './types';

const TabsTrigger = ({ children, value, disabled, className }: TabsTriggerProps) => {
	const classes = getClasses([s['tabs--trigger'], className]);
	return (
		<TabsPrimitive.Trigger value={value} disabled={disabled} className={classes}>
			{children}
		</TabsPrimitive.Trigger>
	);
};

TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

export { TabsTrigger };
