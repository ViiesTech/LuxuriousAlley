import React, { useEffect, useState } from 'react';
import OtpTextInput from 'react-native-text-input-otp';
import { Color } from './Colors';

const OTPInput = ({ inputs, onComplete }) => {
    const [ otp, setOtp ] = useState("");
    useEffect(() => {
        if (otp.length === inputs) onComplete(otp);
    }, [otp])
    return (
        <OtpTextInput 
            style={{borderRadius: 20, height: 70, borderColor: Color('gold'), justifyContent: 'center', backgroundColor: Color('otpInputBackground')}} 
            fontStyle={{color: Color('gold')}} 
            otp={otp} 
            setOtp={setOtp} 
            digits={inputs}
        />
    )
}

export default OTPInput;