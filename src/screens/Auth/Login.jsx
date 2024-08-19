import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { H3, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import Input from '../../components/Input';
import { Lock, Sms } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { Button } from '../../components/Button';

const { width, height } = Dimensions.get('window');
const Login = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <Background>
            <View style={{ height: height * 0.85, justifyContent: 'center' }}>
                <View>
                    <H3>Welcome Back</H3>
                    <Br space={0.01} />
                    <Pera>Let's make your hair attractive</Pera>
                    <Br space={0.03} />
                    <Input
                        value={email}
                        color={Color('inputColor')}
                        icon={<Sms size="25" color={Color('inputPlaceholder')} />}
                        placeholder='Email'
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
                    <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                        <Small style={{ textAlign: 'right' }}>Forgot Password</Small>
                    </TouchableOpacity>
                    <Br space={0.03} />
                    <Button style={{ width: width * 0.8, alignSelf: 'center' }} onPress={() => navigation.navigate('Home')}>Login</Button>
                </View>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'center', gap: 5}}>
                <Small>Don't have an account?</Small>
                <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                    <Small style={{color: Color('gold_100')}}>Signup</Small>
                </TouchableOpacity>
            </View>
        </Background>
    )
}

export default Login;