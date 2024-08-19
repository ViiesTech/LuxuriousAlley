import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { H4, H5, H6, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import Input from '../../components/Input';
import { Bag2, Lock, Message, Sms, Star1, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';
import { TabWithoutBorders } from '../../components/Tab';
import { RFValue } from 'react-native-responsive-fontsize';

const { width, height } = Dimensions.get('window');
const RateExperience = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <ScrollView alwaysBounceVertical showsVerticalScrollIndicator={false} style={{flex: 1}}>
                <View>
                    <BackButton onPress={() => navigation.goBack()} />
                    <Br space={0.03} />
                    <View style={{alignItems: 'center'}}>
                        <H5 style={{color: Color('gold')}}>Rate Your Experience</H5>
                        <Pera>Are You Satisfied With Our Service</Pera>
                    </View>
                    <Br space={0.03} />
                    <View style={{flexDirection: 'row', gap: 10, justifyContent: 'center'}}>
                        <TouchableOpacity>
                            <Star1 size="30" color={Color('gold')} variant='Bold' />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Star1 size="30" color={Color('gold')} variant='Outline' />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Star1 size="30" color={Color('gold')} variant='Outline' />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Star1 size="30" color={Color('gold')} variant='Outline' />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Star1 size="30" color={Color('gold')} variant='Outline' />
                        </TouchableOpacity>
                    </View>
                    <Br space={0.03} />
                    <Pera>Quality</Pera>
                    <Br space={0.01} />
                    <View style={{flexDirection: 'row', gap: 10}}>
                        <View style={{borderRadius: 20, paddingHorizontal: width * 0.07, paddingVertical: height * 0.005, backgroundColor: Color('orderBackground')}}>
                            <Small>Great</Small>
                        </View>

                        <View style={{borderRadius: 20, paddingHorizontal: width * 0.07, paddingVertical: height * 0.005, backgroundColor: Color('gold')}}>
                            <Small style={{color: Color('logoutText')}}>Average</Small>
                        </View>

                        <View style={{borderRadius: 20, paddingHorizontal: width * 0.07, paddingVertical: height * 0.005, backgroundColor: Color('orderBackground')}}>
                            <Small>Bad</Small>
                        </View>
                    </View>
                    <Br space={0.03} />
                    <Pera>Overall satisfaction</Pera>
                    <Br space={0.01} />
                    <View style={{backgroundColor: Color('orderBackground'), paddingVertical: height * 0.02, paddingHorizontal: width * 0.02, borderRadius: 10, alignItems: 'center'}}>
                        <TextInput
                            numberOfLines={8}
                            style={{width: width * 0.8, textAlignVertical: 'top', color: Color('textColor')}}
                            placeholderTextColor={Color('textColor')}
                            placeholder='Write here...'
                        />
                    </View>
                </View>
            </ScrollView>
            <Br space={0.04} />
            <Button style={{width: width * 0.8, alignSelf: 'center'}} onPress={() => navigation.goBack()}>Submit</Button>
        </Background>
    )
}

export default RateExperience;