import React, { useEffect, useState } from 'react'
import {
    useWindowDimensions,
    View,
    ImageBackground,
    ScrollView,
    TouchableOpacity,
    Text,
    Image,
    TextInput,
    Linking,
    Platform
} from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { getStatusBarHeight } from 'react-native-status-bar-height'
import { ConfirmProvider } from 'react-native-confirm-dialog'
import ScalableImage from 'react-native-scalable-image'
import Pdf from 'react-native-pdf'
import SidebarMenu from './menu/SidebarMenu'
import Loading from './Loading'
import BottombarMenu from './menu/BottombarMenu'
import store from '../store'
import {
    StatusBarHeight, SidebarWidth, APP_VERSION, isSM, isMD, FS_STEP
} from '../libs/constants'
import { sleep } from '../libs/utils'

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

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../libs/styles'

export default ({
    children, navigation, route, titleIcon, title, curriculum, selectedBook,
    homeScreen, onHomeBack,
    loading, scrollRef, onScroll,
    hideSearchBox, playingMedia,
    onBack, openCurriculum,
    onChangeText, onSubmit, changeVersion,
}) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        isIOS = Platform.OS === 'ios',
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        statusBarHeight = StatusBarHeight(),
        insets = useSafeAreaInsets(),
        homePage = route === 'Home'
console.log(inserts)
    const [version, setVersionVal] = useState('')
    const [sidebarPosition, setSidebarPositionVal] = useState(-SidebarWidth)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const app_version = store.getState().setting.version || APP_VERSION
            setVersionVal(app_version)
            changeVersion && changeVersion(app_version)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    const goHome = () => {
        navigation.navigate('Home')
    }

    const openBookInBrowser = () => {
        openLinkinBrowser(selectedBook.url)
    }

    const openLinkinBrowser = uri => {
        Linking.openURL(uri)
    }

    const toggleSidebarMenu = async () => {
        let step = -27 * 5, position = sidebarPosition
        if (sidebarPosition) step = -step
        do {
            position += step
            if (position > 0) position = 0
            else if (position < -SidebarWidth) position = -SidebarWidth
            setSidebarPositionVal(position)
            await sleep(5)
        } while (-SidebarWidth < position && position < 0)
    }

    const onPressSidebarMenu = page => {
        openPage(page)
        setSidebarPositionVal(-SidebarWidth)
    }

    const openPage = page => {
        if (page == 'Curriculum') navigation.navigate('Book', {category: 1})
        else navigation.navigate(page)
    }

    let titleWidth
    if (!homePage) {
        if (portrait) {
            titleWidth = vw100
                        - (
                            isSM ? (portrait ? c.SPACERS[2] : c.SPACERS[3])
                            : isMD ? (portrait ? c.SPACERS[3] : c.SPACERS[4])
                            : (portrait ? c.SPACERS[4] : c.SPACERS[5])
                        ) * 2
                        - (isSM ? 15 : isMD ? 16 : 27)
            if (title === 'CURRICULUM') {
                titleWidth -= c.SPACERS[1]
                            + (
                                isSM ? (20 + c.SPACERS[1] + 20)
                                : isMD ? (27 + c.SPACERS[1] + 27)
                                : (35 + c.SPACERS[2] + 35)
                            )
            }
        } else {
            titleWidth = vw100 / 2
                        - (
                            isIOS ? statusBarHeight
                            : (
                                isSM ? (portrait ? c.SPACERS[2] : c.SPACERS[3])
                                : isMD ? (portrait ? c.SPACERS[3] : c.SPACERS[4])
                                : (portrait ? c.SPACERS[4] : c.SPACERS[5])
                            )
                        )
                        - (isSM ? 15 : isMD ? 16 : 27)
        }
    }

    return (
        <ConfirmProvider>
            <ImageBackground style={{backgroundColor: '#741d15'}}
                source={portrait ? backgroundPortrait : backgroundLandscape}
                resizeMode="cover"
            >
                {
                    loading &&
                    <Loading />
                }
                { /* Sidebar Menu Start */ }
                {
                    sidebarPosition !== -SidebarWidth &&
                    <SidebarMenu style={{
                            right: sidebarPosition, width: sidebarPosition ? SidebarWidth : '100%'
                        }}
                        version={version}
                        onCloseMenu={toggleSidebarMenu}
                        onPressSidebarMenu={onPressSidebarMenu}
                    />
                }
                { /* Sidebar Menu End */ }
                <SafeAreaView>
                    <View style={[
                        isIOS && !portrait ? {height: vh100} : s.h100
                    ]}>
                        { /* Header Start */ }
                        {
                            homePage &&
                            <View style={[
                                    s.flexRow, s.justifyContentBetween, s.alignItemsCenter,
                                    {position: 'absolute', width: '100%', zIndex: 1},
                                    (isSM ? s.pt2 : isMD ? s.pt3 : s.pt4),
                                    (
                                        isSM ? (portrait ? s.px2 : s.px3)
                                        : isMD ? (portrait ? s.px3 : s.px4)
                                        : (portrait ? s.px4 : s.px5)
                                    ),
                                    isIOS && !portrait && {paddingRight: 0}
                                ]}>
                                <View style={[
                                        s.flexRow, s.justifyContentStart, s.alignItemsCenter
                                    ]}>
                                    {
                                        homeScreen > 0 &&
                                        <ScalableImage source={backIcon}
                                            height={isSM ? 18 : isMD ? 22 : 30}
                                            onPress={() => onHomeBack()}
                                        />
                                    }
                                </View>
                                <View style={[
                                        s.flexRow, s.justifyContentEnd, s.alignItemsCenter
                                    ]}>
                                    <ScalableImage source={heartIcon}
                                        style={isSM || isMD ? s.mr3 : s.mr4}
                                        height={isSM ? 20 : isMD ? 27 : 35}
                                        onPress={() => openPage('Favourites')}
                                    />
                                    <ScalableImage source={menuIcon}
                                        height={isSM ? 18 : isMD ? 22 : 30}
                                        onPress={toggleSidebarMenu}
                                    />
                                </View>
                            </View>
                            ||
                            <View style={[
                                (!isIOS || portrait) && (
                                    isSM ? (portrait ? s.px2 : s.px3)
                                    : isMD ? (portrait ? s.px3 : s.px4)
                                    : (portrait ? s.px4 : s.px5)
                                )
                            ]}>
                                <View style={[
                                    styles.headerBackground,
                                    {
                                        top: isIOS && portrait ? -statusBarHeight : 0,
                                        left: isIOS && !portrait ? -statusBarHeight : 0,
                                        width: vw100,
                                        height: (isSM ? (portrait ? 41 + 20 + 35 : 33 + 30)
                                                : isMD ? (portrait ? 50 + 27 + 40 : 33 + 35)
                                                : (portrait ? 70 + 35 + 60 : 55 + 50))
                                            + (isIOS && portrait ? statusBarHeight : 0)
                                    }
                                ]}>
                                    <Image source={portrait ? backgroundPortraitHeader : backgroundLandscapeHeader}
                                        style={[styles.headerBackground, {width: vw100, height: '100%', bottom: 0}]}
                                    />
                                </View>
                                <View style={[
                                    s.flexRow, s.justifyContentEnd, s.alignItemsCenter,
                                    {
                                        height: isSM ? (portrait ? 41 : 33)
                                                : isMD ? (portrait ? 50 : 33)
                                                : (portrait ? 70 : 55)
                                    }
                                ]}>
                                    <View style={[
                                        styles.logo,
                                        {
                                            height: isSM ? (portrait ? 41 : 33)
                                                    : isMD ? (portrait ? 50 : 33)
                                                    : (portrait ? 70 : 55)
                                        }
                                    ]}>
                                        <ScalableImage source={logo}
                                            width={isSM || isMD ? (portrait ? 80 : 55) : 95}
                                            onPress={goHome}
                                        />
                                    </View>
                                    <View style={[s.w100, s.flexRow, s.justifyContentBetween, s.alignItemsCenter]}>
                                        <View style={[s.flexRow, s.alignItemsCenter]}>
                                            <TouchableOpacity onPress={() => onBack ? onBack() : navigation.goBack()}
                                                style={[
                                                    isSM || isMD ? [s.ml0, s.mr2] : [s.ml2, s.mr3],
                                                    s.pr3
                                                ]}
                                            >
                                                <ScalableImage source={backIcon}
                                                    height={isSM ? 18 : isMD ? 22 : 30}
                                                />
                                            </TouchableOpacity>
                                            {
                                                selectedBook &&
                                                <ScalableImage source={browserIcon}
                                                    height={isSM ? 20 : isMD ? 27 : 35}
                                                    onPress={openBookInBrowser}
                                                />
                                            }
                                        </View>
                                        <View style={[s.flexRow, s.alignItemsCenter]}>
                                            {
                                                title === 'CURRICULUM' && !portrait &&
                                                <TouchableOpacity onPress={() => openCurriculum('list')}>
                                                    <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                        style={[
                                                            {
                                                                width: isSM ? 20 : isMD ? 27 : 35,
                                                                height: isSM ? 20 : isMD ? 27 : 35
                                                            },
                                                            isSM || isMD ? s.mr3 : s.mr4
                                                        ]}
                                                    />
                                                </TouchableOpacity>
                                            }
                                            {
                                                title === 'CURRICULUM' && !portrait &&
                                                <TouchableOpacity onPress={() => openCurriculum('search')}>
                                                    <Image source={curriculum !== 'list' ? searchActiveIcon : searchIcon}
                                                        style={[
                                                            {
                                                                width: isSM ? 20 : isMD ? 27 : 35,
                                                                height: isSM ? 20 : isMD ? 27 : 35
                                                            },
                                                            isSM || isMD ? s.mr3 : s.mr4
                                                        ]}
                                                    />
                                                </TouchableOpacity>
                                            }
                                            {
                                                selectedBook &&
                                                <ScalableImage source={heartIcon}
                                                    height={isSM ? 20 : isMD ? 27 : 35}
                                                    style={isSM || isMD ? s.mr3 : s.mr4}
                                                    onPress={() => openPage('Favourites')}
                                                />
                                            }
                                            <ScalableImage source={menuIcon}
                                                height={isSM ? 18 : isMD ? 22 : 30}
                                                onPress={toggleSidebarMenu}
                                            />
                                        </View>
                                    </View>
                                </View>
                                {
                                    !selectedBook && portrait &&
                                    <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentBetween]}>
                                        <View style={[s.flexRow, s.alignItemsCenter]}>
                                            <ScalableImage source={titleIcon}
                                                height={isSM ? 15 : isMD ? 16 : 27}
                                            />
                                            <Text style={[
                                                styles.headerTitle, s.pl1,
                                                {
                                                    fontSize: isSM ? 18 : isMD ? 21 : 33,
                                                    width: titleWidth
                                                }
                                            ]}>
                                                { title }
                                            </Text>
                                        </View>
                                        {
                                            title === 'CURRICULUM' &&
                                            <View style={[s.flexRow, s.alignItemsCenter]}>
                                                <TouchableOpacity onPress={() => openCurriculum('list')}>
                                                    <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                        style={[
                                                            {
                                                                width: isSM ? 20 : isMD ? 27 : 35,
                                                                height: isSM ? 20 : isMD ? 27 : 35
                                                            },
                                                            isSM || isMD ? s.mr1 : s.mr2
                                                        ]}
                                                    />
                                                </TouchableOpacity>
                                                <TouchableOpacity onPress={() => openCurriculum('search')}>
                                                    <Image source={curriculum !== 'list' ? searchActiveIcon : searchIcon}
                                                        style={[
                                                            {
                                                                width: isSM ? 20 : isMD ? 27 : 35,
                                                                height: isSM ? 20 : isMD ? 27 : 35
                                                            }
                                                        ]}
                                                    />
                                                </TouchableOpacity>
                                            </View>
                                        }
                                    </View>
                                }
                                {
                                    !playingMedia &&
                                    <View style={[
                                        s.flexRow, s.alignItemsCenter,
                                        {
                                            minHeight: isSM ? (portrait ? 40 : 35)
                                                    : isMD ? (portrait ? 49 : 42)
                                                    : (portrait ? 70 : 60)
                                        },
                                        selectedBook && {display: 'none'}
                                    ]}>
                                        {
                                            !portrait &&
                                            <View style={[
                                                s.col, s.flexRow, s.justifyContentStart, s.alignItemsCenter, s.p0,
                                                {marginTop: -c.SPACERS[1]}
                                            ]}>
                                                <ScalableImage source={titleIcon}
                                                    height={isSM ? 15 : isMD ? 16 : 27}
                                                />
                                                <Text style={[
                                                    styles.headerTitle, s.pl1,
                                                    {
                                                        fontSize: isSM ? 18 : isMD ? 21 : 33,
                                                        width: titleWidth
                                                    }
                                                ]}>
                                                    { title }
                                                </Text>
                                            </View>
                                        }
                                        {
                                            ![
                                                'Downloads', 'Favourites', 'About', 'Contact',
                                                'Support', 'Terms', 'Privacy', 'Settings'
                                            ].includes(route) && !hideSearchBox &&
                                            <View style={[
                                                (
                                                    portrait ? s.w100
                                                    : [s.col, s.pl1, s.pr0]
                                                )
                                            ]}>
                                                <TextInput
                                                    style={[
                                                        styles.fontGilroyMedium, styles.textBlack, s.bgWhite, styles.br30,
                                                        {fontSize: (isSM ? 10 : 14) + fs_step},
                                                        (
                                                            isSM ? {height: 30}
                                                            : isMD ? {height: 35}
                                                            : {height: 50}
                                                        ),
                                                        {
                                                            paddingLeft: c.SPACER * (isSM || isMD ? .8 : 1) + (isSM ? 10 : isMD ? 15 : 20) + c.SPACERS[1]
                                                        },
                                                        s.pr3
                                                    ]}
                                                    returnKeyType="search" returnKeyLabel="search"
                                                    placeholder="What Topic Are You Looking for?"
                                                    placeholderTextColor={'#AEAFB3'}
                                                    onChangeText={text => onChangeText && onChangeText(text)}
                                                    onSubmitEditing={({nativeEvent: {text}}) => onSubmit && onSubmit(text)}
                                                />
                                                <ScalableImage source={magnicIcon}
                                                    width={isSM ? 10 : isMD ? 15 : 20}
                                                    style={[
                                                        styles.absolute,
                                                        {marginTop: c.SPACER * (isSM || isMD ? .7 : 1)},
                                                        {marginLeft: c.SPACER * (isSM || isMD ? .8 : 1)}
                                                    ]}
                                                />
                                            </View>
                                        }
                                    </View>
                                }
                            </View>
                        }
                        { /* Header End */ }

                        {
                            selectedBook &&
                            <Pdf source={{uri: selectedBook.path}}
                                fitPolicy={0} spacing={3}
                                style={[styles.bgTransparent, s.h100]}
                                page={selectedBook.page || 1}
                                onPressLink={openLinkinBrowser}
                            />
                        }

                        <ScrollView ref={scrollRef}
                            scrollEventThrottle={400}
                            onScroll={e => onScroll && onScroll(e.nativeEvent)}
                            style={[
                                s.w100, s.h100,
                                (!isIOS || portrait) &&
                                (
                                    isSM ? (portrait ? s.px2 : s.px3)
                                    : isMD ? (portrait ? s.px3 : s.px4)
                                    : (portrait ? s.px4 : s.px5)
                                ),
                                !homePage && s.mb1,
                                selectedBook && {display: 'none'}
                            ]}
                        >
                            { children }
                        </ScrollView>

                        { /* Bottom Menu Start */ }
                        {
                            !homePage && (!playingMedia || portrait) && !selectedBook &&
                            <BottombarMenu onPress={openPage}
                                style={{
                                    marginLeft: isIOS && !portrait ? -statusBarHeight : 0,
                                    marginBottom: isIOS && portrait ? -statusBarHeight : 0
                                }}
                            />
                        }
                        { /* Bottom Menu End */ }
                    </View>
                </SafeAreaView>
            </ImageBackground>
        </ConfirmProvider>
    )
}
