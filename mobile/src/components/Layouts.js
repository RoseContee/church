import React, { useState } from 'react'
import {
    useWindowDimensions,
    View,
    ImageBackground,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Text,
    Image,
    TextInput
} from 'react-native'
import DropShadow from 'react-native-drop-shadow'
import ImageIcon from 'react-native-scalable-image'
import Loading from './Loading'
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
import magnicIcon from '../assets/images/icons/search.png'
import bottomHomeIcon from '../assets/images/icons/bottom/home.png'
import bottomCurriculumIcon from '../assets/images/icons/bottom/curriculum.png'
import bottomDownloadIcon from '../assets/images/icons/bottom/download.png'
import bottomFavoriteIcon from '../assets/images/icons/bottom/favorite.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'
import { sleep } from '../libs/utils'

const sidebarWidth = 270

const SidebarMenuItem = ({ onPress, icon, text, portrait }) => {
    return (
        <TouchableOpacity onPress={onPress}
            style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.pt2, portrait ? s.mt4 : s.mt2]}
        >
            <View style={[s.flexRow, s.alignItemsCenter]}>
                <ImageIcon source={icon} width={25} />
                <Text style={[s.h4, styles.fontGilroyExtraBold, styles.textActive, s.ml3, s.mb0]}>
                    { text }
                </Text>
            </View>
            <FontAwesomeIcon icon={faChevronRight} style={styles.textActive} />
        </TouchableOpacity>
    )
}

const BottomMenuItem = ({ onPress, icon, text, style }) => {
    return (
        <TouchableOpacity onPress={onPress} style={[s.alignItemsCenter, style]}>
            <ImageIcon source={icon} height={20} />
            <Text style={[styles.fontGilroySemiBold, styles.textActive, {fontSize: 12}]}>
                { text }
            </Text>
        </TouchableOpacity>
    )
}

export default ({
    children, navigation, route, titleIcon, title,
    loading, scrollRef, onScroll,
    onBack, openCurriculum, onOpenBook, onOpenBrowser,
    hideSearchBox, placeholder, onChangeText, onSubmit
}) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        bottombarHeight = portrait ? 80 : 60

    const mainPage = route === 'Home'
    const openPage = page => navigation.navigate(page)
    const [curriculum, setCurriculumVal] = useState('list')
    const openCurriculumPage = page => {
        openCurriculum(page)
        setCurriculumVal(page)
    }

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
                        <TouchableOpacity onPress={toggleMenu}>
                            <FontAwesomeIcon icon={faTimes} style={styles.textActive} size={40} />
                        </TouchableOpacity>
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, portrait && s.mt4]}>
                        <ImageIcon source={sidebarLogo} width={180} />
                    </View>
                    <View style={[s.pl5, s.pr3, s.mt3]}>
                        <SidebarMenuItem icon={sidebarHomeIcon} text={'Home'} portrait={portrait}
                            onPress={() => {openPage('Home'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                        <SidebarMenuItem icon={sidebarAboutIcon} text={'About'} portrait={portrait}
                            onPress={() => {openPage('About'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                        <SidebarMenuItem icon={sidebarDownloadIcon} text={'Downloads'} portrait={portrait}
                            onPress={() => {openPage('Downloads'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                        <SidebarMenuItem icon={sidebarFavoriteIcon} text={'Favorites'} portrait={portrait}
                            onPress={() => {openPage('Favorites'), changeSidebarPositionVal(-sidebarWidth)}}
                        />
                    </View>
                </View>
            </DropShadow>
            { /* Sidebar Menu End */ }
            <SafeAreaView style={[{marginLeft: sidebarPosition + sidebarWidth}]}>
                {
                    loading &&
                    <Loading />
                }
                <ScrollView style={[s.h100, {width: vw100}]}
                    ref={scrollRef}
                    onScroll={({nativeEvent}) => onScroll && onScroll(nativeEvent)} scrollEventThrottle={400}
                >
                    <View style={[portrait ? [{paddingTop: c.SPACER * 2.5}, s.px4] : [s.pt4, s.px5]]}>
                        { /* Header Start */ }
                        {
                            !mainPage &&
                            <ImageIcon source={portrait ? backgroundPortraitHeader : backgroundLandscapeHeader}
                                width={vw100}
                                style={[
                                    styles.headerBackground,
                                    {top: portrait ? (route === 'About' ? -55 : -10) : -2}
                                ]}
                            />
                        }
                        <View style={[mainPage ? (s.flexRow, s.justifyContentEnd) : {height: portrait ? 75 : 40}]}>
                            {
                                !mainPage &&
                                <View style={[styles.logo, {top: -c.SPACERS[2]}]}>
                                    <ImageIcon source={logo} width={95} />
                                </View>
                            }
                            <View style={[s.flexRow, mainPage ? s.justifyContentEnd : s.justifyContentBetween, s.alignItemsCenter, s.mt1]}>
                                {
                                    !mainPage &&
                                    <ImageIcon source={backIcon} height={30} style={[]}
                                        onPress={() => onBack ? onBack() : navigation.goBack()}
                                    />
                                }
                                <View style={[s.flexRow, s.alignItemsCenter]}>
                                    {
                                        route === 'Curriculum' && !portrait &&
                                        <TouchableOpacity onPress={() => openCurriculumPage('list')}>
                                            <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                style={[{width: 35, height: 35}, s.mr2]}
                                            />
                                        </TouchableOpacity>
                                    }
                                    {
                                        route === 'Curriculum' && !portrait &&
                                        <TouchableOpacity onPress={() => openCurriculumPage('search')}>
                                            <Image source={curriculum !== 'list' ? searchActiveIcon : searchIcon}
                                                style={[{width: 35, height: 35}, s.mr2]}
                                            />
                                        </TouchableOpacity>
                                    }
                                    {
                                        route === 'Book' && !portrait &&
                                        <ImageIcon source={bookActiveIcon} height={35} style={s.mr2}
                                            onPress={onOpenBook}
                                        />
                                    }
                                    {
                                        route === 'ViewBook' && !portrait &&
                                        <ImageIcon source={browserIcon} height={35} style={s.mr2}
                                            onPress={onOpenBrowser}
                                        />
                                    }
                                    <ImageIcon source={heartIcon} height={35} style={s.mr2}
                                        onPress={() => openPage('Favorites')}
                                    />
                                    <ImageIcon source={menuIcon} height={30}
                                        onPress={toggleMenu}
                                    />
                                </View>
                            </View>
                        </View>
                        {
                            !mainPage && route !== 'ViewBook' &&
                            <View style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter]}>
                                <View style={[
                                    s.flexRow, s.alignItemsCenter,
                                    {width: vw100 - 35 - (portrait ? c.SPACERS[4] : c.SPACERS[5]) * 2 - (route === 'Curriculum' ? 35 + c.SPACERS[2] : 0)}
                                ]}>
                                    <ImageIcon source={titleIcon} height={26} />
                                    <Text style={[styles.headerTitle, s.ml2]}>{ title }</Text>
                                </View>
                                {
                                    route === 'Curriculum' && portrait &&
                                    <View style={[s.flexRow]}>
                                        <TouchableOpacity onPress={() => openCurriculumPage('list')}>
                                            <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                style={[{width: 35, height: 35}, s.mr1]}
                                            />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => openCurriculumPage('search')}>
                                            <Image source={curriculum !== 'list' ? searchActiveIcon : searchIcon}
                                                style={[{width: 35, height: 35}]}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                }
                                {
                                    route === 'Book' && portrait &&
                                    <ImageIcon source={bookActiveIcon} height={35}
                                        onPress={onOpenBook}
                                    />
                                }
                            </View>
                        }
                        {
                            !['Home', 'Downloads', 'Favorites', 'ViewBook', 'About'].includes(route) && !hideSearchBox &&
                            <View style={[
                                portrait ? {marginTop: c.SPACER * 1.2} : {marginLeft: 'auto', marginTop: -c.SPACER * 2, width: vw100 / 2 - c.SPACER * 3}
                            ]}>
                                <TextInput style={[styles.fontGilroyMedium, s.bgWhite, styles.fs12, styles.br30, s.pl5, s.pr3]}
                                    returnKeyType="search" returnKeyLabel="search"
                                    placeholder={placeholder || 'Search Keyword'}
                                    onChangeText={text => onChangeText && onChangeText(text)}
                                    onSubmitEditing={({nativeEvent: {text}}) => onSubmit && onSubmit(text)}
                                />
                                <ImageIcon source={magnicIcon} width={20} style={[styles.absolute, s.mt3, s.ml3]} />
                            </View>
                        }
                        { /* Header End */ }

                        { children }

                        <View style={[{paddingBottom: bottombarHeight + 10}, (mainPage || route === 'ViewBook') && s.dNone]}></View>

                    </View>
                </ScrollView>

                { /* Bottom Menu Start */ }
                <View style={[
                    styles.bottomBar,
                    {width: vw100, height: bottombarHeight, justifyContent: portrait ? 'space-around' : 'center'},
                    mainPage && s.dNone
                ]}>
                    <BottomMenuItem onPress={() => openPage('Home')} icon={bottomHomeIcon} text={'Home'}
                        style={[!portrait && {marginRight: c.SPACER * 5.3}]}
                    />
                    <BottomMenuItem onPress={() => openPage('Curriculum')} icon={bottomCurriculumIcon} text={'Curriculum'}
                        style={[!portrait && {marginRight: c.SPACER * 5.3}]}
                    />
                    <BottomMenuItem onPress={() => openPage('Downloads')} icon={bottomDownloadIcon} text={'Downloads'}
                        style={[!portrait && {marginRight: c.SPACER * 5.3}]}
                    />
                    <BottomMenuItem onPress={() => openPage('Favorites')} icon={bottomFavoriteIcon} text={'Favorites'}
                    />
                </View>
                { /* Bottom Menu End */ }
            </SafeAreaView>
        </ImageBackground>
    )
}