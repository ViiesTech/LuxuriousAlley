import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, ImageBackground, ScrollView, TouchableOpacity, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton, Button, ButtonOutline } from '../../components/Button';
import { H4, H5, H6, Pera, Small, XSmall } from '../../components/Text';
import Categories from '../../components/Categories';
import Heading from '../../components/Heading';
import Card from '../../components/Card';
import { Add, AddCircle, CalendarTick, Call, Gps, Location, LocationDiscover, LocationTick, Message, Profile2User, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import Tab from '../../components/Tab';
import Input from '../../components/Input';
import KeyboardView from '../../utils/KeyboardView';
import CheckBox from '@react-native-community/checkbox';

const { width, height } = Dimensions.get('window');
const Stylist = ({ navigation }) => {
    const [ showGeneral, setShowGeneral ] = useState(true);
    return (
        <Background>
            <Br space={0.015} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.015} />
            <View>
                <Br space={0.03} />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                    <ImageBackground
                        source={{ uri: "https://d5ik1gor6xydq.cloudfront.net/sellers/18005/17071815172748477.webp" }}
                        style={{
                            width: height * 0.2,
                            height: height * 0.2,
                            overflow: 'hidden',
                            borderWidth: 1,
                            borderColor: Color('gold'),
                            borderRadius: 20,
                            position: 'relative'
                        }}>
                        <TouchableOpacity onPress={() => onPress()} style={{ position: 'absolute', bottom: 7, right: 10, backgroundColor: Color('otpInputBackground'), borderRadius: 100, padding: 5 }}>
                            <AddCircle size="20" color={Color('textColor')} />
                        </TouchableOpacity>
                    </ImageBackground>
                    <View style={{flex: 1, flexDirection: 'row'}}>
                        <View style={{flex: 2}}>
                            <H5 numberOfLines={1}>Sarah J.</H5>
                            <Small numberOfLines={1} >1609 Oak, St.(2km)</Small>
                            <View style={{flexDirection: 'row', gap: 5, marginTop: height * 0.01}}>
                                <Image source={require('../../../assets/bag.png')} style={{borderRadius: 10, width: height * 0.04, height: height * 0.04}} />
                                <Image source={require('../../../assets/bag2.png')} style={{borderRadius: 10, width: height * 0.04, height: height * 0.04}} />
                            </View>
                        </View>
                        <Image source={require('../../../assets/explore.png')} style={{borderRadius: 10, flex: 1}} resizeMode='contain' />
                    </View>
                </View>
                <Br space={0.03} />
                <TouchableOpacity onPress={() => navigation.navigate('Reviews')} style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Color('gold'), paddingVertical: height * 0.01, paddingHorizontal: width * 0.04, borderRadius: 20}}>
                    <View>
                        <Pera style={{fontFamily: 'Poppins-Regular'}}>Customer reviews</Pera>
                        <Small style={{fontFamily: 'Poppins-Regular'}}>152 customer rating</Small>
                    </View>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10}}>
                        <View>
                            <Small style={{fontFamily: 'Poppins-Regular', textAlign: 'right'}}>4.5 Rating</Small>
                            <Small style={{fontFamily: 'Poppins-Regular', textAlign: 'right'}}>out of 5</Small>
                        </View>
                        <Image source={require('../../../assets/card-ratings.png')} style={{borderRadius: 10, width: height * 0.07, height: height * 0.07}} />
                    </View>
                </TouchableOpacity>
                <Br space={0.03} />
                <Tab
                    tab1="Services"
                    tab2="Products"
                    activeFirstTab={showGeneral}
                    setTab={setShowGeneral}
                />
                <Br space={0.03} />
                <H6 style={{fontFamily: 'Poppins-Regular'}}>About Omnis iste</H6>
                <Br space={0.005} />
                <Small style={{fontFamily: 'Poppins-Regular'}}>
                    Sure, I can help with that! To create a personalized webpage for you, I'll need a bit of information. Here are three questions to get started:
                </Small>
                <Br space={0.02} />
                <View style={{borderRadius: 20, paddingVertical: height * 0.02, paddingHorizontal: width * 0.05, backgroundColor: Color('gold')}}>
                    <H6 style={{fontFamily: 'Poppins-Regular'}}>Services</H6>
                    <View style={{
                        borderTopColor: Color('lightText'), 
                        borderTopWidth: 1,
                        borderBottomColor: Color('lightText'), 
                        borderBottomWidth: 1,
                        paddingVertical: height * 0.01,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    }}>
                        <View>
                            <Pera numberOfLines={1} style={{fontFamily: 'Poppins-Regular'}}>Hair Style</Pera>
                            <Small style={{fontFamily: 'Poppins-Regular'}}>$45</Small>
                        </View>
                        <View style={{backgroundColor: Color('serviceCheckbox'), padding: 3, borderRadius: 20}}>
                            <CheckBox
                                style={{ borderRadius: 10 }}
                                disabled={false}
                                value={true}
                                onValueChange={(event) => console.log(event)}
                                tintColor={Color('textColor')}
                                tintColors={{ true: Color('textColor'), false: Color('textColor') }}
                            />
                        </View>
                    </View>
                    <View style={{
                        borderTopColor: Color('lightText'), 
                        borderTopWidth: 1,
                        borderBottomColor: Color('lightText'), 
                        borderBottomWidth: 1,
                        paddingVertical: height * 0.01,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    }}>
                        <View>
                            <Small style={{fontFamily: 'Poppins-Regular'}}>Hair Style</Small>
                            <Small style={{fontFamily: 'Poppins-Regular'}}>$45</Small>
                        </View>
                        <View style={{backgroundColor: Color('serviceCheckbox'), padding: 3, borderRadius: 20}}>
                            <CheckBox
                                style={{ borderRadius: 10 }}
                                disabled={false}
                                value={false}
                                onValueChange={(event) => console.log(event)}
                                tintColor={Color('textColor')}
                                tintColors={{ true: Color('textColor'), false: Color('textColor') }}
                            />
                        </View>
                    </View>
                    <View style={{
                        borderTopColor: Color('lightText'), 
                        borderTopWidth: 1,
                        borderBottomColor: Color('lightText'), 
                        borderBottomWidth: 1,
                        paddingVertical: height * 0.01,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    }}>
                        <View>
                            <Small style={{fontFamily: 'Poppins-Regular'}}>Hair Style</Small>
                            <Small style={{fontFamily: 'Poppins-Regular'}}>$45</Small>
                        </View>
                        <View style={{backgroundColor: Color('serviceCheckbox'), padding: 3, borderRadius: 20}}>
                            <CheckBox
                                style={{ borderRadius: 10 }}
                                disabled={false}
                                value={false}
                                onValueChange={(event) => console.log(event)}
                                tintColor={Color('textColor')}
                                tintColors={{ true: Color('textColor'), false: Color('textColor') }}
                            />
                        </View>
                    </View>
                </View>
                <Br space={0.02} />
                <View style={{flexDirection: 'row', gap: 15}}>
                    <ButtonOutline style={{flex: 1, alignSelf: 'center'}} onPress={() => navigation.navigate('Booking')}>BOOK NOW</ButtonOutline>
                    <TouchableOpacity onPress={() => navigation.navigate('Booking')} style={{ padding: height * 0.02, borderRadius: 100, borderColor: Color('gold'), borderWidth: 0.5 }}>
                        <Message size="20" color={Color('gold')} variant='Bold' />
                    </TouchableOpacity>
                </View>
                <Br space={0.02} />
            </View>
        </Background>
    )
}

export default Stylist;