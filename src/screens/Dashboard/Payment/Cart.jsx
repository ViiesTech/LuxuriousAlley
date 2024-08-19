import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, Image, ImageBackground, ScrollView, TouchableOpacity, View } from 'react-native';
import Br from '../../../components/Br';
import { BackButton, Button } from '../../../components/Button';
import { H4, Pera, Small } from '../../../components/Text';
import { Add, CalendarTick, Minus } from 'iconsax-react-native';
import { Color } from '../../../utils/Colors';

const { width, height } = Dimensions.get('window');
const Cart = ({ navigation }) => {
    const CartItem = ({ image }) => {
        return (
            <ImageBackground resizeMode='stretch' source={require('../../../../assets/cart-item.png')} style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 20, padding: 5, paddingRight: 15}}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1}}>
                    <Image style={{width: 60, height: 60, borderRadius: 10}} source={{uri: image}} />
                    <View>
                        <Small style={{fontWeight: 'bold'}} numberOfLines={1}>Deep mask</Small>
                        <Small>$45.00</Small>
                    </View>
                </View>
                <View style={{flexDirection: 'row', gap: 5, flex: 2, justifyContent: 'flex-end'}}>
                    <TouchableOpacity style={{borderRadius: 100, padding: 5, borderColor: Color('gold_50'), borderWidth: 1}}>
                        <Minus size="20" color={Color('gold')} />
                    </TouchableOpacity>
                    <View style={{borderRadius: 100, width: 33, alignItems: 'center', justifyContent: 'center', height: 33, padding: 5, borderColor: Color('gold'), borderWidth: 1}}>
                        <Small>1</Small>
                    </View>
                    <TouchableOpacity style={{borderRadius: 100, padding: 5, borderColor: Color('gold_50'), borderWidth: 1}}>
                        <Add size="20" color={Color('gold')} />
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        )
    }
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                <BackButton onPress={() => navigation.goBack()} />
                <H4>Cart</H4>
            </View>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', opacity: 0.5}}>
                <Small style={{flex: 2}}>Products</Small>
                <Small style={{flex: 1, textAlign: 'center'}}>Quantity</Small>
            </View>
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
            <Br space={0.03} />
            <Small>Payment Summary</Small>
            <Br space={0.01} />
            <ImageBackground resizeMode='stretch' source={require('../../../../assets/cart-item.png')} style={{borderRadius: 20, paddingHorizontal: width * 0.04, paddingVertical: height * 0.03}}>
                <View style={{borderColor: Color('gold_50'), borderWidth: 1}}></View>
                <Br space={0.01} />
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Small>Total</Small>
                    <Small style={{color: Color('gold')}}>$75.00</Small>
                </View>
            </ImageBackground>
            <Br space={0.03} />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('Checkout')}>Checkout</Button>
            <Br space={0.03} />
        </Background>
    )
}

export default Cart;