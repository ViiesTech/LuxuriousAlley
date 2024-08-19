import React, { useState } from 'react';
import { Dimensions, ImageBackground, Platform, StyleSheet, TextInput, View } from 'react-native';
import { Small } from './Text';

const { width, height } = Dimensions.get('window');

interface Props {
    icon?: any,
    label?: boolean,
    labelText?: string,
    color?: string,
    placeholder?: string,
    placeholderColor?: string,
    style?: object,
    secure?: boolean,
    numberOfLines?: number,
    onChange?: any,
    value?: any,
    onBlur?: any
}

const Input = ({ onBlur, secure, icon, label, labelText, color, placeholder, placeholderColor, style, numberOfLines, onChange, value }: Props) => {
    const [toggleSecure, setToggleSecure] = useState(secure);
    return (
        <>
            {label && <Small style={{
                color: color,
                fontFamily: 'Manrope-font',
                marginBottom: height * 0.008,
                marginLeft: width * 0.03
            }}>{labelText}</Small>}
            <ImageBackground source={require('../../assets/input-background.png')} resizeMode='stretch' style={[styles.input, style, { alignItems: icon ? 'center' : 'flex-start' }]}>
                <View style={{
                    display: 'flex',
                    alignItems: icon ? 'center' : 'flex-start',
                    flexDirection: 'row',
                    gap: 10,
                }}>
                    {icon}
                    <TextInput onBlur={onBlur} value={value} onChangeText={(value) => onChange(value)} multiline={numberOfLines && numberOfLines > 0 ? true : false} numberOfLines={numberOfLines} secureTextEntry={toggleSecure} style={[styles.field, { color: color, textAlignVertical: numberOfLines && numberOfLines > 0 ? 'top' : 'center' }]} placeholder={placeholder} placeholderTextColor={placeholderColor} />
                </View>
            </ImageBackground>
        </>
    )
}

export default Input;

const styles = StyleSheet.create({
    input: {
        paddingHorizontal: width * 0.07,
        borderRadius: 4,
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    field: {
        width: width * 0.6,
        minHeight: Platform.OS === 'ios' ? 60 : height * 0.065
    }
})