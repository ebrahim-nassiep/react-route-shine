import { getStatusBadgeClasses } from "@/utils/statusUtils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export default function StatusBadge({
  status,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`${getStatusBadgeClasses(status)} ${className}`}
      data-oid="06cs5x-"
    >
      {status}
    </span>
  );
}
