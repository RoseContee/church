import React from 'react'
import {
    TouchableOpacity, Text
} from 'react-native'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s } = bootstrapStyleSheet
import styles from '../libs/styles'
import { useOrientation as portrait } from '../libs/utils'

export default ({ onPress, title, buttonColor, textColor, style }) => {
    return (
        <TouchableOpacity style={[styles.btn, buttonColor, s.px2, s.py1, style]} onPress={onPress}>
            <Text style={[styles.btnText, portrait() ? styles.fs10 : styles.fs12, textColor]}>
                { title }
            </Text>
        </TouchableOpacity>
    )
}