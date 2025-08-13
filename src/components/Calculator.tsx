
"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const calculatorButtons = [
    { label: 'sin', type: 'function' },
    { label: 'cos', type: 'function' },
    { label: 'tan', type: 'function' },
    { label: 'C', type: 'clear' },
    { label: '(', type: 'operator' },
    { label: ')', type: 'operator' },
    { label: '√', type: 'function', value: 'sqrt' },
    { label: '÷', type: 'operator', value: '/' },
    { label: '7', type: 'number' },
    { label: '8', type: 'number' },
    { label: '9', type: 'number' },
    { label: '×', type: 'operator', value: '*' },
    { label: '4', type: 'number' },
    { label: '5', type: 'number' },
    { label: '6', type: 'number' },
    { label: '-', type: 'operator' },
    { label: '1', type: 'number' },
    { label: '2', type: 'number' },
    { label: '3', type: 'number' },
    { label: '+', type: 'operator' },
    { label: '0', type: 'number' },
    { label: '.', type: 'number' },
    { label: '⌫', type: 'backspace'},
    { label: '=', type: 'equals' },
];

export default function Calculator() {
    const [display, setDisplay] = useState('0');
    const [expression, setExpression] = useState('');
    const [isResult, setIsResult] = useState(false);

    const handleButtonClick = (label: string, type: string, value?: string) => {
        const buttonValue = value || label;
        
        if (isResult && type !== 'operator' && type !== 'equals') {
            setDisplay(buttonValue);
            setExpression(buttonValue);
            setIsResult(false);
            return;
        }
        setIsResult(false);

        switch (type) {
            case 'number':
                if (display === '0' && buttonValue !== '.') {
                    setDisplay(buttonValue);
                    setExpression(prev => prev + buttonValue);
                } else {
                    setDisplay(prev => prev + buttonValue);
                    setExpression(prev => prev + buttonValue);
                }
                break;
            case 'operator':
                setDisplay(display + ` ${buttonValue} `);
                setExpression(prev => prev + buttonValue);
                break;
            case 'function':
                setDisplay(display + `${buttonValue}(`);
                setExpression(prev => prev + `Math.${buttonValue}(`);
                break;
            case 'clear':
                setDisplay('0');
                setExpression('');
                break;
            case 'backspace':
                setDisplay(prev => prev.slice(0, -1) || '0');
                setExpression(prev => prev.slice(0, -1));
                break;
            case 'equals':
                try {
                    // Basic safety for evaluation
                    const sanitizedExpression = expression
                        .replace(/[^-()\d/*+.]/g, '') // Allow basic math
                        .replace(/Math.sqrt/g, 'Math.sqrt')
                        .replace(/Math.sin/g, 'Math.sin')
                        .replace(/Math.cos/g, 'Math.cos')
                        .replace(/Math.tan/g, 'Math.tan');
                    
                    if (sanitizedExpression !== expression) {
                        throw new Error("Invalid characters in expression");
                    }
                    
                    const result = new Function('return ' + sanitizedExpression)();
                    const finalResult = parseFloat(result.toFixed(10)).toString();
                    setDisplay(finalResult);
                    setExpression(finalResult);
                    setIsResult(true);
                } catch (error) {
                    setDisplay('Error');
                    setExpression('');
                }
                break;
        }
    };

    return (
        <Card className="w-full max-w-xs shadow-2xl shadow-primary/10">
            <CardContent className="p-4">
                <div className="mb-4 flex h-24 items-end justify-end rounded-lg bg-muted p-4 text-4xl font-mono text-foreground break-all">
                    {display}
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {calculatorButtons.map((btn) => (
                        <Button
                            key={btn.label}
                            onClick={() => handleButtonClick(btn.label, btn.type, btn.value)}
                            variant={btn.type === 'operator' || btn.type === 'equals' ? 'default' : 'secondary'}
                            className={cn(
                                "h-14 text-xl font-bold",
                                btn.label === '=' && 'col-span-1 bg-primary hover:bg-primary/90',
                                btn.type === 'function' && 'text-primary'
                            )}
                        >
                            {btn.label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
