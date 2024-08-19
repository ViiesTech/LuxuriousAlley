import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, Image, TouchableOpacity, View } from 'react-native';
import { H3, H4, Pera, Small } from '../../../components/Text';
import Br from '../../../components/Br';
import { Add } from 'iconsax-react-native';
import { Color } from '../../../utils/Colors';
const { width, height } = Dimensions.get('window');
const Appointment = ({ navigation }) => {
    return (
        <Background>
            <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
                <TouchableOpacity onPress={() => console.log('')}>
                    <Add size="35" color={Color('gold')} style={{transform: [{rotate: '135deg'}]}} />
                </TouchableOpacity>
            </View>
            <View style={{ flex: 1, height: height * 0.85, justifyContent: 'center' }}>
                <View style={{
                    width: width * 0.9, 
                    alignSelf: 'center', 
                    borderRadius: 20, 
                    backgroundColor: Color('gold'), 
                    paddingVertical: height * 0.02, 
                    paddingHorizontal: width * 0.02}}
                >
                    <Image source={require('../../../../assets/check.png')} style={{width: 60, height: 60, alignSelf: 'center'}} />
                    <Br space={0.02} />
                    <H4 style={{ fontFamily: 'Poppins-ExtraBold', textAlign: 'center' }}>Congrats!</H4>
                    <Pera style={{ fontFamily: 'Poppins-Regular', textAlign: 'center' }}>Your Appointment Has</Pera>
                    <Pera style={{ fontFamily: 'Poppins-Regular', textAlign: 'center' }}>Been Placed!</Pera>
                    <Br space={0.02} />
                    <Small style={{ fontFamily: 'Poppins-Regular', textAlign: 'center' }}>#id 45647897</Small>
                    <Small style={{ fontFamily: 'Poppins-Regular', textAlign: 'center' }}>3:22PM - July/30/24</Small>
                </View>
            </View>
        </Background>
    )
}

export default Appointment;