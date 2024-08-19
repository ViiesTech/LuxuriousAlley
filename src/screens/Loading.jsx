import React from 'react';
import { ActivityIndicator, ImageBackground, Platform } from 'react-native';
import { Color } from '../utils/Colors';
// import { Color } from '../utils/Colors';

const Loading = () => {
    return (
        <ImageBackground source={require('../../assets/background.png')} style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <ActivityIndicator size={Platform.OS === 'ios' ? 'large' : 70} color={Color('gold')} />
        </ImageBackground>
    )
}

export default Loading;