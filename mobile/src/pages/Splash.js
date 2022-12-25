import React from 'react'
import {
    ImageBackground,
    View
} from 'react-native'
import { useOrientation as portrait } from '../libs/utils'

import splashPortrait from '../assets/images/splash-portrait.png'
import splashLandscape from '../assets/images/splash-landscape.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s } = bootstrapStyleSheet

export default ({ navigation }) => {
    setTimeout(() => {
        navigation.navigate('Home')
    }, 1000)

    return (
        <ImageBackground source={portrait() ? splashPortrait : splashLandscape} resizeMode="cover">
            <View style={[s.h100]}>
            </View>
        </ImageBackground>
    )
}