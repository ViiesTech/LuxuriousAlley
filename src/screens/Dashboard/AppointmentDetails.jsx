import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { H4, H5, H6, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import Input from '../../components/Input';
import { Bag2, Location, Lock, Message, Sms, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';
import { TabWithoutBorders } from '../../components/Tab';
import { RFValue } from 'react-native-responsive-fontsize';

const { width, height } = Dimensions.get('window');
const AppointmentDetails = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <View>
                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                    <BackButton onPress={() => navigation.goBack()} />
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: width * 0.03, borderRadius: 100, borderColor: Color('gold'), borderWidth: 0.5 }}>
                        <Message size="25" color={Color('gold')} variant='Bold' />
                    </TouchableOpacity>
                </View>
                <Br space={0.02} />
                <H5 style={{color: Color('gold')}}>My Appointment</H5>
                <Br space={0.03} />
                <View style={{backgroundColor: Color('orderBackground'), paddingVertical: height * 0.03, paddingHorizontal: width * 0.02, borderRadius: 10, alignItems: 'center'}}>
                    <View style={{ position: 'relative' }}>
                        <Image source={{ uri: "https://paymentcloudinc.com/blog/wp-content/uploads/2021/08/product-ideas-to-sell.jpg" }} style={{ width: 120, height: 120, alignSelf: 'center', borderRadius: 10 }} />
                        <TouchableOpacity style={{ backgroundColor: Color('textColor'), position: 'absolute', borderRadius: 50, padding: 5, bottom: -15, right: -15 }}>
                            <Bag2 size="30" color={Color('gold')} variant='Bold' />
                        </TouchableOpacity>
                    </View>
                    <Br space={0.04} />
                    <H6>Hair extensions</H6>
                    <Br space={0.01} />
                    <Small>9:00 to 10:00 - Oct/25/23</Small>
                    <Br space={0.02} />
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
                        <Location
                            size="25"
                            color={Color('textColor')}
                        />
                        <Small>Street no 42 lorem ispum</Small>
                    </View>
                    <Small>Price - $45</Small>
                    <Br space={0.02} />
                    <Pera>Omnis iste</Pera>
                    <TouchableOpacity>
                        <Small style={{ textDecorationLine: 'underline' }}>View Service page</Small>
                    </TouchableOpacity>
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
            <Br space={0.04} />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('RateExperience')}>Write Review</Button>
        </Background>
    )
}

export default AppointmentDetails;