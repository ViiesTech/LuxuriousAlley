import React from 'react';
import Background from '../utils/Background';
import { Dimensions, Image, ImageBackground, TouchableOpacity, View } from 'react-native';
import Br from '../components/Br';
import { Add } from 'iconsax-react-native';
import { Color } from '../utils/Colors';
import { H5, H6 } from '../components/Text';

const { width, height } = Dimensions.get('window');
const Logout = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Add size="40" color={Color('gold')} style={{transform: [{rotate: '135deg'}]}} />
                </TouchableOpacity>
            </View>
            <View style={{flex: 1, height: height * 0.8, justifyContent: 'center'}}>
                <ImageBackground resizeMode='stretch' source={require('../../assets/logout-content.png')} style={{width: width * 0.9, padding: width * 0.1}}>
                    <H6 style={{textAlign: 'center', fontFamily: "Poppins-Regular", fontWeight: 'bold', color: Color('logoutText')}}>Are you sure you</H6>
                    <H6 style={{textAlign: 'center', fontFamily: "Poppins-Regular", fontWeight: 'bold', color: Color('logoutText')}}>want to logout</H6>
                </ImageBackground>
                <Br space={0.015} />
                <TouchableOpacity onPress={() => navigation.replace('Login')}>
                    <Image resizeMode='contain' source={require('../../assets/logout-button.png')} style={{width: width * 0.2, alignSelf: 'flex-end'}} />
                </TouchableOpacity>
            </View>
        </Background>
    )
}

export default Logout;