import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { H4, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import Input from '../../components/Input';
import { Lock, Sms, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';

const { width, height } = Dimensions.get('window');
const Signup = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <Background>
            <Br space={0.03} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.03} />
            <View style={{ height: height * 0.74, justifyContent: 'center' }}>
                <View>
                    <H4>Enter Your Details Below</H4>
                    <Br space={0.01} />
                    <Pera>Let's make your hair attractive</Pera>
                    <Br space={0.03} />
                    <Input
                        value={email}
                        color={Color('inputColor')}
                        icon={<User size="25" color={Color('inputPlaceholder')} />}
                        placeholder='Enter Full Name'
                        placeholderColor={Color('inputPlaceholder')}
                        style={{ marginBottom: height * 0.02 }}
                        onChange={(emailAddress) => setEmail(emailAddress)}
                    />
                    <Input
                        value={email}
                        color={Color('inputColor')}
                        icon={<Sms size="25" color={Color('inputPlaceholder')} />}
                        placeholder='Enter email address'
                        placeholderColor={Color('inputPlaceholder')}
                        style={{ marginBottom: height * 0.02 }}
                        onChange={(emailAddress) => setEmail(emailAddress)}
                    />
                    <Input
                        value={password}
                        color={Color('inputColor')}
                        icon={<Lock size="25" color={Color('inputPlaceholder')} />}
                        placeholder='Password'
                        placeholderColor={Color('inputPlaceholder')}
                        style={{ marginBottom: height * 0.02 }}
                        onChange={(userPassword) => setPassword(userPassword)}
                    />
                    <Input
                        value={password}
                        color={Color('inputColor')}
                        icon={<Lock size="25" color={Color('inputPlaceholder')} />}
                        placeholder='Re-enter password'
                        placeholderColor={Color('inputPlaceholder')}
                        style={{ marginBottom: height * 0.02 }}
                        onChange={(userPassword) => setPassword(userPassword)}
                    />
                    <Br space={0.03} />
                    <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('EmailConfirmation')}>Continue</Button>
                </View>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'center', gap: 5}}>
                <Small>Already have an account?</Small>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Small style={{color: Color('gold_100')}}>Login</Small>
                </TouchableOpacity>
            </View>
        </Background>
    )
}

export default Signup;