import React from 'react';
import { Dimensions, Text } from 'react-native';
import { RFValue } from "react-native-responsive-fontsize";
import { Color } from '../utils/Colors';

const { height } = Dimensions.get('window');

interface Props {
    children: any,
    style?: object,
    numberOfLines?: number
}

const standardHeight = height < 600 ? 800 : 700;

export const H1 = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(39, standardHeight), fontFamily: 'Lora-Regular' }, style]}>{children}</Text>
    )
}

export const H2 = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(30, standardHeight), fontFamily: 'Lora-Regular' }, style]}>{children}</Text>
    )
}

export const H3 = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(27, standardHeight), fontFamily: 'Lora-Regular' }, style]}>{children}</Text>
    )
}

export const H4 = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(25, standardHeight), fontFamily: 'Lora-Regular' }, style]}>{children}</Text>
    )
}

export const H5 = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(20, standardHeight), fontFamily: 'Lora-Regular' }, style]}>{children}</Text>
    )
}

export const H6 = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(17, standardHeight), fontFamily: 'Lora-Regular' }, style]}>{children}</Text>
    )
}

// PARAGRAPH
export const Pera = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(14, standardHeight), fontFamily: "Poppins-Regular" }, style]}>{children}</Text>
    )
}

export const Small = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(12, standardHeight), fontFamily: "Poppins-Regular" }, style]}>{children}</Text>
    )
}

export const XSmall = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(10, standardHeight), fontFamily: "Poppins-Regular" }, style]}>{children}</Text>
    )
}

export const XXSmall = ({children, style, numberOfLines}: Props) => {
    return (
        <Text numberOfLines={numberOfLines} style={[{ color: Color('textColor'), fontSize: RFValue(7, standardHeight), fontFamily: "Poppins-Regular" }, style]}>{children}</Text>
    )
}