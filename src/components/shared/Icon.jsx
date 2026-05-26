import iconData from '../../lib/icon-data.json';

const DEFAULT_PROPS = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};

function renderElements(elements) {
  return elements.map(([tag, attrs], i) => {
    const { key, ...rest } = attrs;
    const Tag = tag;
    return <Tag key={key || i} {...rest} />;
  });
}

export default function Icon({ name, size, stroke, className, style, ...props }) {
  const node = iconData[name];
  if (!node) return null;

  return (
    <svg
      {...DEFAULT_PROPS}
      width={size || 24}
      height={size || 24}
      stroke={stroke || 'currentColor'}
      className={className}
      style={style}
      {...props}
    >
      {renderElements(node)}
    </svg>
  );
}
