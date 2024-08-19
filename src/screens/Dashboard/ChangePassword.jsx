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
const ChangePassword = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <Background>
            <Br space={0.03} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.05} />
            <View style={{ flex: 1 }}>
                <View>
                    <H4>Change Password</H4>
                    <Br space={0.03} />
                    <KeyboardView>
                        <Input
                            value={password}
                            color={Color('inputColor')}
                            icon={<Lock size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Old Password'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(userPassword) => setPassword(userPassword)}
                        />
                        <Input
                            value={password}
                            color={Color('inputColor')}
                            icon={<Lock size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Enter New Password'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(userPassword) => setPassword(userPassword)}
                        />
                        <Input
                            value={password}
                            color={Color('inputColor')}
                            icon={<Lock size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Re-enter new password'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(userPassword) => setPassword(userPassword)}
                        />
                        <Br space={0.03} />
                    </KeyboardView>
                </View>
            </View>
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.goBack()}>Update</Button>
        </Background>
    )
}

export default ChangePassword;