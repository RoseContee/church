import React from 'react'
import {
    PermissionsAndroid,
    useWindowDimensions,
    View,
    TouchableOpacity,
    Text
} from 'react-native'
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

const MenuItem = ({ onPress, icon, text }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity onPress={onPress}
            style={[s.alignItemsCenter, s.mt4, {width: (vw100 - c.SPACER * (portrait ? 4 : 5 * 2)) / (portrait ? 3 : 5)}]}
        >
            <ImageIcon source={icon} height={80} />
            <Text style={[styles.textActive, s.textCenter, s.small, s.mt2]}>{ text }</Text>
        </TouchableOpacity>
    )
}

export default ({ navigation, route }) => {
    const requestStoragePermission = async () => {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE, {
                    buttonNegative: "Cancel",
                    buttonPositive: "OK"
            })
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                console.log('GRANTED')
            } else {
                console.log('DENIED')
            }
        } catch (err) {
            console.warn(err)
        }
    }
    requestStoragePermission()

    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const openPage = page => navigation.navigate(page)
    
    return (
        <Layouts navigation={navigation} route={route.name}>
            <View style={[s.alignItemsCenter, portrait ? s.my4 : {marginTop: -c.SPACER * 2}]}>
                <ImageIcon source={logo} width={200} />
            </View>
            <View style={[s.flexRow, s.flexWrap, s.justifyContentCenter]}>
                <MenuItem onPress={() => openPage('Curriculum')} icon={curriculum} text={'Curriculum'} />
                <MenuItem onPress={() => openPage('ServantsPrep')} icon={servantsPrep} text={"Servant's Prep"} />
                <MenuItem onPress={() => openPage('HymnsOfP raise')} icon={hymnsOfPraise} text={'Hymns of Praise'} />
                <MenuItem onPress={() => openPage('Contemporary')} icon={contemporary} text={'Contemporary'} />
                <MenuItem onPress={() => openPage('ChurchAgape')} icon={churchAgape} text={'Church Agape'} />
                <MenuItem onPress={() => openPage('SpiritualSubjects')} icon={spiritualSubjects} text={'Spiritual Subjects'} />
                <MenuItem onPress={() => openPage('Coloring')} icon={coloring} text={'Coloring'} />
                <MenuItem onPress={() => openPage('HymnsSongs')} icon={hymnsSongs} text={'Hymns & Songs'} />
                <MenuItem onPress={() => openPage('Videos')} icon={videos} text={'Videos'} />
                <MenuItem onPress={() => openPage('Sermonettes')} icon={sermonettes} text={'Sermonettes'} />
            </View>
            <View style={[s.mt5, s.mb3]}>
                <Text style={[styles.copyright]}>CPSSC 2.356V</Text>
                <Text style={[styles.copyright]}>Copyright 2022, Coptic SSC, All Rights Reserved.</Text>
            </View>
        </Layouts>
    )
}