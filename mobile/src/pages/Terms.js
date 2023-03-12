import React, { useEffect, useState } from 'react'
import {
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import store from '../store'
import { isSM, isMD } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/about.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const [updated, setUpdatedVal] = useState('')
    const [terms, setTermsVal] = useState('')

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
        setUpdatedVal(setting.terms_updated)
        setTermsVal(setting.terms)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'TERMS OF USE'}>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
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
                TERMS OF USE
            </Text>
            {
                terms &&
                terms.split("\n").map((paragraph, index) => {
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
        </Layouts>
    )
}
