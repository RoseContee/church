import React, { useEffect } from 'react'
import {
    useWindowDimensions,
    BackHandler,
    View,
    TouchableOpacity,
    Text
} from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import ImageIcon from 'react-native-scalable-image'
import Layouts from '../components/Layouts'

import logo from '../assets/images/logo/logo.png'
import curriculum from '../assets/images/icons/main-menu/curriculum.png'
import servantsPrep from '../assets/images/icons/main-menu/servants-prep.png'
import hymnsOfPraise from '../assets/images/icons/main-menu/hymns-of-praise.png'
import contemporary from '../assets/images/icons/main-menu/contemporary.png'
import churchAgape from '../assets/images/icons/main-menu/church-agape.png'
import spiritualSubjects from '../assets/images/icons/main-menu/spiritual-subjects.png'
import coloring from '../assets/images/icons/main-menu/coloring.png'
import hymnsSongs from '../assets/images/icons/main-menu/hymns-songs.png'
import videos from '../assets/images/icons/main-menu/videos.png'
import sermonettes from '../assets/images/icons/main-menu/sermonettes.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

let isHome

const MenuItem = ({ onPress, icon, text }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity onPress={onPress}
            style={[
                s.alignItemsCenter, s.mt3,
                {width: (vw100 - c.SPACER * (portrait ? 4 : 5 * 3)) / (portrait ? 3 : 5)}
            ]}
        >
            <ImageIcon source={icon} height={portrait ? 80 : 70} />
            <Text style={[styles.fontGilroyBold, styles.textActive, s.textCenter, s.small, s.mt2]}>
                { text }
            </Text>
        </TouchableOpacity>
    )
}

export default ({ navigation, route }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const isFocused = useIsFocused()

    useEffect(() => {
        isHome = isFocused
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            () => {
                isHome && BackHandler.exitApp()
            },
        )
        return () => backHandler.remove()
    }, [])

    useEffect(() => {
        isHome = isFocused
    }, [isFocused])

    const openPage = (page, category) => navigation.navigate(page, {category: category})

    return (
        <Layouts navigation={navigation} route={route.name}>
            <View style={[
                s.alignItemsCenter,
                portrait ? [s.mt4, {marginBottom: c.SPACER * 4}] : {marginTop: -c.SPACER * 2.5}
            ]}
        >
                <ImageIcon source={logo} width={portrait ? 200 : 120} />
            </View>
            <View style={[s.flexRow, s.flexWrap, s.justifyContentCenter, !portrait && s.px5]}>
                <MenuItem onPress={() => openPage('Curriculum')} icon={curriculum} text={'Curriculum'} />
                <MenuItem onPress={() => openPage('Book', 2)} icon={servantsPrep} text={"Servant's Prep"} />
                <MenuItem onPress={() => openPage('Book', 3)} icon={hymnsOfPraise} text={'Hymns of Praise'} />
                <MenuItem onPress={() => openPage('Book', 4)} icon={contemporary} text={'Contemporary'} />
                <MenuItem onPress={() => openPage('Book', 5)} icon={churchAgape} text={'Church Agape'} />
                <MenuItem onPress={() => openPage('Book', 6)} icon={spiritualSubjects} text={'Spiritual Subjects'} />
                <MenuItem onPress={() => openPage('Coloring')} icon={coloring} text={'Coloring'} />
                <MenuItem onPress={() => openPage('HymnsSongs')} icon={hymnsSongs} text={'Hymns & Songs'} />
                <MenuItem onPress={() => openPage('Videos')} icon={videos} text={'Videos'} />
                <MenuItem onPress={() => openPage('Sermonettes')} icon={sermonettes} text={'Sermonettes'} />
            </View>
            <View style={portrait ? s.mt5 : s.mt4}>
                <Text style={[styles.copyright]}>CPSSC 2.356V</Text>
                <Text style={[styles.copyright]}>Copyright 2022, Coptic SSC, All Rights Reserved.</Text>
            </View>
        </Layouts>
    )
}