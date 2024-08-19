import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, Image, View } from 'react-native';
import { H4, Pera } from '../../components/Text';
import Br from '../../components/Br';
import Input from '../../components/Input';
import { Archive, Arrow, BackwardItem, Clipboard, Location, Lock, Mobile, Profile2User, Sms, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';
import Dropdown from '../../components/Dropdown';

const { width, height } = Dimensions.get('window');
const CreateProfile = ({ navigation }) => {
    const [email, setEmail] = useState('');
    return (
        <Background>
            <Br space={0.03} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.01} />
            <View>
                <Br space={0.03} />
                <H4>Create Profile</H4>
                <Br space={0.03} />
                <Image
                    source={require('../../../assets/upload-image-profile-icon.png')}
                    width={100}
                    height={100}
                />
                <Br space={0.01} />
                <Pera>Add profile picture</Pera>
                <Br space={0.03} />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<User size="25" color={Color('inputPlaceholder')} />}
                    placeholder='Enter Username'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
                <Dropdown
                    defaultStyle
                    data={[{ value: 'abc', label: 'abc' }]}
                    selectedValue={'Select Gender'}
                    onValueChange={(value) => console.log(value)}
                    style={{ marginBottom: height * 0.02 }}
                    icon={<Profile2User size="25" color={Color('inputPlaceholder')} />}
                />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<Mobile size="25" color={Color('inputPlaceholder')} />}
                    placeholder='Phone'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<Location size="25" color={Color('inputPlaceholder')} />}
                    placeholder='Street Address'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<Arrow size="25" color={Color('inputPlaceholder')} />}
                    placeholder='Town / City *'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<Clipboard size="25" color={Color('inputPlaceholder')} />}
                    placeholder='Country / Region *'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<BackwardItem size="25" color={Color('inputPlaceholder')} />}
                    placeholder='Zip Code *'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
                <Input
                    value={email}
                    color={Color('inputColor')}
                    icon={<Archive size="25" color={Color('inputPlaceholder')} />}
                    placeholder='State *'
                    placeholderColor={Color('inputPlaceholder')}
                    style={{ marginBottom: height * 0.02 }}
                    onChange={(emailAddress) => setEmail(emailAddress)}
                />
            </View>
            <Br space={0.01} />
            <Button style={{ width: width * 0.8, alignSelf: 'center' }} onPress={() => navigation.navigate('Home')}>Continue</Button>
        </Background>
    )
}

export default CreateProfile;