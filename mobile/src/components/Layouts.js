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
import ScalableImage from 'react-native-scalable-image'
import SidebarMenu from './menu/SidebarMenu'
import Loading from './Loading'
import BottombarMenu from './menu/BottombarMenu'
import store from '../store'
import {
    SidebarWidth, BottombarPortraitHeight, BottombarLandscapeHeight,
    APP_VERSION, APP_DEVELOPER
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
    children, navigation, route, titleIcon, title,
    loading, scrollRef, onScroll, setScrollHeight,
    onBack, openCurriculum, onOpenBrowser,
    hideSearchBox, placeholder, onChangeText, onSubmit,
    changeVersion,
}) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        bottombarHeight = portrait ? BottombarPortraitHeight : BottombarLandscapeHeight,
        homePage = route === 'Home'

    const [version, setVersionVal] = useState('')
    const [curriculum, setCurriculumVal] = useState('list')
    const [sidebarPosition, setSidebarPositionVal] = useState(-SidebarWidth)

    useEffect(() => {
        updateVersion()
    }, [])

    store.subscribe(() => {
        updateVersion()
    })

    const updateVersion = () => {
        const app_version = store.getState().setting.version || APP_VERSION
        setVersionVal(app_version)
        changeVersion && changeVersion(app_version)
    }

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

    const openCurriculumPage = page => {
        openCurriculum(page)
        setCurriculumVal(page)
    }

    const openPage = page => {
        if (page == 'Curriculum') navigation.navigate('Book', {category: 1})
        else navigation.navigate(page)
    }

    let titleWidth = 0
    if (!homePage) {
        titleWidth = vw100 - (portrait ? c.SPACERS[4] : c.SPACERS[5]) * 2
        if (title === 'CURRICULUM') titleWidth -= c.SPACERS[1] + 35 + c.SPACERS[2] + 35
    }

    return (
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
                    <View style={[{width: vw100, paddingTop: portrait ? c.SPACER * 2.5 : c.SPACERS[4]},
                        portrait ? s.px4 : s.px5,
                        homePage && {position: 'absolute', top: 0, left: 0, zIndex: 1},
                    ]}>
                        {
                            homePage &&
                            <View style={[s.flexRow, s.justifyContentEnd, s.alignItemsCenter]}>
                                <ScalableImage source={heartIcon} height={35} style={s.mr3}
                                    onPress={() => openPage('Favorites')}
                                />
                                <ScalableImage source={menuIcon} height={30}
                                    onPress={toggleSidebarMenu}
                                />
                            </View>
                        }
                        {
                            !homePage &&
                            <View style={[styles.headerBackground,
                                {width: vw100, height: (portrait ? c.SPACER * 2.5 + 75 : c.SPACERS[4] + 40) + 35 + c.SPACER * (portrait ? 1.2 : -2) + 40},
                            ]}>
                                <Image source={portrait ? backgroundPortraitHeader : backgroundLandscapeHeader}
                                    style={[styles.headerBackground, {width: vw100, height: '100%', bottom: 0}]}
                                />
                            </View>
                        }
                        {
                            !homePage &&
                            <View style={[{height: portrait ? 75 : 40}]}>
                                <View style={[styles.logo, {top: -c.SPACERS[2]}]}>
                                    <ScalableImage source={logo} width={95} />
                                </View>
                                <View style={[s.flexRow, s.justifyContentBetween, s.alignItemsCenter, s.mt1]}>
                                    <TouchableOpacity style={[s.ml2, s.pr3]}
                                        onPress={() => onBack ? onBack() : navigation.goBack()}
                                    >
                                        <ScalableImage source={backIcon} height={30} />
                                    </TouchableOpacity>
                                    <View style={[s.flexRow, s.alignItemsCenter]}>
                                        {
                                            title === 'CURRICULUM' && !portrait &&
                                            <TouchableOpacity onPress={() => openCurriculumPage('list')}>
                                                <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                    style={[{width: 35, height: 35}, s.mr3]}
                                                />
                                            </TouchableOpacity>
                                        }
                                        {
                                            title === 'CURRICULUM' && !portrait &&
                                            <TouchableOpacity onPress={() => openCurriculumPage('search')}>
                                                <Image source={curriculum !== 'list' ? searchActiveIcon : searchIcon}
                                                    style={[{width: 35, height: 35}, s.mr3]}
                                                />
                                            </TouchableOpacity>
                                        }
                                        {
                                            route === 'ViewBook' && !portrait &&
                                            <ScalableImage source={browserIcon} height={35} style={s.mr3}
                                                onPress={onOpenBrowser}
                                            />
                                        }
                                        <ScalableImage source={heartIcon} height={35} style={s.mr3}
                                            onPress={() => openPage('Favorites')}
                                        />
                                        <ScalableImage source={menuIcon} height={30}
                                            onPress={toggleSidebarMenu}
                                        />
                                    </View>
                                </View>
                            </View>
                        }
                        {
                            !homePage &&
                            <View style={[s.flexRow, s.alignItemsCenter,
                                route !== 'ViewBook' ? s.justifyContentBetween : s.justifyContentEnd,
                            ]}>
                                {
                                    route !== 'ViewBook' &&
                                    <View style={[s.flexRow, s.alignItemsCenter, {width: titleWidth}]}>
                                        <ScalableImage source={titleIcon} height={26} />
                                        <Text style={[styles.headerTitle, s.ml1]}>{ title }</Text>
                                    </View>
                                }
                                {
                                    title === 'CURRICULUM' && portrait &&
                                    <View style={[s.flexRow, s.alignItemsCenter]}>
                                        <TouchableOpacity onPress={() => openCurriculumPage('list')}>
                                            <Image source={curriculum === 'list' ? bookActiveIcon : bookIcon}
                                                style={[{width: 35, height: 35}, s.mr2]}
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
                                    route === 'ViewBook' && portrait &&
                                    <ScalableImage source={browserIcon} height={35}
                                        onPress={onOpenBrowser}
                                    />
                                }
                            </View>
                        }
                        {
                            !homePage &&
                            <View style={[{marginTop: c.SPACER * (portrait ? 1.2 : -2), height: 49},
                                !portrait && {marginLeft: 'auto', width: vw100 / 2 - c.SPACER * 3}
                            ]}>
                                {
                                    !['Downloads', 'Favorites', 'ViewBook', 'About', 'Terms'].includes(route) && !hideSearchBox &&
                                    <View>
                                        <TextInput style={[styles.fontGilroyMedium, styles.textBlack, s.bgWhite, styles.fs12, styles.br30, s.pl5, s.pr3]}
                                            returnKeyType="search" returnKeyLabel="search"
                                            placeholder={placeholder || 'Search Keyword'}
                                            onChangeText={text => onChangeText && onChangeText(text)}
                                            onSubmitEditing={({nativeEvent: {text}}) => onSubmit && onSubmit(text)}
                                        />
                                        <ScalableImage source={magnicIcon} width={20} style={[styles.absolute, s.mt3, s.ml3]} />
                                    </View>
                                }
                            </View>
                        }
                    </View>
                    { /* Header End */ }

                    <ScrollView ref={scrollRef} onScroll={({nativeEvent}) => onScroll && onScroll(nativeEvent)} scrollEventThrottle={400}
                        onLayout={({nativeEvent: {layout: {height}}}) => setScrollHeight && setScrollHeight(height)}
                        style={[
                            {width: vw100}, s.h100, portrait ? s.px4 : s.px5,
                            !homePage && [s.my1, route == 'ViewBook' && {marginTop: -(c.SPACER * (portrait ? 1.2 : -2) + 49 - 10)}]
                        ]}
                    >
                        {
                            !['Downloads', 'Favorites', 'ViewBook', 'About', 'Terms'].includes(route) &&
                            <View style={{marginTop: c.SPACER * (portrait ? 1.25 : 0.5)}} />
                        }
                        { children }
                    </ScrollView>

                    { /* Bottom Menu Start */ }
                    {
                        !homePage &&
                        <BottombarMenu version={version} onPress={openPage} />
                    }
                    { /* Bottom Menu End */ }
                </View>
            </ImageBackground>
        </SafeAreaView>
    )
}
