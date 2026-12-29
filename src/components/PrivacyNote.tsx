// Nota mostrata accanto ai form che inviano dati. Si apre in una nuova scheda
// per non far perdere quanto già scritto nel modulo.
export default function PrivacyNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs font-sans text-gray-500 ${className}`}>
      Your details are only used to send this demo request.{' '}
      <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
        Privacy Policy
      </a>
    </p>
  );
}
