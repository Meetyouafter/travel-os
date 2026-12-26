import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';

import styles from './TextLink.module.scss';

type TextLinkProps = ComponentProps<typeof Link>;

type Props = Omit<TextLinkProps, 'children'> & {
  text: string;
};

const TextLink = ({ className, text, ...props }: Props) => (
  <Link {...props} className={[styles.link, className].filter(Boolean).join(' ')}>
    {text}
  </Link>
);

export default TextLink;
