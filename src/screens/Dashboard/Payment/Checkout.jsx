import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, Image, ImageBackground, ScrollView, TouchableOpacity, View } from 'react-native';
import Br from '../../../components/Br';
import { BackButton, Button, ButtonOutline } from '../../../components/Button';
import { H4, H6, Pera, Small } from '../../../components/Text';
import { Add, CalendarTick, Card, Minus } from 'iconsax-react-native';
import { Color } from '../../../utils/Colors';
import Dropdown from '../../../components/Dropdown';

const { width, height } = Dimensions.get('window');
const Checkout = ({ navigation }) => {
    const CartItem = ({ image }) => {
        return (
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Small style={{flex: 1}} numberOfLines={1}>Deep mask</Small>
                <Small style={{flex: 1, textAlign: 'right', color: Color('gold')}}>$45.00</Small>
            </View>
        )
    }
    const PaymentCard = () => {
        return (
            <ImageBackground 
            source={require('../../../../assets/payment-card.png')}
            resizeMode='stretch'
            style={{
                paddingVertical: height * 0.03, 
                paddingHorizontal: width * 0.08,
                borderRadius: 20,
            }}>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <H6 style={{fontFamily: "Poppins-Regular"}}>Sara H.</H6>
                    <Image source={require('../../../../assets/payment-master-icon.png')} style={{width: width * 0.1}} resizeMode='contain' />
                </View>
                <Br space={0.02} />
                <Image source={require('../../../../assets/payment-card-scratch.png')} style={{width: width * 0.1}} resizeMode='contain' />
                <Br space={0.02} />
                <H6 style={{fontFamily: "Poppins-Regular"}}>1234 5678 9101 2345</H6>
                <Pera style={{fontFamily: "Poppins-Regular", opacity: 0.5}}>12/24</Pera>
            </ImageBackground>
        )
    }
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                <BackButton onPress={() => navigation.goBack()} />
                <H4>Checkout</H4>
            </View>
            <Br space={0.06} />
            <PaymentCard />
            <Br space={0.02} />
            <Dropdown
                defaultStyle
                data={[{ value: 'abc', label: 'abc' }]}
                selectedValue={'Select Gender'}
                onValueChange={(value) => console.log(value)}
                style={{ marginBottom: height * 0.02 }}
                icon={<Card size="25" color={Color('inputPlaceholder')} />}
            />
            <ButtonOutline onPress={() => navigation.navigate('AddCard')}>ADD NEW CARD</ButtonOutline>
            <Br space={0.05} />
            <View style={{flexDirection: 'row', justifyContent: 'space-between', opacity: 0.5}}>
                <Small>Products</Small>
                <Small>Amount</Small>
            </View>
            <Br space={0.01} />
            <View style={{borderColor: Color('gold_50'), borderWidth: 1}}></View>
            <Br space={0.02} />
            <CartItem 
                image="https://flyingcart.pk/cdn/shop/files/MeclayLondonAntiDandruffConditioner_1_65dc0efe-91dc-4dc2-8284-712172b3ffac.jpg?v=1705314478&width=1946"
            />
            <Br space={0.005} />
            <CartItem 
                image="https://flyingcart.pk/cdn/shop/files/MeclayLondonAntiDandruffConditioner_1_65dc0efe-91dc-4dc2-8284-712172b3ffac.jpg?v=1705314478&width=1946"
            />
            <Br space={0.005} />
            <CartItem 
                image="https://flyingcart.pk/cdn/shop/files/MeclayLondonAntiDandruffConditioner_1_65dc0efe-91dc-4dc2-8284-712172b3ffac.jpg?v=1705314478&width=1946"
            />
            <Br space={0.005} />
            <CartItem 
                image="https://flyingcart.pk/cdn/shop/files/MeclayLondonAntiDandruffConditioner_1_65dc0efe-91dc-4dc2-8284-712172b3ffac.jpg?v=1705314478&width=1946"
            />
            <Br space={0.005} />
            <CartItem 
                image="https://flyingcart.pk/cdn/shop/files/MeclayLondonAntiDandruffConditioner_1_65dc0efe-91dc-4dc2-8284-712172b3ffac.jpg?v=1705314478&width=1946"
            />
            <Br space={0.02} />
            <View style={{borderColor: Color('gold_50'), borderWidth: 1}}></View>
            <Br space={0.02} />
            <Small>Payment Summary</Small>
            <Br space={0.005} />
            <ImageBackground resizeMode='stretch' source={require('../../../../assets/payment-summery.png')} style={{borderRadius: 20, paddingHorizontal: width * 0.04, paddingVertical: height * 0.03}}>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Small>Sub Total</Small>
                    <Small>$75.00</Small>
                </View>
                
                <Br space={0.02} />
                <View style={{borderColor: Color('gold_50'), borderWidth: 1}}></View>
                <Br space={0.02} />
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Small>Sales tax</Small>
                    <Small>$10.00</Small>
                </View>
                <Br space={0.02} />
                <View style={{borderColor: Color('gold_50'), borderWidth: 1}}></View>

                <Br space={0.02} />
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Small>Delivery</Small>
                    <Small>$10.00</Small>
                </View>
                <Br space={0.02} />
                <View style={{borderColor: Color('gold_50'), borderWidth: 1}}></View>
                <Br space={0.02} />
                
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Small>Total</Small>
                    <Small style={{color: Color('gold')}}>$75.00</Small>
                </View>
            </ImageBackground>
            <Br space={0.03} />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('CongratsOrder')}>Pay Now</Button>
            <Br space={0.03} />
        </Background>
    )
}

export default Checkout;