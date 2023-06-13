import React, { useEffect, useState } from 'react'
import {
    useWindowDimensions,
    View,
    Text,
    TouchableOpacity,
    Image
} from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import Pdf from 'react-native-pdf'
import Hr from '../Hr'
import store from '../../store'
import db from '../../models/colouring'
import download from '../../libs/download'
import { isSM, isMD, FS_STEP } from '../../libs/constants'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favouriteIcon from '../../assets/images/icons/favourite.png'
import favouritedIcon from '../../assets/images/icons/favourite3.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, colouring, onDelete }) => {
    const fs_step = store.getState().setting.font_size * FS_STEP,
        {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        favouritePage = route && route.indexOf('Favourite') === 0
    const [path, setPathVal] = useState(null)
    const [favourite, setFavouriteVal] = useState(!!colouring.favourite)

    useEffect(() => {
        const checkDownloaded = async () => {
            let path = colouring.downloaded
            if (await download.fileExists(path)) path = `file://${path}`
            else path = colouring.default_path
            setPathVal(path)
        }
        checkDownloaded()
    }, [])

    const openBook = () => {
        navigation.navigate('ViewBook', {
            path: path,
            page: colouring.page,
            url: colouring.link
        })
    }

    const toggleFavourite = () => {
        db.update({id: colouring.id}, {favourite: favourite ? 0 : 1})
            .then(() => setFavouriteVal(!favourite))
    }

    const removeColouring = () => {
        db.update({id: colouring.id}, {favourite: 0})
            .then(() => onDelete(colouring.id))
    }

    return (
        <View>
            <Hr style={[isSM && s.my2]} />
            <View style={[s.flexRow]}>
                <TouchableOpacity
                    style={[
                        s.col3, s.justifyContentCenter, s.alignItemsCenter, s.pl0, s.pr0
                    ]}
                    onPress={openBook}
                >
                    {
                        path &&
                        <Pdf source={{uri: path}}
                            fitPolicy={0} enablePaging={true}
                            style={[
                                styles.bgTransparent,
                                {
                                    width: vw100 / 11 * 2 - (portrait ? 0 : c.SPACER),
                                    height: (vw100 / 11 * 2 - (portrait ? 0 : c.SPACER)) * 1.4
                                },
                                styles.colorBorder
                            ]}
                            page={colouring.page}
                        />
                    }
                </TouchableOpacity>
                <View style={[
                    s.col6, s.dFlex, s.flexColumn, s.pl1, s.pr1
                ]}>
                    <Text style={[
                            styles.fontGilroyExtraBold, styles.textActive,
                            {fontSize: (isSM ? (portrait ? 14 : 20) : isMD ? (portrait ? 15 : 24) : (portrait ? 16 : 28)) + fs_step},
                            s.mb0
                        ]}
                        onPress={openBook}
                    >
                        { colouring.lesson }
                    </Text>
                    <Text style={[
                            styles.fontGilroySemiBold, s.textWhite,
                            {fontSize: (portrait ? 10 : (isSM ? 14 : isMD ? 17 : 20)) + fs_step}
                        ]}
                        onPress={openBook}
                    >
                        { colouring.book }
                    </Text>
                    <Text style={[
                            styles.fontGilroySemiBold, s.textWhite,
                            {fontSize: (portrait ? 12 : (isSM ? 16 : isMD ? 20 : 24)) + fs_step},
                            s.mtAuto
                        ]}
                        onPress={openBook}
                    >
                        { colouring.chapter }
                    </Text>
                    <Text style={[
                            styles.fontGilroySemiBold, s.textWhite,
                            {fontSize: (portrait ? 12 : (isSM ? 16 : isMD ? 20 : 24)) + fs_step}
                        ]}
                        onPress={openBook}
                    >
                        { colouring.section }
                    </Text>
                </View>
                <View style={[
                    portrait ? s.col3 : s.col2,
                    s.dFlex, s.flexColumn, s.pl0, s.pr0
                ]}>
                    <View style={[s.flexRow, s.justifyContentEnd]}>
                        <ScalableImage source={openIcon}
                            style={[isSM || isMD ? s.mr1 : s.mr2]}
                            height={isSM ? 20 : isMD ? 27 : 35}
                            onPress={openBook}
                        />
                        {
                            favouritePage &&
                            <ScalableImage source={trashIcon}
                                height={isSM ? 20 : isMD ? 27 : 35}
                                onPress={removeColouring}
                            />
                            ||
                            <TouchableOpacity onPress={toggleFavourite}>
                                <Image source={favourite ? favouritedIcon : favouriteIcon}
                                    style={{
                                        width: isSM ? 20 : isMD ? 27 : 35,
                                        height: isSM ? 20 : isMD ? 27 : 35
                                    }}
                                />
                            </TouchableOpacity>
                        }
                    </View>
                    <Text style={[
                            styles.fontGilroySemiBold, s.textWhite, styles.textRight,
                            {fontSize: (isSM ? (portrait ? 10 : 12) : isMD ? (portrait ? 11 : 16) : (portrait ? 12 : 20)) + fs_step},
                            s.mtAuto
                        ]}
                        onPress={openBook}
                    >
                        Page#: { colouring.real_page }
                    </Text>
                </View>
            </View>
        </View>
    )
}