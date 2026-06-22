import mtiLogo from "../assets/mti-logo.png";

export function MTIMark({ size = 56 }: { size?: number }) {
  return (
    <img
      src={mtiLogo}
      alt="Logo Magal Tech Initiative"
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "contain", borderRadius: 10 }}
    />
  );
}

export function SenDigitalMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d="M50 8 L88 30 V70 L50 92 L12 70 V30 Z" stroke="#C8932B" strokeWidth={4} fill="none" />
      <path d="M50 30 L70 42 V62 L50 74 L30 62 V42 Z" fill="#C8932B" opacity={0.9} />
      <circle cx={50} cy={51} r={6} fill="#F7F4EC" />
    </svg>
  );
}
