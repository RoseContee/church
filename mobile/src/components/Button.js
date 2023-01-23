import React from 'react'
import {
    useWindowDimensions,
    TouchableOpacity,
    Text
} from 'react-native'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ title, active, onPress, style }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity
            style={[
                styles.btn, active && styles.btnActive, s.px3,
                {paddingTop: c.SPACER * .3, paddingBottom: c.SPACER * .3},
                style
            ]}
            onPress={onPress}
        >
            <Text style={[
                styles.fontGilroyMedium,
                styles.textActive, styles.fs10, active && styles.textPrimary
            ]}>
                { title }
            </Text>
        </TouchableOpacity>
    )
}