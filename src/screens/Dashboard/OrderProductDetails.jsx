import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { H4, H5, H6, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import Input from '../../components/Input';
import { Bag2, Lock, Message, Sms, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';
import { TabWithoutBorders } from '../../components/Tab';
import { RFValue } from 'react-native-responsive-fontsize';

const { width, height } = Dimensions.get('window');
const OrderProductDetails = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <View>
                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                    <BackButton onPress={() => navigation.goBack()} />
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: width * 0.03, borderRadius: 100, borderColor: Color('gold'), borderWidth: 0.5 }}>
                        <Message size="20" color={Color('gold')} variant='Bold' />
                    </TouchableOpacity>
                </View>
                <Br space={0.03} />
                <H5 style={{color: Color('gold')}}>My Products</H5>
                <Br space={0.03} />
                <View style={{backgroundColor: Color('orderBackground'), paddingVertical: height * 0.03, paddingHorizontal: width * 0.02, borderRadius: 10, alignItems: 'center'}}>
                    <View style={{ position: 'relative' }}>
                        <Image source={{ uri: "https://paymentcloudinc.com/blog/wp-content/uploads/2021/08/product-ideas-to-sell.jpg" }} style={{ width: height * 0.2, height: height * 0.2, alignSelf: 'center', borderRadius: 10 }} />
                        <TouchableOpacity style={{ backgroundColor: Color('textColor'), position: 'absolute', borderRadius: 50, padding: 5, bottom: -15, right: -15 }}>
                            <Bag2 size="30" color={Color('gold')} variant='Bold' />
                        </TouchableOpacity>
                    </View>
                    <Br space={0.04} />
                    <H6>Hair extensions</H6>
                    <Br space={0.01} />
                    <TouchableOpacity>
                        <Small style={{ textDecorationLine: 'underline' }}>View Detail page</Small>
                    </TouchableOpacity>
                    <Small>Price - $45</Small>
                    <Br space={0.02} />
                    <Pera>Omnis iste</Pera>
                    <Br space={0.05} />
                    {/* ongoing */}
                    <View style={{borderRadius: 30, paddingVertical: height * 0.005, paddingHorizontal: width * 0.05, borderWidth: 1, borderColor: Color('gold')}}>
                        <Small style={{color: Color('gold')}}>Ongoing</Small>
                    </View>
                    {/* delivered */}
                    {/* <View style={{borderRadius: 30, paddingVertical: height * 0.005, paddingHorizontal: width * 0.05, borderWidth: 1, borderColor: Color('gold'), backgroundColor: Color('gold')}}>
                        <Small style={{color: Color('logoutText')}}>Delivered</Small>
                    </View> */}
                </View>
            </View>
            <Br space={0.03} />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('RateExperience')}>Write Review</Button>
        </Background>
    )
}

export default OrderProductDetails;