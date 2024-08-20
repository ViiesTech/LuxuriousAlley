import React from 'react';
import Background from '../../utils/Background';
import { Alert, Dimensions, FlatList, View } from 'react-native';
import Br from '../../components/Br';
import { BackButton } from '../../components/Button';
import { H4 } from '../../components/Text';
import Categories from '../../components/Categories';
import Heading from '../../components/Heading';
import Card from '../../components/Card';

const { width, height } = Dimensions.get('window');
const Popular = ({ navigation }) => {
    return (
        <Background>
            <Br space={0.03} />
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
                <BackButton onPress={() => navigation.goBack()} />
                <H4>Popular</H4>
            </View>
            <View style={{ flex: 1 }}>
                <Br space={0.04} />
                <Categories activeCard={4} />
                <Br space={0.02} />
                <Heading label='Popular Stylists' />
                <Br space={0.02} />
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={[1,2,3,4,5,6,8,9,0]}
                    renderItem={() => <Card
                        cWidth={width * 0.415}
                        label="Usman badar adk"
                        picture="https://pakobserver.net/wp-content/uploads/2020/06/images.jpeg"
                        address="los santos"
                        distance="3 km"
                        onPress={() => Alert.alert('Not working')}
                    />}
                    columnWrapperStyle={{gap: 15, justifyContent: 'center'}}
                    ItemSeparatorComponent={() => <View style={{height: 15}} />}
                    keyExtractor={item => item.id}
                    numColumns={2}
                />
            </View>
        </Background>
    )
}

export default Popular;