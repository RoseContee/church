import React, { useEffect, useState } from 'react'
import {
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import store from '../store'

import titleIcon from '../assets/images/icons/header/song.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const [updated, setUpdatedVal] = useState('')
    const [terms, setTermsVal] = useState('')

    useEffect(() => {
        updateData()
    }, [])

    store.subscribe(() => {
        updateData()
    })

    const updateData = () => {
        const setting = store.getState().setting
        setUpdatedVal(setting.terms_updated)
        setTermsVal(setting.terms)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"TERMS OF USE"}>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>LAST UPDATE</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>{ updated }</Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>TERMS OF USE</Text>
            {
                terms &&
                terms.split("\n").map((paragraph, index) => {
                    return <Text key={index} style={[s.h5, styles.fontGilroyMedium, styles.textActive, s.mb2]}>
                        { paragraph }
                    </Text>
                })
                ||
                <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive, s.mb2]} />
            }
        </Layouts>
    )
}
