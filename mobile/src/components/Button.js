import React from 'react'
import {
    useWindowDimensions,
    TouchableOpacity,
    Text
} from 'react-native'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ onPress, title, buttonColor, textColor, style }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity style={[styles.btn, buttonColor, s.px2, s.py1, style]} onPress={onPress}>
            <Text style={[styles.btnText, portrait ? styles.fs10 : styles.fs12, textColor]}>
                { title }
            </Text>
        </TouchableOpacity>
    )
}