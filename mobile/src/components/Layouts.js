import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    ImageBackground,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Text
} from 'react-native'
import DropShadow from 'react-native-drop-shadow'
import ImageIcon from 'react-native-scalable-image'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight'
import { faTimes } from '@fortawesome/free-solid-svg-icons/faTimes'

import sidebarLogo from '../assets/images/icons/sidebar/logo.png'
import sidebarHomeIcon from '../assets/images/icons/sidebar/home.png'
import sidebarAboutIcon from '../assets/images/icons/sidebar/about.png'
import sidebarDownloadIcon from '../assets/images/icons/sidebar/download.png'
import sidebarFavoriteIcon from '../assets/images/icons/sidebar/favorite.png'
import backgroundPortrait from '../assets/images/background-portrait.png'
import backgroundLandscape from '../assets/images/background-landscape.png'
import backgroundPortraitHeader from '../assets/images/background-portrait-header.png'
import backgroundLandscapeHeader from '../assets/images/background-landscape-header.png'
import logo from '../assets/images/logo/logo-main.png'
import backIcon from '../assets/images/icons/header/back.png'
import heartIcon from '../assets/images/icons/header/heart.png'
import menuIcon from '../assets/images/icons/header/menu.png'
import bookIcon from '../assets/images/icons/header/book.png'
import bookActiveIcon from '../assets/images/icons/header/book-active.png'
import searchIcon from '../assets/images/icons/header/search.png'
import searchActiveIcon from '../assets/images/icons/header/search-active.png'
import browserIcon from '../assets/images/icons/header/browser.png'
import bottomHomeIcon from '../assets/images/icons/bottom/home.png'
import bottomCurriculumIcon from '../assets/images/icons/bottom/curriculum.png'
import bottomDownloadIcon from '../assets/images/icons/bottom/download.png'
import bottomFavoriteIcon from '../assets/images/icons/bottom/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'
import { sleep } from '../libs/utils'

const sidebarWidth = 270, bottombarHeight = 80

const SidebarMenuItem = ({ onPress, icon, text }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100

    return (
        <TouchableOpacity style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.pt2, portrait ? s.mt4 : s.mt2]}
            onPress={() => onPress()}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                <ImageIcon source={icon} width={30} />
                <Text style={[s.h4, s.fontWeightBold, styles.textActive, s.ml3, s.mb0]}>{ text }</Text>
            </View>
            <FontAwesomeIcon icon={faChevronRight} style={styles.textActive} />
        </TouchableOpacity>
    )
}

const BottomMenuItem = ({ onPress, icon, text }) => {
    return (
        <TouchableOpacity onPress={() => onPress()} style={[s.alignItemsCenter]}>
            <ImageIcon source={icon} height={25} />
            <Text style={[styles.textActive]}>{ text }</Text>
        </TouchableOpacity>
    )
}

export default ({ children, navigation, route, goBack, titleIcon, title }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const mainPage = route === 'Home'
    const openPage = page => navigation.navigate(page)

    const [sidebarPosition, changeSidebarPositionVal] = useState(-sidebarWidth)
    const toggleMenu = async () => {
        let step = -27 * 5, position = sidebarPosition
        if (sidebarPosition) step = -step
        do {
            position += step
            if (position > 0) position = 0
            else if (position < -sidebarWidth) position = -sidebarWidth
            changeSidebarPositionVal(position)
            await sleep(10)
        } while (-sidebarWidth < position && position < 0)
    }

    return (
        <ImageBackground source={portrait ? backgroundPortrait : backgroundLandscape} resizeMode="cover">
            { /* Sidebar Menu Start */ }
            <DropShadow style={[styles.sidebar, {left: sidebarPosition}, sidebarPosition === -sidebarWidth && s.dNone]}>
                <View style={[styles.sidebarOverlay, {width: vw100 + sidebarWidth}]}></View>
                <View style={[styles.sidebarContainer, {width: sidebarWidth}]}>
                    <View style={[s.flexRow, s.justifyContentEnd, s.pr3, s.pt4]}>
                        <TouchableOpacity onPress={() => toggleMenu()}>
                            <FontAwesomeIcon icon={faTimes} style={styles.textActive} size={30} />
                        </TouchableOpacity>
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, portrait && s.mt4]}>
                        <ImageIcon source={sidebarLogo} width={180} />
                    </View>
                    <View style={[s.pl5, s.pr3, s.mt3]}>
                        <SidebarMenuItem icon={sidebarHomeIcon} text={'Home'}
                            onPress={() => {openPage('Home'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                        <SidebarMenuItem icon={sidebarAboutIcon} text={'About'}
                            onPress={() => {openPage('About'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                        <SidebarMenuItem icon={sidebarDownloadIcon} text={'Downloads'}
                            onPress={() => {openPage('Downloads'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                        <SidebarMenuItem icon={sidebarFavoriteIcon} text={'Favorites'}
                            onPress={() => {openPage('Favorites'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                    </View>
                </View>
            </DropShadow>
            { /* Sidebar Menu End */ }
            <SafeAreaView style={[{marginLeft: sidebarPosition + sidebarWidth}]}>
                <ScrollView style={[s.h100, {width: vw100}]}>
                    <View style={[s.pt4, portrait ? s.px4 : s.px5]}>
                        { /* Header Start */ }
                        {
                            !mainPage &&
                            <ImageIcon source={portrait ? backgroundPortraitHeader : backgroundLandscapeHeader}
                                width={vw100} style={[styles.headerBackground, {top: portrait ? -45 : -2}]}
                            />
                        }
                        <View style={[mainPage ? (s.flexRow, s.justifyContentEnd) : {height: portrait ? 70 : 40}]}>
                            {
                                !mainPage &&
                                <View style={[styles.logo]}>
                                    <ImageIcon source={logo} width={100} />
                                </View>
                            }
                            <View style={[s.flexRow, mainPage ? s.justifyContentEnd : s.justifyContentBetween, s.alignItemsCenter, s.mt1]}>
                                {
                                    !mainPage &&
                                    <TouchableOpacity onPress={() => goBack ? goBack() : navigation.goBack()}>
                                        <ImageIcon source={backIcon} height={25} style={[]} />
                                    </TouchableOpacity>
                                }
                                <View style={[s.flexRow, s.alignItemsCenter]}>
                                    {
                                        ['Curriculum', 'CurriculumSearch'].includes(route) && !portrait &&
                                        <TouchableOpacity style={s.mr2} onPress={() => openPage('Curriculum')}>
                                            <ImageIcon source={route === 'Curriculum' ? bookActiveIcon : bookIcon} height={28} />
                                        </TouchableOpacity>
                                    }
                                    {
                                        ['Curriculum', 'CurriculumSearch'].includes(route) && !portrait &&
                                        <TouchableOpacity style={s.mr2} onPress={() => openPage('CurriculumSearch')}>
                                            <ImageIcon source={route === 'CurriculumSearch' ? searchActiveIcon : searchIcon} height={28} />
                                        </TouchableOpacity>
                                    }
                                    <TouchableOpacity style={s.mr2} onPress={() => openPage('Favorites')} >
                                        <ImageIcon source={heartIcon} height={30}/>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => toggleMenu()}>
                                        <ImageIcon source={menuIcon} height={25} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                        {
                            !mainPage &&
                            <View style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter]}>
                                <View style={[s.flexRow, s.alignItemsCenter]}>
                                    <ImageIcon source={titleIcon} height={26} />
                                    <Text style={[styles.headerTitle, s.ml2]}>{ title }</Text>
                                </View>
                                {
                                    ['Curriculum', 'CurriculumSearch'].includes(route) && portrait &&
                                    <View style={[s.flexRow]}>
                                        <TouchableOpacity style={s.mr2} onPress={() => openPage('Curriculum')}>
                                            <ImageIcon source={route === 'Curriculum' ? bookActiveIcon : bookIcon} height={28} />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => openPage('CurriculumSearch')}>
                                            <ImageIcon source={route === 'CurriculumSearch' ? searchActiveIcon : searchIcon} height={28} />
                                        </TouchableOpacity>
                                    </View>
                                }
                                {/* <TouchableOpacity style={s.ml2}>
                                    <ImageIcon source={browserIcon} height={28} />
                                </TouchableOpacity> */}
                            </View>
                        }
                        { /* Header End */ }

                        { children }

                        <View style={[{paddingBottom: bottombarHeight}, mainPage && s.dNone]}></View>

                    </View>
                </ScrollView>

                { /* Bottom Menu Start */ }
                <View style={[styles.bottomBar, {height: bottombarHeight}, mainPage && s.dNone, {width: vw100}]}>
                    <BottomMenuItem onPress={() => openPage('Home')} icon={bottomHomeIcon} text={'Home'} />
                    <BottomMenuItem onPress={() => openPage('Curriculum')} icon={bottomCurriculumIcon} text={'Curriculum'} />
                    <BottomMenuItem onPress={() => openPage('Downloads')} icon={bottomDownloadIcon} text={'Downloads'} />
                    <BottomMenuItem onPress={() => openPage('Favorites')} icon={bottomFavoriteIcon} text={'Favorites'} />
                </View>
                { /* Bottom Menu End */ }
            </SafeAreaView>
        </ImageBackground>
    )
}