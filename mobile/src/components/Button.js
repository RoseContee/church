import React from 'react'
import {
    useWindowDimensions,
    TouchableOpacity,
    Text
} from 'react-native'
import store from '../store'
import { FS_STEP } from '../libs/constants'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ title, active, onPress, style }) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity onPress={onPress}
            style={[
                styles.btn, active && styles.btnActive, s.px3,
                {paddingTop: c.SPACER * .3, paddingBottom: c.SPACER * .3},
                style
            ]}
        >
            <Text style={[
                styles.fontGilroyMedium, styles.textActive,
                {fontSize: 10 + fs_step},
                active && styles.textPrimary
            ]}>
                { title }
            </Text>
        </TouchableOpacity>
    )
}