import React from 'react';
import Background from '../../utils/Background';
import { Dimensions, FlatList, Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { H2, Small } from '../../components/Text';
import { Color } from '../../utils/Colors';
import Br from '../../components/Br';
import Heading from '../../components/Heading';
import Card from '../../components/Card';
import Categories from '../../components/Categories';
import { useDispatch } from 'react-redux';
import { showDrawer } from '../../redux/Reducers/drawerSlice';
import NavBar from '../../components/Navbar';

const { width, height } = Dimensions.get('window');
const HomeScreen = ({navigation}) => {
    const dispatch = useDispatch();
    const topStylist = [
        {
            id: 1,
            label: "Usman Badar AKA",
            address: "1960 Oak, st, Oak",
            distance: "2km",
            picture: "https://portsmouth.cmbimage.co.uk/wp-content/uploads/2019/01/personal-stylist-for-men.jpg"
        },
        {
            id: 2,
            label: "Usman Badar",
            address: "1960 Oak, st, Oak",
            distance: "2km",
            picture: "https://portsmouth.cmbimage.co.uk/wp-content/uploads/2019/01/personal-stylist-for-men.jpg"
        },
        {
            id: 3,
            label: "Usman Badar",
            address: "1960 Oak, st, Oak",
            distance: "2km",
            picture: "https://portsmouth.cmbimage.co.uk/wp-content/uploads/2019/01/personal-stylist-for-men.jpg"
        },
    ];

    const Top = () => {
        return (
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <TouchableOpacity onPress={() => dispatch(showDrawer())} style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10}}>
                    <Image
                        source={require('../../../assets/user-for-temp.png')}
                        style={{width: height * 0.08, height: height * 0.08, borderRadius: 100, borderColor: Color('userImageBorder'), borderWidth: 2}}
                    />
                    <View>
                        <Small style={{fontFamily: 'Lora-Regular', color: Color('gold_dark')}}>Hi Sarah,</Small>
                        <Small style={{fontFamily: 'Lora-Regular', color: Color('lightText')}}>Los Angeles</Small>
                    </View>
                </TouchableOpacity>
                <View style={{flexDirection: 'row', gap: 10}}>
                    <TouchableOpacity>
                        <Image
                            source={require('../../../assets/home-search.png')}
                            style={{width: height * 0.07, height: height * 0.07, borderRadius: 100}}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Image
                            source={require('../../../assets/home-notification.png')}
                            style={{width: height * 0.07, height: height * 0.07, borderRadius: 100}}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        )
    }

    return (
        <>
            <Background>
                <Top />
                <View style={{paddingTop: height * 0.02}}>
                    <H2>Hi, Will</H2>
                    <Small>Lets make a new style!</Small>
                    <Br space={0.03} />

                    {/* HOME SCREEN */}
                    {/* CATEGORIES */}
                    <Categories activeCard={0} />
                    <Br space={0.03} />

                    {/* HOME SCREEN AD 1 */}
                    <Image resizeMode='contain' source={require('../../../assets/home-screen-ad-1.jpg')} style={{width: width * 0.9, borderRadius: 10}} />

                    <Br space={0.02} />
                    {/* TOP STYLING */}
                    <Heading 
                        label="Top Stylists"
                        secondLabel="View All"
                    />
                    <Br space={0.01} />
                    <FlatList
                        showsHorizontalScrollIndicator={false}
                        data={topStylist}
                        renderItem={({item}) => <Card onPress={() => navigation.navigate('Stylist')} distance={item.distance} label={item.label} picture={item.picture} address={item.address} />}
                        keyExtractor={item => item.id}
                        horizontal={true}
                        ItemSeparatorComponent={() => <View style={{width: 15}} />}
                    />

                    <Br space={0.02} />
                    {/* TOP PRODUCTS */}
                    <Heading 
                        label="Top Products"
                        secondLabel="View All"
                    />
                    <Br space={0.01} />
                    <FlatList
                        showsHorizontalScrollIndicator={false}
                        data={topStylist}
                        renderItem={({item}) => <Card onPress={() => navigation.navigate('ProductDetails')} distance={item.distance} label={item.label} picture={item.picture} address={item.address} />}
                        keyExtractor={item => item.id}
                        horizontal={true}
                        ItemSeparatorComponent={() => <View style={{width: 15}} />}
                    />
                    <Br space={0.1} />
                </View>
            </Background>
            <NavBar />
        </>
    )
}

export default HomeScreen;