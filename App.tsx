/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { lazy, Suspense } from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/redux/Store';
import { NavigationProvider, useNavigation } from './src/utils/NavigationContext';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Loading from './src/screens/Loading';
import Splash from './src/screens/Splash';

// AUTHENTICATION SCREENS
import Login from './src/screens/Auth/Login';
import Signup from './src/screens/Auth/Signup';
import EmailConfirmation from './src/screens/Auth/EmailConfirmation';
import CreateProfile from './src/screens/Auth/CreateProfile';

// FORGOT PASSWORD SCREENS
import ForgotPassword from './src/screens/Auth/ForgotPassword/ForgotPassword';
import ForgotPassEmailConfirm from './src/screens/Auth/ForgotPassword/EmailConfirmation';
import ResetPassword from './src/screens/Auth/ForgotPassword/ResetPassword';

// DASHBOARD SCREENS
// AFTER AUTHENTICATION
import Home from './src/screens/Dashboard/Home';
import Trending from './src/screens/Dashboard/Trending';
import Recent from './src/screens/Dashboard/Recent';
import Nearby from './src/screens/Dashboard/Nearby';
import Popular from './src/screens/Dashboard/Popular';
import MyProfile from './src/screens/Dashboard/MyProfile';
import ChangePassword from './src/screens/Dashboard/ChangePassword';

// PAYMENT SCREENS
import Cart from './src/screens/Dashboard/Payment/Cart';
import Checkout from './src/screens/Dashboard/Payment/Checkout';
import AddCard from './src/screens/Dashboard/Payment/AddCard';
import Logout from './src/screens/Logout';

// ORDER COMPLETED
// CONGRATS SCREENS
import CongratsOrder from './src/screens/Dashboard/Congrats/Order';
import CongratsAppointment from './src/screens/Dashboard/Congrats/Appointment';

import OrderProduct from './src/screens/Dashboard/OrderProduct';
import OrderProductDetails from './src/screens/Dashboard/OrderProductDetails';

import RateExperience from './src/screens/Dashboard/RateExperience';
import Appointments from './src/screens/Dashboard/Appointments';
import AppointmentDetails from './src/screens/Dashboard/AppointmentDetails';
import Stylist from './src/screens/Dashboard/Stylist';
import Reviews from './src/screens/Dashboard/Reviews';

// CHAT MODULE
import Inbox from './src/screens/Dashboard/Chat/Inbox';
import Chat from './src/screens/Dashboard/Chat/Chat';
import Booking from './src/screens/Dashboard/Booking';
import ProductDetails from './src/screens/Dashboard/ProductDetails';

const Stack = createNativeStackNavigator();

const Screen = ({component}:{component: any}) => {
  return <Suspense fallback={<Loading />}>{component}</Suspense>
}

const Main = () => {
  const { navigationRef } = useNavigation();
  return (
    <Provider store={store}>
      <StatusBar translucent backgroundColor="transparent" />
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={Splash} />
          
          {/* AUTHENTICATION SCREENS */}
          <Stack.Screen name="Login">
            {props => <Screen component={<Login {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Signup">
            {props => <Screen component={<Signup {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="EmailConfirmation">
            {props => <Screen component={<EmailConfirmation {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="CreateProfile">
            {props => <Screen component={<CreateProfile {...props} />} />}
          </Stack.Screen>

          {/* FORGOT PASSWORD SCREENS */}
          <Stack.Screen name="ForgotPassword">
            {props => <Screen component={<ForgotPassword {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="ForgotPassEmailConfirm">
            {props => <Screen component={<ForgotPassEmailConfirm {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="ResetPassword">
            {props => <Screen component={<ResetPassword {...props} />} />}
          </Stack.Screen>


          {/* DASHBOARD SCREENS */}
          {/* AFTER AUTHENTICATION */}
          <Stack.Screen name="Home">
            {props => <Screen component={<Home {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Trending">
            {props => <Screen component={<Trending {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Nearby">
            {props => <Screen component={<Nearby {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Recent">
            {props => <Screen component={<Recent {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Popular">
            {props => <Screen component={<Popular {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="MyProfile">
            {props => <Screen component={<MyProfile {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="ChangePassword">
            {props => <Screen component={<ChangePassword {...props} />} />}
          </Stack.Screen>


          {/* PAYMENT SCREENS */}
          <Stack.Screen name="Cart">
            {props => <Screen component={<Cart {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Checkout">
            {props => <Screen component={<Checkout {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="AddCard">
            {props => <Screen component={<AddCard {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Logout">
            {props => <Screen component={<Logout {...props} />} />}
          </Stack.Screen>

          {/* CONGRATS */}
          <Stack.Screen name="CongratsOrder">
            {props => <Screen component={<CongratsOrder {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="CongratsAppointment">
            {props => <Screen component={<CongratsAppointment {...props} />} />}
          </Stack.Screen>

          
          <Stack.Screen name="OrderProduct">
            {props => <Screen component={<OrderProduct {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="OrderProductDetails">
            {props => <Screen component={<OrderProductDetails {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="RateExperience">
            {props => <Screen component={<RateExperience {...props} />} />}
          </Stack.Screen>


          <Stack.Screen name="Appointments">
            {props => <Screen component={<Appointments {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="AppointmentDetails">
            {props => <Screen component={<AppointmentDetails {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Stylist">
            {props => <Screen component={<Stylist {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Reviews">
            {props => <Screen component={<Reviews {...props} />} />}
          </Stack.Screen>

          {/* CHAT MODULE */}
          <Stack.Screen name="Inbox">
            {props => <Screen component={<Inbox {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Chat">
            {props => <Screen component={<Chat {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="Booking">
            {props => <Screen component={<Booking {...props} />} />}
          </Stack.Screen>
          <Stack.Screen name="ProductDetails">
            {props => <Screen component={<ProductDetails {...props} />} />}
          </Stack.Screen>

        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  )
}

function App(): React.JSX.Element {

  return (
    <NavigationProvider>
      <Main />
    </NavigationProvider>
  );
}

export default App;