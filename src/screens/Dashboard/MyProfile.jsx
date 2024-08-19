import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, ImageBackground, TouchableOpacity, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton, Button } from '../../components/Button';
import { H4, Pera, Small } from '../../components/Text';
import { AddCircle, CalendarTick, Call, Gps, Location, LocationDiscover, LocationTick, Profile2User, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import Tab from '../../components/Tab';
import Input from '../../components/Input';
import Dropdown from '../../components/Dropdown';

const { width, height } = Dimensions.get('window');
const MyProfile = ({ navigation }) => {
    const [ showGeneral, setShowGeneral ] = useState(true);
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                    <BackButton onPress={() => navigation.goBack()} />
                    <H4>My Profile</H4>
                </View>
                <TouchableOpacity onPress={() => onPress()}>
                    <CalendarTick size="25" color={Color('gold')} />
                </TouchableOpacity>
            </View>
            <View>
                <Br space={0.03} />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
                    <ImageBackground
                        source={{ uri: "https://d5ik1gor6xydq.cloudfront.net/sellers/18005/17071815172748477.webp" }}
                        style={{
                            width: height * 0.23,
                            height: height * 0.23,
                            overflow: 'hidden',
                            borderWidth: 1,
                            borderColor: Color('gold'),
                            borderRadius: 20,
                            position: 'relative'
                        }}>
                        <TouchableOpacity onPress={() => onPress()} style={{ position: 'absolute', bottom: 10, right: 10, backgroundColor: Color('otpInputBackground'), borderRadius: 100, padding: 5 }}>
                            <AddCircle size="20" color={Color('textColor')} />
                        </TouchableOpacity>
                    </ImageBackground>
                    <View>
                        <H4 numberOfLines={1}>Sarah J.</H4>
                        <Pera numberOfLines={1}>@sarah.j</Pera>
                    </View>
                </View>
                <Br space={0.03} />
                <Tab
                    tab1="General"
                    tab2="Location"
                    activeFirstTab={showGeneral}
                    setTab={setShowGeneral}
                />
                <Br space={0.03} />
                {
                    showGeneral
                    ?
                    <View>
                        <Input
                            value={''}
                            color={Color('inputColor')}
                            icon={<User size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Enter Full Name'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(emailAddress) => alert(emailAddress)}
                        />
                        <Dropdown
                            defaultStyle
                            data={[{ value: 'Gender', label: 'Gender' }]}
                            selectedValue={'Select Gender'}
                            onValueChange={(value) => console.log(value)}
                            style={{ marginBottom: height * 0.02 }}
                            icon={<Profile2User size="25" color={Color('inputPlaceholder')} />}
                        />
                        <Input
                            value={''}
                            color={Color('inputColor')}
                            icon={<Call size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Phone Number'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(emailAddress) => alert(emailAddress)}
                        />
                        <TouchableOpacity onPress={() => navigation.navigate('ChangePassword')}>
                            <Pera style={{textDecorationLine: 'underline', alignSelf: 'flex-end', fontStyle: 'underline'}}>Change Password</Pera>
                        </TouchableOpacity>
                    </View>
                    :
                    <View>
                        <Dropdown
                            defaultStyle
                            data={[{ value: 'Gender', label: 'Gender' }]}
                            selectedValue={'City'}
                            onValueChange={(value) => console.log(value)}
                            style={{ marginBottom: height * 0.02 }}
                            icon={<Location size="25" color={Color('inputPlaceholder')} />}
                        />
                        <Dropdown
                            defaultStyle
                            data={[{ value: 'Gender', label: 'Gender' }]}
                            selectedValue={'State'}
                            onValueChange={(value) => console.log(value)}
                            style={{ marginBottom: height * 0.02 }}
                            icon={<LocationDiscover size="25" color={Color('inputPlaceholder')} />}
                        />
                        <Input
                            value={''}
                            color={Color('inputColor')}
                            icon={<LocationTick size="25" color={Color('inputPlaceholder')} />}
                            placeholder='Your Address'
                            placeholderColor={Color('inputPlaceholder')}
                            style={{ marginBottom: height * 0.02 }}
                            onChange={(emailAddress) => alert(emailAddress)}
                        />
                        <Br space={0.02} />
                        <View style={{width: width * 0.9, alignSelf: 'center'}}>
                            <Pera>Setup your location</Pera>
                            <TouchableOpacity style={{flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 20, padding: 10, backgroundColor: Color('gold')}}>
                                <View style={{backgroundColor: Color('btnText'), borderRadius: 50, padding: 5}}>
                                    <Gps size="20" color={Color('gold')} />
                                </View>
                                <Pera>User Current Location</Pera>
                            </TouchableOpacity>
                        </View>
                        <Br space={0.03} />
                    </View>
                }
            </View>
            <Br space={0.03} />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.navigate('Home')}>Save Now</Button>
            <Br space={0.03} />
        </Background>
    )
}

export default MyProfile;