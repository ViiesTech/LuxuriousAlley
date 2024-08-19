import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton, Button, ButtonOutline } from '../../components/Button';
import { H4 } from '../../components/Text';
import { ArrowLeft2, ArrowRight2, Message, Profile2User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import KeyboardView from '../../utils/KeyboardView';
import CalendarPicker from "react-native-calendar-picker";
import Dropdown from '../../components/Dropdown';

const { width, height } = Dimensions.get('window');
const Booking = ({ navigation }) => {
    const { selectedStartDate, selectedEndDate } = useState({
        selectedStartDate: new Date(2014, 8, 15),
        selectedEndDate: new Date(2014, 8, 21),
    });
    const minDate = new Date(); // Today
    const maxDate = new Date(2017, 6, 3);
    const startDate = selectedStartDate ? selectedStartDate.toString() : "";
    const endDate = selectedEndDate ? selectedEndDate.toString() : "";
    return (
        <Background>
            <Br space={0.015} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.025} />
            <H4>Booking</H4>
            <Br space={0.025} />
            <View style={{backgroundColor: Color('gold'), borderRadius: 20, paddingVertical: height * 0.02, paddingHorizontal: width * 0.03}}>
                <CalendarPicker
                    startFromMonday={true}
                    allowRangeSelection={true}
                    minDate={minDate}
                    maxDate={maxDate}
                    todayBackgroundColor="#FFFFFF"
                    selectedDayColor="#7300e6"
                    selectedDayTextColor="#FFFFFF"
                    onDateChange={() => console.log('1')}
                    width={width * 0.85}

                    // todayBackgroundColor="#e6ffe6"
                    // selectedDayColor="#66ff33"
                    // selectedDayTextColor="#000000"

                    previousComponent={<ArrowLeft2 size="25" color={Color('textColor')} />}
                    nextComponent={<ArrowRight2 size="25" color={Color('textColor')} />}
                    headerWrapperStyle={{backgroundColor: Color('otpInputBackground'), borderRadius: 20}}
                    monthTitleStyle={{color: Color('textColor')}}
                    yearTitleStyle={{color: Color('textColor')}}
                    textStyle={{color: Color('textColor')}}
                />
            </View>
            <Br space={0.02} />
            <H4>Time Slots</H4>
            <Br space={0.02} />
            <Dropdown
                defaultStyle
                data={[{ value: 'abc', label: 'abc' }]}
                selectedValue={'Time Slots'}
                onValueChange={(value) => console.log(value)}
                style={{ marginBottom: height * 0.02 }}
                icon={<Profile2User size="25" color={Color('inputPlaceholder')} />}
            />
            <Dropdown
                defaultStyle
                data={[{ value: 'abc', label: 'abc' }]}
                selectedValue={'Select Guests'}
                onValueChange={(value) => console.log(value)}
                style={{ marginBottom: height * 0.02 }}
                icon={<Profile2User size="25" color={Color('inputPlaceholder')} />}
            />
            <Br space={0.02} />
            <Button style={{flex: 1, alignSelf: 'center', width: width * 0.9}} onPress={() => navigation.navigate('Home')}>Pay now</Button>
        </Background>
    )
}

export default Booking;