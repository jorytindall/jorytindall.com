import { Icon } from 'components/icon';
import { getClasses } from 'utils/getClasses';
import s from './Expand.module.css';

/** The expand affordance shown over gallery images. Decorative. */
const Expand = ({ className }: { className?: string }) => {
	return (
		<div className={getClasses([s.expand, className])} aria-hidden="true">
			<Icon name="expand" />
		</div>
	);
};

export { Expand };
