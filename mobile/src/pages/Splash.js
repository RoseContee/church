import React from 'react'
import {
    useWindowDimensions,
    ImageBackground,
    View
} from 'react-native'
import download from '../libs/download'

import splashPortrait from '../assets/images/splash-portrait.png'
import splashLandscape from '../assets/images/splash-landscape.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s } = bootstrapStyleSheet

const init = async () => {
    download.getChanges()
}

export default ({ navigation }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    init()

    setTimeout(() => {
        navigation.navigate('Home')
    }, 1000)

    return (
        <ImageBackground source={portrait ? splashPortrait : splashLandscape} resizeMode="cover">
            <View style={[s.h100]} />
        </ImageBackground>
    )
}