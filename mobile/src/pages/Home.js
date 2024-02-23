import React, { useEffect, useState } from 'react'
import {
    useWindowDimensions,
    View,
    Text,
    Platform
} from 'react-native'
import NetInfo from '@react-native-community/netinfo'
import { useConfirm } from 'react-native-confirm-dialog'
import SplashScreen from 'react-native-splash-screen'
import ScalableImage from 'react-native-scalable-image'
import Layouts from '../components/Layouts'
import MenuItem from '../components/menu/MainMenu'
import Button from '../components/Button'
import store from '../store'
import settingDB from '../models/setting'
import bookDB from '../models/book'
import download from '../libs/download'
import { isSM, isMD, FS_STEP } from '../libs/constants' 

import logo from '../assets/images/logo/logo.png'
import curriculumIcon from '../assets/images/icons/main-menu/curriculum.png'
import servantsPrepIcon from '../assets/images/icons/main-menu/servants-prep.png'
import hymnsOfPraiseIcon from '../assets/images/icons/main-menu/hymns-of-praise.png'
import contemporaryIcon from '../assets/images/icons/main-menu/contemporary.png'
import churchAgapeIcon from '../assets/images/icons/main-menu/church-agape.png'
import spiritualSubjectsIcon from '../assets/images/icons/main-menu/spiritual-subjects.png'
import patrologyIcon from '../assets/images/icons/main-menu/patrology.png'
import specialIcon from '../assets/images/icons/main-menu/special.png'
import colouringIcon from '../assets/images/icons/main-menu/colouring.png'
import hymnsSongsIcon from '../assets/images/icons/main-menu/hymns-songs.png'
import videosIcon from '../assets/images/icons/main-menu/videos.png'
import sermonettesIcon from '../assets/images/icons/main-menu/sermonettes.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({ navigation, route }) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        isIOS = Platform.OS === 'ios',
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        confirm = useConfirm()

    const [screen, setScreenVal] = useState(0)
    const [version, setVersionVal] = useState('')

    useEffect(() => {
        initAPP()

        setTimeout(() => SplashScreen.hide(), 100)
    }, [])

    const initAPP = async () => {
        settingDB.getSetting([
            'version', 'developer',
            'about', 'about_updated',
            'contact_us', 'support',
            'terms', 'terms_updated',
            'privacy', 'privacy_updated',
            'font_size'
        ]).then(setting => {
            store.dispatch({
                type: 'setting/saveSetting',
                payload: setting
            })
        })
        download.setting().then(setting => {
            if (!setting) return
            settingDB.saveSetting(setting)
            store.dispatch({
                type: 'setting/saveSetting',
                payload: setting
            })
        })
        download.checkChanges().then(async changes => {
            if (!changes.includes('books')) {
                const books = await bookDB.select(null, ['id', 'downloaded'])
                for (let i = 0; i < books.length; i++) {
                    const book = books[i]
                    if (!book.downloaded || !await download.fileExists(book.downloaded)) {
                        changes += 'books,'
                        break
                    }
                }
            }
            console.log('Check Changes = ', changes)
            if (!changes) return
            const state = await NetInfo.fetch()
            if (state.type != 'wifi' || !state.isConnected) { //|| !state.isInternetReachable
                confirm({
                    title: 'ALERT!',
                    titleStyle: {textAlign: 'center', fontSize: 20 + fs_step},
                    body: 'Connect to WiFi on your device to get updated data.',
                    bodyStyle: {textAlign: 'center', fontSize: 13 + fs_step},
                    actions: dismiss => (
                        <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentCenter]}>
                            <Button key={0} title="Download" active={true} onPress={() => {getChanges(changes); dismiss()}} />
                            <Button key={1} title="Cancel" style={[s.ml3]} onPress={dismiss} />
                        </View>
                    )
                })
                return
            }
            getChanges(changes)
        })
    }

    const getChanges = changes => {
        download.getChanges(changes)
    }

    const openPage = (page, category) => navigation.navigate(page, {category: category})

    return (
        <Layouts navigation={navigation} route={route.name} changeVersion={setVersionVal}
            homeScreen={screen} onHomeBack={() => setScreenVal(0)}
        >
            <View style={[{minHeight: '100%'}]}>
                <View style={[
                    s.alignItemsCenter, s.mt1,
                    {
                        paddingTop: c.SPACER * (
                                        isSM ? (portrait ? 1 : .25)
                                        : isMD ? (portrait ? 1.5 : .5)
                                        : (portrait ? 2.5 : 1.5)
                                    )
                                    + ( isSM ? 20 : isMD ? 27 : 35 ),
                        marginBottom: isSM ? c.SPACERS[1]
                                    : isMD ? c.SPACERS[2]
                                    : c.SPACERS[3]
                    }
                ]}>
                    <ScalableImage source={logo}
                        width={
                            isSM ? (portrait ? 140 : 80)
                            : isMD ? (portrait ? 170 : 100)
                            : (portrait ? 200 : 120)
                        }
                    />
                </View>
                <View style={[s.flexRow, s.flexWrap, s.justifyContentCenter, s.mb4]}>
                    <MenuItem route={route.name} icon={curriculumIcon} text={'Curriculum'}
                        onPress={() => openPage('Book', 1)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={servantsPrepIcon} text={"Servant's Prep"}
                        onPress={() => openPage('Book', 2)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={hymnsOfPraiseIcon} text={'Hymns of Praise'}
                        onPress={() => openPage('Book', 3)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={contemporaryIcon} text={'Contemporary'}
                        onPress={() => openPage('Book', 4)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={churchAgapeIcon} text={'Church Agape'}
                        onPress={() => openPage('Book', 5)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={spiritualSubjectsIcon} text={'Spiritual Subjects'}
                        onPress={() => openPage('Book', 6)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={patrologyIcon} text={'Patrology'}
                        onPress={() => openPage('Book', 7)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={specialIcon} text={"Kids' Corner"}
                        onPress={() => setScreenVal(1)} hidden={screen > 0}
                    />
                    <MenuItem route={route.name} icon={colouringIcon} text={'Colouring'}
                        onPress={() => openPage('Colouring')} hidden={screen != 1}
                    />
                    <MenuItem route={route.name} icon={hymnsSongsIcon} text={'Hymns & Songs'}
                        onPress={() => openPage('Songs')} hidden={screen != 1}
                    />
                    <MenuItem route={route.name} icon={videosIcon} text={'Videos'}
                        onPress={() => openPage('Videos')} hidden={screen != 1}
                    />
                    <MenuItem route={route.name} icon={sermonettesIcon} text={'Sermonettes'}
                        onPress={() => openPage('Sermonettes')} hidden={screen != 1}
                    />
                </View>
                <View style={[s.mtAuto, portrait && !isIOS && s.pb3, !portrait && s.pb3]}>
                    <Text style={[styles.copyright]}>
                        { version }
                    </Text>
                    <Text style={[styles.copyright]}>
                        © { new Date().getFullYear() } Coptic SSC. All Rights Reserved.
                    </Text>
                </View>
            </View>
        </Layouts>
    )
}