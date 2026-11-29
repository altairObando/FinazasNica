import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Icon, Text, useTheme } from 'react-native-paper';

type ExpenseType = 'IN' | 'OUT';

export const ExpenseRadioButton=({ onExpenseChange }: { onExpenseChange?: (value: ExpenseType) => void })=>{
    const [ expenseType, setExpenseType ] = useState<ExpenseType>('OUT');
    const theme = useTheme();

    const onButtonPress=(value: ExpenseType)=>{
        setExpenseType(value);
        if( typeof onExpenseChange === 'function')
            onExpenseChange(value);
    }

    return <View style={[ styles.container ]}>
        <Button buttonColor={ expenseType === 'OUT' ? theme.colors.primary: theme.colors.surface } style={{ flex: 1 }} onPress={()=> onButtonPress('OUT')}>
            <Icon source='arrow-up' color={ theme.colors.error } size={ 24 } />
            <Text style={{ color: expenseType === 'OUT' ? theme.colors.onPrimary: theme.colors.onBackground }}>Registrar Gasto</Text>
        </Button>
        <Button buttonColor={ expenseType === 'IN' ? theme.colors.primary: theme.colors.surface } style={{ flex: 1 }} onPress={()=>onButtonPress('IN')}>
            <Icon source='arrow-down' color={ theme.colors.error } size={ 24 } allowFontScaling/>
            <Text style={{ color: expenseType === 'IN' ? theme.colors.onPrimary: theme.colors.onBackground }}>Registrar Ingreso</Text>
        </Button>
    </View>
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        minHeight: 40,
        borderRadius: 15,
        backgroundColor: 'rgb(234 237 255)',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 5,
        gap: 20,
    }
})