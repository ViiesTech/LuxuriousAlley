import React from 'react';
import Background from '../../utils/Background';
import { Alert, Dimensions, TouchableOpacity, View } from 'react-native';
import { H3, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import { ArrowRotateLeft } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';
import OTPInput from '../../utils/OTPInput';

const { width, height } = Dimensions.get('window');
const EmailConfirmation = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.03} />
            <View style={{flex: 1, height: height * 0.75}}>
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <View>
                        <H3>Confirmation</H3>
                        <Br space={0.01} />
                        <Pera>Enter 4 digit code we sent to your email</Pera>
                    </View>
                </View>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <View style={{width: width * 0.7}}>
                        <Pera style={{ textAlign: 'center' }}>Enter code</Pera>
                        <KeyboardView>
                            <OTPInput inputs={4} onComplete={(enteredOTP) => Alert.alert("Entered OTP", enteredOTP)} />
                        </KeyboardView>
                    </View>
                </View>
                <Br space={0.05} />
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <TouchableOpacity>
                        <ArrowRotateLeft size="30" color={Color('gold')} style={{ alignSelf: 'center' }} />
                        <Small style={{ marginTop: height * 0.01, textAlign: 'center', color: Color('gold') }}>Resend code</Small>
                    </TouchableOpacity>
                </View>
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <View>
                        <Button style={{ width: width * 0.8, alignSelf: 'center' }} onPress={() => navigation.navigate('CreateProfile')}>Continue</Button>
                    </View>
                </View>
            </View>
        </Background>
    )
}

export default EmailConfirmation;