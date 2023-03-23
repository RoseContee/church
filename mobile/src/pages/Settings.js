import React, { useEffect, useState } from 'react'
import {
    Text,
    TouchableOpacity
} from 'react-native'
import Layouts from '../components/Layouts'
import RadioButton from '../components/curriculum/RadioButton'
import store from '../store'
import settingDB from '../models/setting'
import { isSM, isMD, FS_STEP } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/settings.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const [fontSize, setFontSizeVal] = useState()

    useEffect(() => {
        updateSetting()
        const unsubscribe = store.subscribe(() => {
            updateSetting()
        })
        return () => {
            unsubscribe()
        }
    }, [])

    const updateSetting = () => {
        const setting = store.getState().setting
        setFontSizeVal(setting.font_size)
    }

    const onFontSizeChange = size => {
        settingDB.saveSetting('font_size', size)
        store.dispatch({
            type: 'setting/saveSetting',
            payload: {font_size: size}
        })
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'Settings'}>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
                {fontSize: isSM ? 14 : isMD ? 16 : 18}
            ]}>
                Font Size
            </Text>
            <TouchableOpacity style={[s.flexRow, s.alignItemsCenter, s.mt2]}
                onPress={() => onFontSizeChange(null)}
            >
                <RadioButton checked={fontSize} />
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: isSM ? 14 : isMD ? 16 : 18}
                ]}>
                    Default
                </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.flexRow, s.alignItemsCenter, s.mt2]}
                onPress={() => onFontSizeChange(1)}
            >
                <RadioButton checked={fontSize != 1} />
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: (isSM ? 14 : isMD ? 16 : 18) + 1 * FS_STEP}
                ]}>
                    Medium
                </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.flexRow, s.alignItemsCenter, s.mt2]}
                onPress={() => onFontSizeChange(2)}
            >
                <RadioButton checked={fontSize != 2} />
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: (isSM ? 14 : isMD ? 16 : 18) + 2 * FS_STEP}
                ]}>
                    Large
                </Text>
            </TouchableOpacity>
        </Layouts>
    )
}
