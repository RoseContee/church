import React, { useEffect } from 'react'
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
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    useEffect(() => {
        setTimeout(() => navigation.navigate('Home'), 1000)
        download.existsDB().then(exist => {
            if (exist) {
                download.checkChanges().then(data => {
                    data && download.getChanges(data.changes)
                })
            } else download.getChanges('all')
        })
    }, [])

    return (
        <ImageBackground source={portrait ? splashPortrait : splashLandscape} resizeMode="cover">
            <View style={[s.h100]} />
        </ImageBackground>
    )
}