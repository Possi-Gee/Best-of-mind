import Calculator from '@/components/Calculator';

export default function CalculatorPage() {
  return (
    <div className="p-4 sm:p-6 h-full flex flex-col">
      <header className="mb-6">
        <h1 className="font-headline text-3xl font-bold text-foreground">Calculator</h1>
        <p className="text-muted-foreground">A scientific calculator for your Math and Science problems.</p>
      </header>
      <div className="flex-grow flex items-center justify-center">
        <Calculator />
      </div>
    </div>
  );
}
