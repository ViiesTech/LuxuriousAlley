import React, { useState } from 'react';
import Background from '../../../utils/Background';
import { Dimensions, Image, TouchableOpacity, View } from 'react-native';
import { H4, Pera, Small } from '../../../components/Text';
import Br from '../../../components/Br';
import { Color } from '../../../utils/Colors';
import { BackButton } from '../../../components/Button';

const { width, height } = Dimensions.get('window');
const Inbox = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
                    <BackButton onPress={() => navigation.goBack()} />
                    <H4>Inbox</H4>
                </View>
                <Br space={0.03} />
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Chat')} style={{ flexDirection: 'row', marginVertical: height * 0.01, justifyContent: 'flex-start', alignItems: 'center', gap: 10, borderBottomColor: Color('gold'), borderBottomWidth: 0.5, paddingBottom: height * 0.015 }}>
                    <Image
                        source={require('../../../../assets/user-for-temp.png')}
                        style={{ borderColor: Color('userImageBorder'), borderWidth: 2, borderRadius: 100, width: height * 0.075, height: height * 0.075 }}
                    />
                    <View>
                        <Pera style={{ fontFamily: 'Lora-Regular', color: Color('gold_dark') }}>Hi Sarah,</Pera>
                        <Small style={{ color: Color('textColor') }}>Los AngelesLos AngelesLos Angeles</Small>
                    </View>
                </TouchableOpacity>
                <Br space={0.03} />
            </View>
        </Background>
    )
}

export default Inbox;