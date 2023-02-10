import React, { useEffect, useState } from 'react'
import {
    Text
} from 'react-native'
import Layouts from '../components/Layouts'
import store from '../store'
import { APP_VERSION, APP_DEVELOPER } from '../libs/constants'

import titleIcon from '../assets/images/icons/header/song.png'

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
    }, [])

    store.subscribe(() => {
        updateData()
    })

    const updateData = () => {
        const setting = store.getState().setting
        setVersionVal(setting.version || APP_VERSION)
        setUpdatedVal(setting.about_updated)
        setAboutVal(setting.about)
        setDeveloperVal(setting.developer || APP_DEVELOPER)
    }

    return (
        <Layouts navigation={navigation} route={route.name} titleIcon={titleIcon} title={"ABOUT"}>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite]}>VERSION</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>{ version }</Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>LAST UPDATE</Text>
            <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>{ updated }</Text>
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt3]}>ABOUT</Text>
            {
                about &&
                about.split("\n").map((paragraph, index) => {
                    return <Text key={index} style={[s.h5, styles.fontGilroyMedium, styles.textActive, s.mb2]}>
                        { paragraph }
                    </Text>
                })
                ||
                <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive, s.mb2]} />
            }
            <Text style={[s.h5, styles.fontGilroyExtraBold, s.textWhite, s.mt1]}>ABOUT DEVELOPER</Text>
            {
                developer &&
                developer.split("\n").map((item, index) => {
                    return <Text key={index} style={[s.h5, styles.fontGilroyMedium, styles.textActive]}>
                        { item }
                    </Text>
                })
                ||
                <Text style={[s.h5, styles.fontGilroyMedium, styles.textActive]} />
            }
        </Layouts>
    )
}
