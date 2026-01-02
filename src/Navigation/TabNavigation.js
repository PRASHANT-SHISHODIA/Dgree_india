import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useRoute } from '@react-navigation/native';

// Screens
import Home from '../screens/Home';
import { Image } from 'react-native';
import Menu from '../screens/Menu';
import Contact from '../screens/Contact';
import Notifications from '../screens/Notifications';
import offer from '../screens/offer';
import CustomTabButton from '../screens/CustomTabButton';
const BottomTab = createBottomTabNavigator();

const TabNavigation = () => {
  const route = useRoute();

  return (
    <BottomTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 75,
          paddingBottom: 10,
          position:'absolute',
          paddingTop: 5,
          elevation:10,
        },
        // tabBarActiveTintColor: '#fff',
        // tabBarInactiveTintColor: '#555',
        // tabBarLabelStyle: {
        //   fontSize: 12,
        //   marginBottom: 5,
        // },
      }}
    >
      
      <BottomTab.Screen
        name="Menu"
        component={Menu}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={require('../assets/Image/hamburger.png')} style={{ width: 25, height: 25, tintColor: focused ? '#03C5C1' : '#b3b3b3' }} />
          
          
          ),
        }}
      />  
      <BottomTab.Screen
        name="Contact"
        component={Contact}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={require('../assets/Image/headphone.png')} style={{ width: 25, height: 25, tintColor: focused ? '#03C5C1' : '#b3b3b3' }} />
          
          
          ),
        }}
      />   
      <BottomTab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={require('../assets/Image/home.png')} style={{ width: 25, height: 25, tintColor: '#fff' }} />
          
          
          ),
           tabBarButton: (props) => <CustomTabButton {...props} />,
        }}
      />  
      <BottomTab.Screen
        name="offer"
        component={offer}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={require('../assets/Image/offer.png')} style={{ width: 25, height: 25, tintColor: focused ? '#03C5C1' : '#b3b3b3' }} />
          
          
          ),
        }}
      /> 
      <BottomTab.Screen
        name="Notifications"
        component={Notifications}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image source={require('../assets/Image/notification.png')} style={{ width: 25, height: 25, tintColor: focused ? '#03C5C1' : '#b3b3b3' }} />
          
          
          ),
        }}
      />   
    </BottomTab.Navigator>
  );
};

export default TabNavigation;
