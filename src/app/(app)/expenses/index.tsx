import { AccountSelector } from '@/components/Expense/AccountSelector';
import { AmountCard } from '@/components/Expense/AmountCard';
import { ExpenseRadioButton } from '@/components/Expense/ExpenseRadioButton';
import React, { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import { Surface } from 'react-native-paper';

export default function ExpenseTab(){
    const [ expenseType, setExpenseType ] = useState<string>();
    const [ currency, setCurrency ] = useState<string>('NIO');
    const [ amount, setAmount ] = useState(0);
    
    const onAmountChange =( currency: string, amount: number )=>{
        setCurrency(currency);
        setAmount(amount);
    }

    return <KeyboardAvoidingView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <Surface style={{ flex: 1, padding: 10, gap: 10, }}>
                <ExpenseRadioButton onExpenseChange={setExpenseType} />
                <AmountCard onAmountChange={ onAmountChange } />
                <AccountSelector />
            </Surface>
        </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
}