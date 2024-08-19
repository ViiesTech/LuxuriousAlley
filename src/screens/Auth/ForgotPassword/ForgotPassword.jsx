import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { H4, Pera, Small } from '../../../components/Text';
import Br from '../../../components/Br';
import KeyboardView from '../../../utils/KeyboardView';
import Input from '../../../components/Input';
import { Lock, Sms, User } from 'iconsax-react-native';
import { Color } from '../../../utils/Colors';
import { BackButton, Button } from '../../../components/Button';

const { width, height } = Dimensions.get('window');
const ForgotPassword = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <Background>
            <Br space={0.03} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.05} />
            <View style={{ flex: 1, height: height * 0.67 }}>
                <View>
                    <H4>Enter Email</H4>
                    <Br space={0.03} />
                    <KeyboardView>
                        <Input
                            value={email}
                            color={Color('inputColor')}
                            icon={<Sms size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Enter email address'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(emailAddress) => setEmail(emailAddress)}
                        />
                        <Br space={0.03} />
                    </KeyboardView>
                </View>
            </View>
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('ForgotPassEmailConfirm')}>Continue</Button>
        </Background>
    )
}

export default ForgotPassword;