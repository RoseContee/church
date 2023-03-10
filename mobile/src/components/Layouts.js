import React, { useEffect, useState } from 'react'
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
import Toast from 'react-native-toast-notifications'
import { ConfirmProvider } from 'react-native-confirm-dialog'
import ScalableImage from 'react-native-scalable-image'
import SidebarMenu from './menu/SidebarMenu'
import Loading from './Loading'
import BottombarMenu from './menu/BottombarMenu'
import store from '../store'
import { SidebarWidth, APP_VERSION, isSM, isMD } from '../libs/constants'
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
    children, navigation, route, titleIcon, title, curriculum,
    loading, scrollRef, onScroll, setScrollHeight,
    hideSearchBox, playingMedia,
    onBack, openCurriculum, onOpenBrowser,
    onChangeText, onSubmit, changeVersion,
}) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        homePage = route === 'Home'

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

    const toggleSidebarMenu = async () => {
        let step = -27 * 5, position = sidebarPosition
        if (sidebarPosition) step = -step
        do {
            position += step
            if (position > 0) position = 0
            else if (position < -SidebarWidth) position = -SidebarWidth
            setSidebarPositionVal(position)
            await sleep(10)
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

    let titleWidth = 0, halfWidth = 0
    if (!homePage) {
        if (portrait) {
            titleWidth = vw100
                            - (
                                isSM ? (portrait ? c.SPACERS[2] : c.SPACERS[3])
                                : isMD ? (portrait ? c.SPACERS[3] : c.SPACERS[4])
                                : (portrait ? c.SPACERS[4] : c.SPACERS[5])
                            ) * 2
                            - c.SPACERS[1] - (isSM ? 20 : 26)
            if (title === 'CURRICULUM') {
                titleWidth -= c.SPACERS[1]
                                + (
                                    isSM ? (20 + c.SPACERS[1] + 20)
                                    : isMD ? (27 + c.SPACERS[1] + 27)
                                    : (35 + c.SPACERS[2] + 35)
                                )
            }
        } else {
            halfWidth = vw100 / 2 - (
                                isSM ? (portrait ? c.SPACERS[2] : c.SPACERS[3])
                                : isMD ? (portrait ? c.SPACERS[3] : c.SPACERS[4])
                                : (portrait ? c.SPACERS[4] : c.SPACERS[5])
                            ) - c.SPACERS[1]
        }
    }

    return (
        <ConfirmProvider>
            <SafeAreaView style={[s.h100, {backgroundColor: '#741d15'}]}>
                <ImageBackground source={portrait ? backgroundPortrait : backgroundLandscape} resizeMode="cover" style={s.h100}>
                    { /* Sidebar Menu Start */ }
                    {
                        sidebarPosition !== -SidebarWidth &&
                        <SidebarMenu style={{left: sidebarPosition}}
                            version={version}
                            onCloseMenu={toggleSidebarMenu}
                            onPressSidebarMenu={onPressSidebarMenu}
                        />
                    }
                    { /* Sidebar Menu End */ }
                    <View style={[{marginLeft: sidebarPosition + SidebarWidth}, s.h100]}>
                        {
                            loading &&
                            <Loading />
                        }
                        { /* Header Start */ }
                        <View style={[
                            {
                                width: vw100,
                                paddingTop: c.SPACER * (
                                                isSM ? (portrait ? 1 : .25)
                                                : (portrait ? 1.5 : .5)
                                            )
                            },
                            (
                                isSM ? (portrait ? s.px2 : s.px3)
                                : isMD ? (portrait ? s.px3 : s.px4)
                                : (portrait ? s.px4 : s.px5)
                            ),
                            homePage && {position: 'absolute', top: 0, left: 0, zIndex: 1},
                        ]}>
                            {
                                homePage &&
                                <View style={[s.flexRow, s.justifyContentEnd, s.alignItemsCenter]}>
                                    <ScalableImage source={heartIcon}
                                        style={isSM || isMD ? s.mr2 : s.mr3}
                                        height={
                                            isSM ? 20
                                            : isMD ? 27
                                            : 35
                                        }
                                        onPress={() => openPage('Favourites')}
                                    />
                                    <ScalableImage source={menuIcon}
                                        height={
                                            isSM ? 18
                                            : isMD ? 22
                                            : 30
                                        }
                                        onPress={toggleSidebarMenu}
                                    />
                                </View>
                                ||
                                <>
                                    <View style={[
                                        styles.headerBackground,
                                        {
                                            top: -1,
                                            width: vw100,
                                            height: isSM ? (portrait ? c.SPACER * 1 + 41 + 20 + 35 : c.SPACER * .25 + 33 + 30)
                                                    : isMD ? (portrait ? c.SPACER * 1.5 + 50 + 27 + 40 : c.SPACER * .5 + 33 + 35)
                                                    : (portrait ? c.SPACER * 1.5 + 70 + 35 + 60 : c.SPACER * .5 + 55 + 50)
                                        }
                                    ]}>
                                        <Image source={portrait ? backgroundPortraitHeader : backgroundLandscapeHeader}
                                            style={[styles.headerBackground, {width: vw100, height: '100%', bottom: 0}]}
                                        />
                                    </View>
                                    <View style={[
                                        {
                                            height: isSM ? (portrait ? 41 : 33)
                                                    : isMD ? (portrait ? 50 : 33)
                                                    : (portrait ? 70 : 55)
                                        }
                                    ]}>
                                        <View style={[
                                            styles.logo,
                                            {top: c.SPACER * (isSM || isMD ? (portrait ? -.5 : 0) : -.25)}
                                        ]}>
                                            <ScalableImage source={logo}
                                                width={
                                                    isSM || isMD ? (portrait ? 80 : 55) : 95
                                                }
                                            />
                                        </View>
                                        <View style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.mt1]}>
                                            <TouchableOpacity onPress={() => onBack ? onBack() : navigation.goBack()}
                                                style={[
                                                    isSM || isMD ? s.ml0 : s.ml2,
                                                    s.pr3
                                                ]}
                                            >
                                                <ScalableImage source={backIcon}
                                                    height={
                                                        isSM ? 18
                                                        : isMD ? 22
                                                        : 30
                                                    }
                                                />
                                            </TouchableOpacity>
                                            <View style={[s.flexRow, s.alignItemsCenter]}>
                                                {
                                                    title === 'CURRICULUM' && !portrait &&
                                                    <TouchableOpacity onPress={() => openCurriculum('list')}>
                                                        <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                            style={[
                                                                {
                                                                    width: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35,
                                                                    height: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35
                                                                },
                                                                isSM || isMD ? s.mr2 : s.mr3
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
                                                                    width: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35,
                                                                    height: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35
                                                                },
                                                                isSM || isMD ? s.mr2 : s.mr3
                                                            ]}
                                                        />
                                                    </TouchableOpacity>
                                                }
                                                {
                                                    route === 'ViewBook' && !portrait &&
                                                    <ScalableImage source={browserIcon}
                                                        height={
                                                            isSM ? 20
                                                            : isMD ? 27
                                                            : 35
                                                        }
                                                        style={isSM || isMD ? s.mr2 : s.mr3}
                                                        onPress={onOpenBrowser}
                                                    />
                                                }
                                                <ScalableImage source={heartIcon}
                                                    height={
                                                        isSM ? 20
                                                        : isMD ? 27
                                                        : 35
                                                    }
                                                    style={isSM || isMD ? s.mr2 : s.mr3}
                                                    onPress={() => openPage('Favourites')}
                                                />
                                                <ScalableImage source={menuIcon}
                                                    height={
                                                        isSM ? 18
                                                        : isMD ? 22
                                                        : 30
                                                    }
                                                    onPress={toggleSidebarMenu}
                                                />
                                            </View>
                                        </View>
                                    </View>
                                    {
                                        portrait &&
                                        <View style={[
                                            s.flexRow, s.alignItemsCenter,
                                            route !== 'ViewBook' ? s.justifyContentBetween : s.justifyContentEnd,
                                        ]}>
                                            {
                                                route !== 'ViewBook' &&
                                                <View style={[s.flexRow, s.alignItemsCenter]}>
                                                    <ScalableImage source={titleIcon}
                                                        height={
                                                            isSM ? 15
                                                            : isMD ? 16
                                                            : 27
                                                        }
                                                    />
                                                    <Text style={[
                                                        styles.headerTitle, s.ml1,
                                                        {width: titleWidth},
                                                        (
                                                            isSM ? styles.fs18
                                                            : isMD ? styles.fs21
                                                            : styles.fs33
                                                        )
                                                    ]}>
                                                        { title }
                                                    </Text>
                                                </View>
                                            }
                                            {
                                                title === 'CURRICULUM' &&
                                                <View style={[s.flexRow, s.alignItemsCenter]}>
                                                    <TouchableOpacity onPress={() => openCurriculum('list')}>
                                                        <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                            style={[
                                                                {
                                                                    width: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35,
                                                                    height: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35
                                                                },
                                                                isSM || isMD ? s.mr1 : s.mr2
                                                            ]}
                                                        />
                                                    </TouchableOpacity>
                                                    <TouchableOpacity onPress={() => openCurriculum('search')}>
                                                        <Image source={curriculum !== 'list' ? searchActiveIcon : searchIcon}
                                                            style={[
                                                                {
                                                                    width: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35,
                                                                    height: isSM ? 20
                                                                            : isMD ? 27
                                                                            : 35
                                                                }
                                                            ]}
                                                        />
                                                    </TouchableOpacity>
                                                </View>
                                            }
                                            {
                                                route === 'ViewBook' &&
                                                <ScalableImage source={browserIcon}
                                                    height={
                                                        isSM ? 20
                                                        : isMD ? 27
                                                        : 35
                                                    }
                                                    onPress={onOpenBrowser}
                                                />
                                            }
                                        </View>
                                    }
                                    {
                                        !playingMedia && route != 'ViewBook' &&
                                        <View style={[
                                            s.flexRow,
                                            portrait && s.alignItemsCenter,
                                            {
                                                height: isSM ? (portrait ? 40 : 35)
                                                        : isMD ? (portrait ? 49 : 42)
                                                        : (portrait ? 70 : 60)
                                            }
                                        ]}>
                                            {
                                                !portrait &&
                                                <View style={[{width: halfWidth}, s.mr1]}>
                                                    <View style={[
                                                        s.flexRow, s.alignItemsCenter,
                                                        {
                                                            marginTop: isSM ? -c.SPACERS[1]
                                                                        : isMD ? -c.SPACERS[2]
                                                                        : -c.SPACERS[3]
                                                        }
                                                    ]}>
                                                        <ScalableImage source={titleIcon}
                                                            height={
                                                                isSM ? 15
                                                                : isMD ? 16
                                                                : 27
                                                            }
                                                        />
                                                        <Text style={[
                                                            styles.headerTitle, s.ml1,
                                                            (
                                                                isSM ? styles.fs18
                                                                : isMD ? styles.fs21
                                                                : styles.fs33
                                                            ),
                                                            {
                                                                width: halfWidth
                                                                        - (
                                                                            isSM ? 15
                                                                            : isMD ? 16
                                                                            : 27
                                                                        )
                                                                        - c.SPACERS[1]
                                                            }
                                                        ]}>
                                                            { title }
                                                        </Text>
                                                    </View>
                                                </View>
                                            }
                                            {
                                                !['Downloads', 'Favourites', 'ViewBook', 'About', 'Terms', 'Privacy'].includes(route) && !hideSearchBox &&
                                                <View style={[
                                                    (
                                                        portrait ? s.w100
                                                        : [
                                                            s.ml1,
                                                            {
                                                                width: halfWidth,
                                                                marginTop: isSM ? 5
                                                                            : isMD ? 5
                                                                            : 10
                                                            }
                                                        ]
                                                    )
                                                ]}>
                                                    <TextInput
                                                        style={[
                                                            styles.fontGilroyMedium, styles.textBlack, s.bgWhite, styles.br30, s.pr3,
                                                            (
                                                                isSM ? {paddingTop: c.SPACER * .05, paddingBottom: c.SPACER * .05}
                                                                : isMD ? {paddingTop: c.SPACER * .3, paddingBottom: c.SPACER * .3}
                                                                : {}
                                                            ),
                                                            isSM ? styles.fs10 : styles.fs14,
                                                            {
                                                                paddingLeft: c.SPACER * (
                                                                                isSM ? 2
                                                                                : isMD ? 2.5
                                                                                : 3
                                                                            )
                                                            }
                                                        ]}
                                                        returnKeyType="search" returnKeyLabel="search"
                                                        placeholder="What Topic Are You Looking for?"
                                                        onChangeText={text => onChangeText && onChangeText(text)}
                                                        onSubmitEditing={({nativeEvent: {text}}) => onSubmit && onSubmit(text)}
                                                    />
                                                    <ScalableImage source={magnicIcon}
                                                        width={
                                                            isSM ? 10
                                                            : isMD ? 15
                                                            : 20
                                                        }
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
                                </>
                            }
                        </View>
                        { /* Header End */ }

                        <ScrollView ref={scrollRef} onScroll={({nativeEvent}) => onScroll && onScroll(nativeEvent)} scrollEventThrottle={400}
                            onLayout={({nativeEvent: {layout: {height}}}) => setScrollHeight && setScrollHeight(height)}
                            style={[
                                {width: vw100}, s.h100,
                                (
                                    isSM ? (portrait ? s.px2 : s.px3)
                                    : isMD ? (portrait ? s.px3 : s.px4)
                                    : (portrait ? s.px4 : s.px5)
                                ),
                                !homePage && s.mb1,
                                route == 'ViewBook' && s.mt1
                            ]}
                        >
                            { children }
                        </ScrollView>

                        { /* Bottom Menu Start */ }
                        {
                            !homePage && (!playingMedia || portrait) &&
                            <BottombarMenu onPress={openPage} />
                        }
                        { /* Bottom Menu End */ }
                    </View>
                    <Toast ref={ref => global['toast'] = ref} />
                </ImageBackground>
            </SafeAreaView>
        </ConfirmProvider>
    )
}
