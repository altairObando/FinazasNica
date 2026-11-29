import { useAppProvider } from '@/hooks/useAppProvider';
import { Account } from '@/interfaces/Accounts/Account';
import { accountService } from '@/lib/accountService';
import { formatCurrency } from '@/lib/format';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Divider, Icon, List, Text, TextInput, useTheme } from 'react-native-paper';
import { BottomSheet } from '../misc/BottomSheet';
export const AccountSelector=()=>{
    const theme = useTheme();
    const router = useRouter();
    const { user } = useAppProvider();
    const [ account, setAccount ] = useState<Account|null>(null);
    const [ accounts, _setAccounts] = useState<Account[]>([]);
    const [ showModal, _setShowModal ] = useState(false);

    const onManageAccountPress=()=> router.push({ pathname: '/(app)/accounts/[id]', params:{ id: String(account?.id ?? 0) }});
    const accountText = account ? `${ account.name } (Saldo: ${ formatCurrency({ amount: account.balance, currency: account.currency })})`: undefined;
    const openModal=()=> _setShowModal(true);
    const closeModal=()=> _setShowModal(false);

    useEffect(()=>{
        if( !user || !user?.team_id ) return;
        accountService.get({ page: 0, size: 10, team_id: user?.team_id })
        .then( response => _setAccounts(response.items))
    },[ user?.team_id ])

    return <>
    {/* Container */}
    <Card>
        <Card.Title 
            left={ props => <Icon size={ props.size } source={'wallet'} color={theme.colors.primary} /> }
            title={'Cuenta de Origen'}
            titleVariant='titleMedium'
            right={() => account && account != null ? <Button mode='text' onPress={onManageAccountPress} >Gestionar</Button>: null }/>
        <Card.Content>
            <TextInput
                mode='outlined'
                outlineColor={ theme.colors.primary }
                value={ accountText }
                right={<TextInput.Icon icon={'arrow-down'} onPress={ openModal }/>}
                readOnly={true}
                onPress={ openModal }/>
        </Card.Content>
    </Card>
    {/* Modal */}
    {
        showModal && <BottomSheet visible={showModal} onClose={ closeModal }>
            <View style={{ flex: 1, gap: 10 }}>
                <Text variant='titleMedium'>Selecciona una cuenta</Text>
                <View style={{backgroundColor: theme.colors.surface, borderRadius: 10 }}>
                    {
                        accounts.map(( value: Account, index: number, self: Account[])=> {
                            const isLast = (index + 1 ) === self.length;
                            const text = `(Saldo: ${ formatCurrency({ amount: value.balance, currency: value.currency })})`
                            return <View key={`account-item-${ value.id }`}>
                                <List.Item
                                    left={ props => <List.Icon {...props} icon={value.icon} color={value.color} /> }
                                    title={ props => <Text {...props} variant='titleMedium'>{value.name}</Text> }
                                    description={ props =><Text {...props} variant='bodySmall'>{text}</Text> }
                                    right={ props => <List.Icon {...props} icon={ value != account ? 'circle-outline': 'circle-slice-8'}  />  }
                                    onPress={()=> {
                                        setAccount(value);
                                        closeModal();
                                    }}/>
                                    
                                { !isLast && <Divider />}
                            </View>
                        })
                    }
                </View>
                <Button icon='close' onPress={()=> {setAccount(null); closeModal(); } }>
                    Remover Seleccion
                </Button>
            </View>
        </BottomSheet>
    }
    </>
}