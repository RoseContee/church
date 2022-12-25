import React from 'react'
import { View } from 'react-native'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons/faCheck'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ checked, style }) => {
    return (
        <View style={[{width: 16, height: 16}, styles.bgActive, styles.borderPrimary, s.mr2, style]}>
            {checked && <FontAwesomeIcon icon={faCheck} style={[{width: 12, height: 12}, styles.textPrimary]} />}
        </View>
    )
}