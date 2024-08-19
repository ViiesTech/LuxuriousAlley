import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, FlatList, Image, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { H4, H5, H6, Pera, Small } from '../../../components/Text';
import Br from '../../../components/Br';
import { AttachSquare, Bag2, Location, Lock, Message, Send2, Sms, User } from 'iconsax-react-native';
import { Color } from '../../../utils/Colors';
import { BackButton, Button } from '../../../components/Button';
import Hr from '../../../components/Hr';

const { width, height } = Dimensions.get('window');
const Chat = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <View style={{ flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                <BackButton onPress={() => navigation.goBack()} />
                <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', gap: 10 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.07, height: height * 0.07 }}
                    />
                    <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                </View>
            </View>
            <ScrollView alwaysBounceVertical showsVerticalScrollIndicator={false} style={{height: height * 0.81}}>
                <View>
                    <Br space={0.02} />
                    <View style={{width: width * 0.8, alignSelf: 'flex-end', marginBottom: height * 0.015}}>
                        <View style={{ backgroundColor: Color('orderBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.03, borderRadius: 10 }}>
                            <Small>Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem</Small>
                        </View>
                        <Br space={0.005} />
                        <Small>12:23 AM</Small>
                    </View>

                    <View style={{width: width * 0.8, alignSelf: 'flex-end', marginBottom: height * 0.015}}>
                        <View style={{ backgroundColor: Color('orderBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.03, borderRadius: 10 }}>
                            <Small>Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem</Small>
                        </View>
                        <Br space={0.005} />
                        <Small>12:23 AM</Small>
                    </View>

                    <View style={{width: width * 0.8, alignSelf: 'flex-start', marginBottom: height * 0.015}}>
                        <View style={{ backgroundColor: Color('chatBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.03, borderRadius: 10 }}>
                            <Small>Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem</Small>
                        </View>
                        <Br space={0.005} />
                        <Small>12:23 AM</Small>
                    </View>

                    <View style={{width: width * 0.8, alignSelf: 'flex-start', marginBottom: height * 0.015}}>
                        <View style={{ backgroundColor: Color('chatBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.03, borderRadius: 10 }}>
                            <Small>Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem</Small>
                        </View>
                        <Br space={0.005} />
                        <Small>12:23 AM</Small>
                    </View>

                    <View style={{width: width * 0.8, alignSelf: 'flex-end', marginBottom: height * 0.015}}>
                        <View style={{ backgroundColor: Color('orderBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.03, borderRadius: 10 }}>
                            <Small>Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem</Small>
                        </View>
                        <Br space={0.005} />
                        <Small>12:23 AM</Small>
                    </View>

                    <View style={{width: width * 0.8, alignSelf: 'flex-end', marginBottom: height * 0.015}}>
                        <View style={{ backgroundColor: Color('orderBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.03, borderRadius: 10 }}>
                            <Small>Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem</Small>
                        </View>
                        <Br space={0.005} />
                        <Small>12:23 AM</Small>
                    </View>
                    <Br space={0.05} />
                </View>
            </ScrollView>
            <View style={{ backgroundColor: Color('logoutText'), flexDirection: 'row', alignItems: 'center', borderRadius: 30, borderWidth: 1, borderColor: Color('textColor'), paddingVertical: height * 0.01, paddingHorizontal: width * 0.05, position: 'absolute', bottom: 0}}>
                <TouchableOpacity>
                    <AttachSquare
                        size="25"
                        color={Color('textColor')}
                    />
                </TouchableOpacity>
                <TextInput 
                    placeholder='Write a Message' 
                    placeholderTextColor={Color('textColor_100')} 
                    style={{flex: 1, paddingVertical: 0, paddingLeft: width * 0.02, color: Color('textColor')}}
                />
                <TouchableOpacity>
                    <Send2
                        size="25"
                        color={Color('textColor')}
                    />
                </TouchableOpacity>
            </View>
        </Background>
    )
}

export default Chat;