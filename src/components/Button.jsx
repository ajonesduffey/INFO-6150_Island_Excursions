import './Button.css';

function Button({
  variant,
  className,
  onClick,
  type = 'button',
  children,
  ...rest
}) {
  const baseClass = 'button-component';
  const classNames = [
    baseClass,
    variant && `${baseClass}--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classNames} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export default Button;
