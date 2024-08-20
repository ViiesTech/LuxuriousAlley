import React from 'react';
import Background from '../../utils/Background';
import { Dimensions, Image, ImageBackground, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton } from '../../components/Button';
import { H4, H5, H6, Pera, Small, XSmall } from '../../components/Text';
import Categories from '../../components/Categories';
import { Color } from '../../utils/Colors';
import { Star1 } from 'iconsax-react-native';

const { width, height } = Dimensions.get('window');
const Reviews = ({ navigation }) => {
    const Review = () => {
        return (
            <View style={{ flexDirection: 'row', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015, paddingTop: height * 0.015 }}>
                <Image
                    source={require('../../../assets/user-for-temp.png')}
                    style={{ width: height * 0.06, height: height * 0.06, borderRadius: 100, borderColor: Color('userImageBorder'), borderWidth: 2 }}
                />
                <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Small style={{ color: Color("gold") }}>Nancy James</Small>
                        <Small style={{ color: Color("textColor_100") }}>12 Days ago</Small>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 3 }}>
                        <Star1
                            size="15"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="15"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="15"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="15"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="15"
                            color={Color('gold')}
                            variant='Bold'
                        />
                    </View>
                    <Br space={0.01} />
                    <XSmall style={{ textAlign: 'justify' }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</XSmall>
                </View>
            </View>
        )
    }
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                <BackButton onPress={() => navigation.goBack()} />
                <H4>Reviews</H4>
            </View>
            <Br space={0.04} />
            <View style={{flexDirection: 'row', gap: 20}}>
                <View>
                    <ImageBackground source={require('../../../assets/Ellipse.png')} resizeMode='contain' style={{padding: height * 0.02, alignItems: 'center', justifyContent: 'center'}}>
                        <H5 style={{color: Color('logoutText'), fontWeight: 'bold'}}>4.9</H5>
                    </ImageBackground>
                    <Br space={0.01} />
                    <Pera style={{textAlign: 'center'}}>320 Reviews</Pera>
                    <View style={{flexDirection: 'row', gap: 3}}>
                        <Star1
                            size="20"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="20"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="20"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="20"
                            color={Color('gold')}
                            variant='Bold'
                        />
                        <Star1
                            size="20"
                            color={Color('gold')}
                            variant='Bold'
                        />
                    </View>
                </View>
                <View style={{flex: 1}}>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1}}>
                        <Small style={{flex: 1}}>5 stars</Small>
                        <View style={{backgroundColor: Color('textColor'), flex: 2, height: height * 0.01, marginBottom: 3}}>
                            <View style={{backgroundColor: Color('gold'), height: height * 0.01, width: width * 0.2}}></View>
                        </View>
                        <Small>200</Small>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1}}>
                        <Small style={{flex: 1}}>4 stars</Small>
                        <View style={{backgroundColor: Color('textColor'), flex: 2, height: height * 0.01, marginBottom: 3}}>
                            <View style={{backgroundColor: Color('gold'), height: height * 0.01, width: width * 0.2}}></View>
                        </View>
                        <Small>200</Small>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1}}>
                        <Small style={{flex: 1}}>3 stars</Small>
                        <View style={{backgroundColor: Color('textColor'), flex: 2, height: height * 0.01, marginBottom: 3}}>
                            <View style={{backgroundColor: Color('gold'), height: height * 0.01, width: width * 0.2}}></View>
                        </View>
                        <Small>200</Small>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1}}>
                        <Small style={{flex: 1}}>2 stars</Small>
                        <View style={{backgroundColor: Color('textColor'), flex: 2, height: height * 0.01, marginBottom: 3}}>
                            <View style={{backgroundColor: Color('gold'), height: height * 0.01, width: width * 0.2}}></View>
                        </View>
                        <Small>200</Small>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1}}>
                        <Small style={{flex: 1}}>1 stars</Small>
                        <View style={{backgroundColor: Color('textColor'), flex: 2, height: height * 0.01, marginBottom: 3}}>
                            <View style={{backgroundColor: Color('gold'), height: height * 0.01, width: width * 0.2}}></View>
                        </View>
                        <Small>200</Small>
                    </View>
                </View>
            </View>
            <Br space={0.03} />
            <Review />
            <Review />
            <Review />
            <Review />
            <Review />
            <Review />
            <Br space={0.03} />
        </Background>
    )
}

export default Reviews;