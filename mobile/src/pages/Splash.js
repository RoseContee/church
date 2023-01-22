import React, { useEffect,useState } from 'react'
import {
    useWindowDimensions,
    ImageBackground,
    View,
    Text
} from 'react-native'
import download from '../libs/download'

import splashPortrait from '../assets/images/splash-portrait.png'
import splashLandscape from '../assets/images/splash-landscape.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let checked = false

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const [downloading, setDownloadingVal] = useState(false)
    const [left, setLeftVal] = useState(-40)

    const gotoHome = () => navigation.navigate('Home')

    useEffect(() => {
        setTimeout(() => {
            !checked && download.existsDB().then(exist => exist && gotoHome())
        }, 5000)
        download.checkChanges().then(data => {
            if (!data) return alert('Please check your network connection!')
            checked = true
            if (!data.changes) {
                gotoHome()
            } else {
                setDownloadingVal(true)
                download.getChanges(data.changes).then(gotoHome)
            }
        })
    }, [])

    const step = 10
    useEffect(() => {
        setTimeout(() => {
            if (left + step > 200) setLeftVal(-40)
            else setLeftVal(left + step)
        }, 100)
    }, [left])

    return (
        <ImageBackground source={portrait ? splashPortrait : splashLandscape} resizeMode="cover">
            <View style={[s.h100]}>
                {
                    downloading &&
                    <View style={[styles.splashOvelay]}>
                        <View>
                            <Text style={[s.textCenter, s.textWhite, s.mb1]}>Downloading...</Text>
                            <View style={styles.splashProgressBar}>
                                <View style={[
                                    styles.splashProgress,
                                    {
                                        left: left < 0 ? 0 : left,
                                        width: left < 0 ? 40 + left : left > 160 ? 200 - left : 40
                                    }
                                ]} />
                            </View>
                        </View>
                    </View>
                    ||
                    <></>
                }
            </View>
        </ImageBackground>
    )
}