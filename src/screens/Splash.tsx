import React from 'react';
import { Dimensions, ImageBackground, StyleSheet, View } from 'react-native';
import { H2, Small } from '../components/Text';
import { Button } from '../components/Button';
import Br from '../components/Br';

const { height, width } = Dimensions.get('window');
const Splash = ({ navigation }: { navigation: any }) => {
    return (
        <ImageBackground
            source={require('../../assets/splash.png')}
            style={styles.splash}
        >
            <View style={{width: width * 0.7}}>
                <H2>Let your style,</H2>
                <H2>Speak for itself</H2>
                <Br space={0.02} />
                <Small>Let's make your hair attractive</Small>
                <Br space={0.06} />
                <Button onPress={() => navigation.replace('Login')}>Get Started</Button>
            </View>
        </ImageBackground>
    )
}

export default Splash;

const styles = StyleSheet.create({
    splash: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: height * 0.05
    }
});