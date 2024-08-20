import React from 'react';
import Background from '../../utils/Background';
import { Dimensions, Image, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton } from '../../components/Button';
import { H4 } from '../../components/Text';
import Categories from '../../components/Categories';

const { width, height } = Dimensions.get('window');
const Nearby = ({ navigation }) => {
    return (
        <>
            <Background>
                <Br space={0.03} />
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                    <BackButton onPress={() => navigation.goBack()} />
                    <H4>Nearby</H4>
                </View>
                <Br space={0.04} />
                <Categories activeCard={2} />
                <Br space={0.02} />
            </Background>
            <Image source={require('../../../assets/map.png')} resizeMode='contain' style={{width: width, height: height * 0.64, position: 'absolute', left: 0, bottom: 0}} />
        </>
    )
}

export default Nearby;