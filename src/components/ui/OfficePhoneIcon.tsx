export default function OfficePhoneIcon({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current [mask:url('/assets/phone-office.svg')_center/contain_no-repeat] ${className}`}
    />
  );
}
