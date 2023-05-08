import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    Animated,
    Easing,
    Platform
} from 'react-native'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import { StatusBarHeight } from '../libs/constants'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default () => {
    const isIOS = Platform.OS === 'ios',
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        statusBarHeight = StatusBarHeight(vw100, vh100),
        rotateValueHolder = new Animated.Value(0)

    const startLoadingRotate = () => {
        rotateValueHolder.setValue(0)
        Animated.timing(rotateValueHolder, {
            toValue: 1,
            duration: 1500,
            easing: Easing.linear,
            useNativeDriver: false,
        }).start(startLoadingRotate)
    }
    startLoadingRotate()
  
    const rotateData = rotateValueHolder.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    })

    return (
        <View style={[
            styles.loading,
            {width: vw100, height: vh100, marginTop: isIOS && portrait ? -statusBarHeight : 0}
        ]}>
            <View style={styles.loadingOverlay}></View>
            <Animated.View style={{transform: [{rotate: rotateData}], zIndex: 5}}>
                <FontAwesomeIcon icon={faSpinner} size={40} />
            </Animated.View>
        </View>
    )
}