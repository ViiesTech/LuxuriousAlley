import React, { useState } from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, TouchableOpacity, View } from 'react-native';
import { H4, H5, H6, Pera, Small } from '../../components/Text';
import Br from '../../components/Br';
import KeyboardView from '../../utils/KeyboardView';
import Input from '../../components/Input';
import { Bag2, Lock, Sms, User } from 'iconsax-react-native';
import { Color } from '../../utils/Colors';
import { BackButton, Button } from '../../components/Button';
import { TabWithoutBorders } from '../../components/Tab';
import { RFValue } from 'react-native-responsive-fontsize';

const { width, height } = Dimensions.get('window');
const Appointments = ({ navigation }) => {
    const [ showGeneral, setShowGeneral ] = useState(true);
    const arr = [1,2,3,4,5,6,7,8];
    const Order = () => {
        return (
            <TouchableOpacity onPress={() => navigation.navigate('AppointmentDetails')} style={{paddingHorizontal: width * 0.01, paddingVertical: height * 0.02, backgroundColor: Color('orderBackground'), flex: 1, borderRadius: 10, alignItems: 'center'}}>
                <View style={{position: 'relative'}}>
                    <Image source={{uri: "https://paymentcloudinc.com/blog/wp-content/uploads/2021/08/product-ideas-to-sell.jpg"}} style={{width: 80, height: 80, alignSelf: 'center', borderRadius: 10}} />
                    <TouchableOpacity style={{backgroundColor: Color('textColor'), position: 'absolute', borderRadius: 50, padding: 5, bottom: -10, right: -10}}>
                        <Bag2 size="20" color={Color('gold')} variant='Bold' />
                    </TouchableOpacity>
                </View>
                <View style={{paddingTop: height * 0.02}}>
                    <Pera numberOfLines={1} style={{textAlign: 'center', fontSize: RFValue(15, height)}}>Hair extensions</Pera>
                    <Small numberOfLines={1} style={{textAlign: 'center', fontSize: RFValue(11, height)}}>9:00 to 10:00 - Oct/25/23</Small>
                </View>
                <Br space={0.01} />
                <View style={{backgroundColor: Color('gold'), paddingVertical: height * 0.001, paddingHorizontal: width * 0.04, borderRadius: 30}}>
                    <Small>Waiting</Small>
                </View>
            </TouchableOpacity>
        )
    }
    return (
        <Background>
            <Br space={0.03} />
            <BackButton onPress={() => navigation.goBack()} />
            <Br space={0.02} />
            <H5 style={{color: Color('gold')}}>My Appointments</H5>
            <Br space={0.03} />
            <TabWithoutBorders
                tab1="Ongoing"
                tab2="Completed"
                activeFirstTab={showGeneral}
                setTab={setShowGeneral}
            />
            <Br space={0.03} />
            <FlatList
                showsVerticalScrollIndicator={false}
                numColumns={2}
                data={arr}
                renderItem={({item}) => <Order item={item} />}
                keyExtractor={item => item.id}
                columnWrapperStyle={{gap: 20}}
                ItemSeparatorComponent={() => <View style={{height: 15}}></View>}
            />
        </Background>
    )
}

export default Appointments;