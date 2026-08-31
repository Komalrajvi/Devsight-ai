import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-20">
      <p className="font-mono text-muted text-sm">404</p>
      <h1 className="text-4xl font-extrabold mt-3">This page took a wrong turn.</h1>
      <p className="text-muted mt-3 max-w-sm">The page you&apos;re looking for doesn&apos;t exist or may have moved.</p>
      <Button to="/" className="mt-8 px-6 py-3 text-sm">Back to home</Button>
    </div>
  );
}
