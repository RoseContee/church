import React, { useEffect, useState } from 'react'
import {
    Platform,
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import store from '../store'
import { isSM, isMD, FS_STEP } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/about.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const isIOS = Platform.OS === 'ios',
        fs_step = store.getState().setting.font_size * FS_STEP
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
        console.log(setting.terms)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={'TERMS OF USE'}>
            <Text style={[
                styles.fontGilroyExtraBold, s.textWhite,
                {fontSize: (isSM ? 14 : isMD ? 16 : 18) + fs_step}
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
                TERMS OF USE
            </Text>
            {
                terms &&
                terms.split("\n").map((paragraph, index) => {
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
        </Layouts>
    )
}
