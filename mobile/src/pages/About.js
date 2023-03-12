import React, { useEffect, useState } from 'react'
import {
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import store from '../store'
import { APP_VERSION, APP_DEVELOPER, isSM, isMD } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/about.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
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
                (
                    isSM ? styles.fs14
                    : isMD ? styles.fs16
                    : styles.fs18
                )
            ]}>
                VERSION
            </Text>
            <Text style={[
                styles.fontGilroyMedium, styles.textActive,
                (
                    isSM ? styles.fs14
                    : isMD ? styles.fs16
                    : styles.fs18
                )
            ]}>
                { version }
            </Text>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite, s.mt3,
                (
                    isSM ? styles.fs14
                    : isMD ? styles.fs16
                    : styles.fs18
                )
            ]}>
                LAST UPDATE
            </Text>
            <Text style={[
                styles.fontGilroyMedium, styles.textActive,
                (
                    isSM ? styles.fs14
                    : isMD ? styles.fs16
                    : styles.fs18
                )
            ]}>
                { updated }
            </Text>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite, s.mt3,
                (
                    isSM ? styles.fs14
                    : isMD ? styles.fs16
                    : styles.fs18
                )
            ]}>
                ABOUT
            </Text>
            {
                about &&
                about.split("\n").map((paragraph, index) => {
                    return (
                        <Text key={index}
                            style={[
                                styles.fontGilroyMedium, styles.textActive, s.mb2,
                                (
                                    isSM ? styles.fs14
                                    : isMD ? styles.fs16
                                    : styles.fs18
                                )
                            ]}
                        >
                            { paragraph }
                        </Text>
                    )
                })
                ||
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive, s.mb2,
                    (
                        isSM ? styles.fs14
                        : isMD ? styles.fs16
                        : styles.fs18
                    )
                ]} />
            }
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite, s.mt1,
                (
                    isSM ? styles.fs14
                    : isMD ? styles.fs16
                    : styles.fs18
                )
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
                                (
                                    isSM ? styles.fs14
                                    : isMD ? styles.fs16
                                    : styles.fs18
                                )
                            ]}
                        >
                            { item }
                        </Text>
                    )
                })
                ||
                <Text style={[
                    styles.fontGilroyMedium, styles.textActive,
                    (
                        isSM ? styles.fs14
                        : isMD ? styles.fs16
                        : styles.fs18
                    )
                ]} />
            }
        </Layouts>
    )
}
