interface QrCodeMarkProps {
  size?: number;
  className?: string;
}

// Crisp architectural QR pattern SVG used strictly as an illustrative service preview mark
const PATTERN = [
  '1111111010101111111',
  '1000001001101000001',
  '1011101010001011101',
  '1011101001001011101',
  '1011101011101011101',
  '1000001000101000001',
  '1111111010101111111',
  '0000000011000000000',
  '1011011101011010110',
  '0100100110100101001',
  '1110111011011101101',
  '0000000010010101010',
  '1111111011101011011',
  '1000001000110100100',
  '1011101011001110111',
  '1011101001110011010',
  '1011101010011100101',
  '1000001001100101010',
  '1111111010101011111',
];

export function QrCodeMark({ size = 84, className = '' }: QrCodeMarkProps) {
  const cell = 1;
  const count = PATTERN.length;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${count} ${count}`}
      fill="none"
      role="img"
      aria-label="Illustrative QR code preview"
      className={className}
      shapeRendering="crispEdges"
    >
      <rect width={count} height={count} fill="#FFFFFF" />
      {PATTERN.map((row, rIdx) =>
        row.split('').map((bit, cIdx) =>
          bit === '1' ? (
            <rect
              key={`${rIdx}-${cIdx}`}
              x={cIdx * cell}
              y={rIdx * cell}
              width={cell}
              height={cell}
              fill="#171717"
            />
          ) : null
        )
      )}
    </svg>
  );
}
