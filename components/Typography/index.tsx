import { ReactNode } from 'react';
import styles from './Typography.module.scss';
import { cn } from '@/lib/utils';

interface IProps {
  children: ReactNode;
  className?: string;
  size?: 's28ToS15' | 's26ToS16' | 's22ToS14' | 's20ToS16' | 's18ToS14';
  isItalic?: boolean;
  hasNoWrap?: boolean;
  isBold?: boolean;
  Component?: any;
  style?: any;
  onClick?: () => void;
}

const Typography = (props: IProps) => {
  const { children, className, size, isItalic, hasNoWrap, Component = 'span', isBold, onClick,style } = props;

  const rootClassName = cn(
    {
      [styles.s28ToS15]: size === 's28ToS15',
      [styles.s26ToS16]: size === 's26ToS16',
      [styles.s22ToS14]: size === 's22ToS14',
      [styles.s20ToS16]: size === 's20ToS16',
      [styles.s18ToS14]: size === 's18ToS14',
      [styles.noWrap]: hasNoWrap,
      ['italic']: isItalic !== undefined,
      ['font-bold']: isBold,
    },
    className,
  );
  return (
    <Component style={style} onClick={onClick} className={rootClassName}>
      {children}
    </Component>
  );
};

export default Typography;
