import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, Image, ImageBackground, ScrollView, TouchableOpacity, View } from 'react-native';
import Br from '../../../components/Br';
import { BackButton, Button } from '../../../components/Button';
import { H4, Pera, Small } from '../../../components/Text';
import { Add, Calculator, Calendar, CalendarTick, Card, Minus, User } from 'iconsax-react-native';
import { Color } from '../../../utils/Colors';
import Input from '../../../components/Input';

const { width, height } = Dimensions.get('window');
const AddCard = ({ navigation }) => {
    const [paymentMethod, setPaymentMethod] = useState();
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                <BackButton onPress={() => navigation.goBack()} />
                <H4>Add Card</H4>
            </View>
            <Br space={0.03} />
            <View style={{flexDirection: 'row'}}>
                <View style={[{flex: 1, borderWidth: 1, borderRadius: 10, borderColor: Color('transparent')}, paymentMethod === 1 ? {borderColor: Color('gold')} : {}]}>
                    <TouchableOpacity onPress={() => setPaymentMethod(1)} style={{padding: 10}}>
                        <Image style={{flex: 1}} source={require('../../../../assets/payment-method/v.png')} />
                    </TouchableOpacity>
                </View>
                <View style={[{flex: 1, borderWidth: 1, borderRadius: 10, borderColor: Color('transparent')}, paymentMethod === 2 ? {borderColor: Color('gold')} : {}]}>
                    <TouchableOpacity onPress={() => setPaymentMethod(2)} style={{padding: 10}}>
                        <Image style={{flex: 1}} source={require('../../../../assets/payment-method/Untitled-2.png')} />
                    </TouchableOpacity>
                </View>
                <View style={[{flex: 1, borderWidth: 1, borderRadius: 10, borderColor: Color('transparent')}, paymentMethod === 3 ? {borderColor: Color('gold')} : {}]}>
                    <TouchableOpacity onPress={() => setPaymentMethod(3)} style={{padding: 10}}>
                        <Image style={{flex: 1}} source={require('../../../../assets/payment-method/m.png')} />
                    </TouchableOpacity>
                </View>
            </View>
            <Br space={0.03} />
            <Input
                value={''}
                color={Color('inputColor')}
                icon={<Card size="25" color={Color('inputPlaceholder')} />}
                placeholder='Card Number'
                placeholderColor={Color('inputPlaceholder')}
                style={{ marginBottom: height * 0.02 }}
                onChange={(emailAddress) => alert(emailAddress)}
            />
            <Input
                value={''}
                color={Color('inputColor')}
                icon={<User size="25" color={Color('inputPlaceholder')} />}
                placeholder='Cardholder Name'
                placeholderColor={Color('inputPlaceholder')}
                style={{ marginBottom: height * 0.02 }}
                onChange={(emailAddress) => alert(emailAddress)}
            />
            <Input
                value={''}
                color={Color('inputColor')}
                icon={<Calendar size="25" color={Color('inputPlaceholder')} />}
                placeholder='Valid Till'
                placeholderColor={Color('inputPlaceholder')}
                style={{ marginBottom: height * 0.02 }}
                onChange={(emailAddress) => alert(emailAddress)}
            />
            <Input
                value={''}
                color={Color('inputColor')}
                icon={<Calculator size="25" color={Color('inputPlaceholder')} />}
                placeholder='CVV'
                placeholderColor={Color('inputPlaceholder')}
                style={{ marginBottom: height * 0.04 }}
                onChange={(emailAddress) => alert(emailAddress)}
            />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('Checkout')}>Save Card</Button>
        </Background>
    )
}

export default AddCard;