import React, { useEffect, useState } from 'react'
import {
    Platform,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import store from '../store'
import { APP_VERSION, APP_DEVELOPER, isSM, isMD, FS_STEP } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/about.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const isIOS = Platform.OS === 'ios',
        fs_step = store.getState().setting.font_size * FS_STEP
    const [version, setVersionVal] = useState('')
    const [updated, setUpdatedVal] = useState('')
    const [about, setAboutVal] = useState('')
    const [developer, setDeveloperVal] = useState('')

    useEffect(() => {
        updateData()
        const unsubscribe = store.subscribe(() => {
            updateData()
        })
        return () => {
            unsubscribe()
        }
    }, [])

    const updateData = () => {
        const setting = store.getState().setting
        setVersionVal(setting.version || APP_VERSION)
        setUpdatedVal(setting.about_updated)
        setAboutVal(setting.about)
        setDeveloperVal(setting.developer || APP_DEVELOPER)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'ABOUT'}>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step}
            ]}>
                VERSION
            </Text>
            <Text style={[
                styles.fontGilroyMedium, styles.textActive,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step}
            ]}>
                { version }
            </Text>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step},
                s.mt3
            ]}>
                LAST UPDATE
            </Text>
            <Text style={[
                styles.fontGilroyMedium, styles.textActive,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step}
            ]}>
                { updated }
            </Text>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step},
                s.mt3
            ]}>
                ABOUT
            </Text>
            {
                about &&
                about.split("\n").map((paragraph, index) => {
                    if (!paragraph.trim() && isIOS) {
                        return (
                            <React.Fragment key={index} />
                        )
                    }
                    return (
                        <Text key={index}
                            style={[
                                styles.fontGilroyMedium, styles.textActive,
                                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step},
                                s.mb2
                            ]}
                        >
                            { paragraph }
                        </Text>
                    )
                })
                ||
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step},
                    s.mb2
                ]} />
            }
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step},
                s.mt1
            ]}>
                ABOUT DEVELOPER
            </Text>
            {
                developer &&
                developer.split("\n").map((item, index) => {
                    return (
                        <Text key={index}
                            style={[
                                styles.fontGilroyMedium, styles.textActive,
                                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step}
                            ]}
                        >
                            { item }
                        </Text>
                    )
                })
                ||
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step}
                ]} />
            }
        </Layouts>
    )
}
