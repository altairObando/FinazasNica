import { useAppProvider } from '@/hooks/useAppProvider';
import { Currency } from '@/interfaces/general/currency';
import { formatCurrency } from '@/lib/format';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Icon, Text, TextInput, useTheme } from 'react-native-paper';

interface CurrencyItem {
    value: Currency
    label: string
}
const currencies:CurrencyItem[] = [{ value: 'NIO', label: 'C$'}, { value: 'USD', label:'$'}];
const CurrencySelector=({ onCurrencyChange }:{ onCurrencyChange?: (currency: CurrencyItem )=> void })=>{
    const [ currency, setCurrency ] = useState<CurrencyItem>({ value: 'NIO', label: 'C$'});
    const theme = useTheme();
    const onButtonPress=(value: CurrencyItem)=>{
        setCurrency(value);
        if( typeof onCurrencyChange === 'function')
            onCurrencyChange(value);
    }
    return <View style={{ flexDirection: 'row', borderRadius: 15, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.background }}>
        {
            currencies.map(item => {
                const color = currency.value === item.value ? theme.colors.primary: theme.colors.surface;
                const textColor = currency.value === item.value ? theme.colors.onPrimary: theme.colors.onSurface;
                return <Button key={ item.value } onPress={()=>onButtonPress(item)} buttonColor={color}>
                <Text style={{ color: textColor }}>{item.label}</Text>
            </Button>
            })
        }
    </View>
}
interface AmountCardProps {
    onAmountChange?: ( currency: string, amount: number ) => void
}
export const AmountCard=( props: AmountCardProps )=>{
    const theme = useTheme();
    const { getExchange } = useAppProvider();
    const [ currency, setCurrency ] = useState<CurrencyItem>({ value: 'NIO', label: 'C$'});
    const [ rawAmount, setRawAmount ] = useState<string>('')
    const affixText = currency?.label ?? 'C$';
    const usdRate = getExchange('USD');

    const diffAmount = useMemo(()=>{
        let value = rawAmount.replaceAll(',','').trim();
        if( isNaN(Number(value))){
            return '0';
        }
        if( !currency) return '0';
        const localValue = Number(value);
        const exchange = currency.value === 'USD' ? localValue * usdRate : localValue * (1/usdRate);
        const symbol = currency.value === 'NIO' ? 'USD' : 'NIO';
        return formatCurrency({ amount: exchange, currency: symbol })
        
    },[ currency, rawAmount , usdRate ]);

    const onAmountChange=( value: string ) => {
        setRawAmount(value);
        if( typeof props.onAmountChange === 'function'){
            const amount = isNaN(Number(value)) ? 0 : Number(value);    
            props.onAmountChange( currency.value, amount );
        }
    }

    return <Card style={{ padding: 10, }}>
        <Card.Title
            title='MONTO A REGISTRAR'
            titleVariant='titleMedium'
            style={{ alignItems: 'center' }}
            right={ () => <CurrencySelector onCurrencyChange={setCurrency}/> }/>
        <Card.Content>
            <TextInput
                left={<TextInput.Affix text={affixText} textStyle={{ color: theme.colors.primary, fontWeight: 'bold' }} />}
                mode='outlined'
                style={{ fontSize: 28 }}
                keyboardType='numeric'
                value={ rawAmount }
                onChangeText={ onAmountChange } />
            <Text>
                <Icon source='swap-horizontal' size={24} color={theme.colors.primary} />
                {`Aprox. ${ diffAmount } (TC. Oficial ~ ${ usdRate.toFixed(2) })`}
            </Text>
        </Card.Content>
    </Card>
}