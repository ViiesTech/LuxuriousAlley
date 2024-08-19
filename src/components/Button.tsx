import React from 'react';
import { ActivityIndicator, Dimensions, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RFValue } from "react-native-responsive-fontsize";
import { Color } from '../utils/Colors';
import { ArrowLeft } from 'iconsax-react-native';

const { width, height } = Dimensions.get('window');

interface Props {
    children: any,
    style?: object,
    fontSize?: number,
    onPress: any,
    icon?: any,
    loading?: boolean,
    resizeMode?: any,
    background?: any
}

const Loading = ({color}: {color?: any}) => {
    return <ActivityIndicator color={color || Color('btnText')} />
}

export const ButtonOutline = ({loading, children, style, fontSize, onPress}: Props) => {
    return (
        <TouchableOpacity disabled={loading} onPress={() => onPress()} style={[{ borderRadius: 50, borderWidth: 1, borderColor: Color('gold') }, style]}>
            {
                loading
                ?
                <Loading />
                :
                <Text style={{ 
                    fontSize: RFValue(fontSize || 15, height), 
                    color: Color("textColor"), 
                    textAlign: 'center', 
                    fontFamily: 'Poppins-Regular', 
                    textTransform: 'uppercase',
                    paddingVertical: height * 0.015
                }}>{children}</Text>
            }
        </TouchableOpacity>
    )
}

export const Button = ({loading, children, style, fontSize, onPress, resizeMode, background}: Props) => {
    const bg = background || require('../../assets/button-background.png');
    return (
        <TouchableOpacity disabled={loading} onPress={() => onPress()} style={[styles.btn, style]}>
            <ImageBackground resizeMode={resizeMode || 'stretch'} source={bg}>
                {
                    loading
                    ?
                    <Loading />
                    :
                    <Text style={{ 
                        fontSize: RFValue(fontSize || 15, height), 
                        color: Color("btnText"), 
                        textAlign: 'center', 
                        fontFamily: 'Poppins-ExtraBold', 
                        textTransform: 'uppercase',
                        paddingVertical: height * 0.015
                    }}>{children}</Text>
                }
            </ImageBackground>
        </TouchableOpacity>
    )
}

export const BackButton = ({ onPress }: Props) => {
    return (
        <View style={{flexDirection: 'row'}}>
            <TouchableOpacity onPress={() => onPress()} style={{padding: height * 0.015, borderRadius: 100, borderColor: Color('gold'), borderWidth: 0.5}}>
                <ArrowLeft size="25" color={Color('gold')} />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    btn: {
        borderRadius: 10,
    }
})