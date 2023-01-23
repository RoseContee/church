import React from 'react'
import { View } from 'react-native'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ style }) => {
    return (
        <View style={[styles.hr, s.my3, style]} />
    )
}