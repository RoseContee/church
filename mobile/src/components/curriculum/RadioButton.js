import React from 'react'
import { View } from 'react-native'
import { isSM, isMD } from '../../libs/constants'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ checked, style }) => {
    const size = isSM ? 14 : isMD ? 14 : 18,
        checkedSize = isSM ? 10 : isMD ? 10 : 12,
        margin = isSM ? 1 : isMD ? 1 : 2

    return (
        <View style={[{width: size, height: size}, styles.bgActive, styles.borderPrimary, styles.br50, s.mr2, style]}>
            {
                checked &&
                <View style={[
                    {width: checkedSize, height: checkedSize, marginTop: margin, marginLeft: margin},
                    styles.bgPrimary, styles.br50
                ]}/>
            }
        </View>
    )
}