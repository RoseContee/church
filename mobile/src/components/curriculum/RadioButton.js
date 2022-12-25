import React from 'react'
import { View } from 'react-native'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ checked, style }) => {
    return (
        <View style={[{width: 18, height: 18}, styles.bgActive, styles.borderPrimary, styles.br50, s.mr2, style]}>
            {checked && <View style={[{width: 12, height: 12, marginTop: 2, marginLeft: 2}, styles.bgPrimary, styles.br50]} />}
        </View>
    )
}