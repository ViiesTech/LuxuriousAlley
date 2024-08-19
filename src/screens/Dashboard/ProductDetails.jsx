import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, ImageBackground, ScrollView, TouchableOpacity, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton, Button, ButtonOutline } from '../../components/Button';
import { H4, H5, H6, Pera, Small, XSmall, XXSmall } from '../../components/Text';
import { Add, AddCircle, CalendarTick, Call, Gps, Location, LocationDiscover, LocationTick, Message, Profile2User, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';

const { width, height } = Dimensions.get('window');
const ProductDetails = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.015} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.015} />
            <View>
                <Br space={0.03} />
                <Image 
                    source={{ uri: "https://d5ik1gor6xydq.cloudfront.net/sellers/18005/17071815172748477.webp" }}
                    style={{
                        width: width * 0.9,
                        height: height * 0.45,
                        borderWidth: 1,
                        borderColor: Color('gold'),
                        borderRadius: 20,
                    }}
                />
                <Br space={0.02} />
                <H6 style={{color: Color('gold')}}>Deep Mask Conditioner</H6>
                <View style={{flexDirection: 'row'}}>
                    <Small>$24.00 </Small>
                    <Small style={{color: Color('lightText')}}>(34 available)</Small>
                </View>
                <Br space={0.03} />
                <View style={{flexDirection: 'row', gap: 5}}>
                    <Image source={require('../../../assets/star.png')} style={{borderRadius: 10, width: 20, height: 20}} resizeMode='contain' />
                    <Image source={require('../../../assets/star.png')} style={{borderRadius: 10, width: 20, height: 20}} resizeMode='contain' />
                    <Image source={require('../../../assets/star.png')} style={{borderRadius: 10, width: 20, height: 20}} resizeMode='contain' />
                    <Image source={require('../../../assets/star.png')} style={{borderRadius: 10, width: 20, height: 20}} resizeMode='contain' />
                    <Image source={require('../../../assets/star.png')} style={{borderRadius: 10, width: 20, height: 20}} resizeMode='contain' />
                </View>
                <Br space={0.03} />
                <View style={{flexDirection: 'row', gap: 5}}>
                    <Pera style={{color: Color('gold'), fontFamily: 'Lora-Regular'}}>Color: </Pera>
                    <View style={{flexDirection: 'row', flex: 1, gap: 5}}>
                        
                        <View style={{alignItems: 'center', gap: 2, flex: 1}}>
                            <View style={{width: 20, height: 20, backgroundColor: 'red', borderRadius: 50}}></View>
                            <XXSmall>#000000</XXSmall>
                        </View>

                        <View style={{alignItems: 'center', gap: 2, flex: 1}}>
                            <View style={{width: 20, height: 20, backgroundColor: 'yellow', borderRadius: 50}}></View>
                            <XXSmall>#000000</XXSmall>
                        </View>

                        <View style={{alignItems: 'center', gap: 2, flex: 1}}>
                            <View style={{width: 20, height: 20, backgroundColor: 'blue', borderRadius: 50}}></View>
                            <XXSmall>#000000</XXSmall>
                        </View>

                        <View style={{alignItems: 'center', gap: 2, flex: 1}}>
                            <View style={{width: 20, height: 20, backgroundColor: 'green', borderRadius: 50}}></View>
                            <XXSmall>#000000</XXSmall>
                        </View>

                        <View style={{alignItems: 'center', gap: 2, flex: 1}}>
                            <View style={{width: 20, height: 20, backgroundColor: 'pink', borderRadius: 50}}></View>
                            <XXSmall>#000000</XXSmall>
                        </View>

                    </View>
                </View>
                <Br space={0.03} />
                <Pera style={{color: Color('gold'), fontFamily: 'Lora-Regular'}}>Size</Pera>
                <Br space={0.01} />
                <View style={{flexDirection: 'row', flex: 1, gap: 10}}>
                    <Small style={{flex: 1}}>Small</Small>
                    <Small style={{flex: 1}}>Medium</Small>
                    <Small style={{flex: 1}}>Large</Small>
                </View>
                <Br space={0.03} />
                <Pera style={{color: Color('gold'), fontFamily: 'Lora-Regular'}}>Description</Pera>
                <Br space={0.01} />
                <Small style={{textAlign: 'justify'}}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                </Small>
                <Br space={0.03} />
                <Pera style={{color: Color('gold'), fontFamily: 'Lora-Regular'}}>Reviews</Pera>
                <Br space={0.02} />
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                    <Image source={{ uri: "https://wac-cdn.atlassian.com/dam/jcr:ba03a215-2f45-40f5-8540-b2015223c918/Max-R_Headshot%20(1).jpg?cdnVersion=2152" }} style={{borderRadius: 50, width: 40, height: 40}} />
                    <View>
                        <Small>John doe</Small>
                        <View style={{ flexDirection: 'row', gap: 5 }}>
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                        </View>
                    </View>
                </View>
                <Br space={0.02} />
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                    <Image source={{ uri: "https://wac-cdn.atlassian.com/dam/jcr:ba03a215-2f45-40f5-8540-b2015223c918/Max-R_Headshot%20(1).jpg?cdnVersion=2152" }} style={{borderRadius: 50, width: 40, height: 40}} />
                    <View>
                        <Small>John doe</Small>
                        <View style={{ flexDirection: 'row', gap: 5 }}>
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                        </View>
                    </View>
                </View>
                <Br space={0.02} />
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                    <Image source={{ uri: "https://wac-cdn.atlassian.com/dam/jcr:ba03a215-2f45-40f5-8540-b2015223c918/Max-R_Headshot%20(1).jpg?cdnVersion=2152" }} style={{borderRadius: 50, width: 40, height: 40}} />
                    <View>
                        <Small>John doe</Small>
                        <View style={{ flexDirection: 'row', gap: 5 }}>
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                            <Image source={require('../../../assets/star.png')} style={{ borderRadius: 10, width: 10, height: 10 }} resizeMode='contain' />
                        </View>
                    </View>
                </View>
                <Br space={0.04} />
                <View style={{flexDirection: 'row', gap: 15}}>
                    <TouchableOpacity onPress={() => navigation.navigate('Booking')} style={{ padding: width * 0.03, borderRadius: 100, borderColor: Color('gold'), borderWidth: 0.5 }}>
                        <Message size="20" color={Color('gold')} variant='Bold' />
                    </TouchableOpacity>
                    <ButtonOutline fontSize={12} style={{flex: 1, alignSelf: 'center'}} onPress={() => navigation.navigate('Booking')}>Add to cart</ButtonOutline>
                    <Button fontSize={12} background={require('../../../assets/btn-sm.png')} style={{flex: 1, alignSelf: 'center'}} onPress={() => navigation.navigate('Booking')}>buy NOW</Button>
                </View>
                <Br space={0.03} />
            </View>
        </Background>
    )
}

export default ProductDetails;