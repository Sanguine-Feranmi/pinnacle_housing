import LatticeMark from "@/components/shared/icons/LatticeMark";

export function Icon() {
  return (
    <span className="pin-mark">
      <LatticeMark />
    </span>
  );
}

export function Logo() {
  return (
    <span className="pin-logo">
      <Icon /> Pinnacle
    </span>
  );
}
