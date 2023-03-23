import React from 'react'
import { View } from 'react-native'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons/faCheck'
import { isSM, isMD } from '../../libs/constants'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ checked, style }) => {
    const size = isSM ? 14 : isMD ? 14 : 16

    return (
        <View style={[{width: size, height: size}, styles.bgActive, styles.borderPrimary, s.mr2, style]}>
            {
                checked &&
                <FontAwesomeIcon icon={faCheck} style={[styles.textPrimary]} />
            }
        </View>
    )
}