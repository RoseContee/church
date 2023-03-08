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
import db from '../../models/colouring'
import download from '../../libs/download'
import { isSM, isMD } from '../../libs/constants'

import openIcon from '../../assets/images/icons/curriculum2.png'
import favouriteIcon from '../../assets/images/icons/favourite.png'
import favouritedIcon from '../../assets/images/icons/favourite3.png'
import trashIcon from '../../assets/images/icons/trash.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, colouring, onDelete }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100
    const favouritePage = route && route.indexOf('Favourite') === 0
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
                    <Text
                        style={[
                            styles.fontGilroyExtraBold, styles.textActive, s.mb0,
                            isSM ? (portrait ? styles.fs14 : styles.fs20)
                            : isMD ? (portrait ? styles.fs15 : styles.fs24)
                            : (portrait ? styles.fs16 : styles.fs28),
                        ]}
                        onPress={openBook}
                    >
                        { colouring.lesson }
                    </Text>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite,
                        portrait ? styles.fs10 : (isSM ? styles.fs14 : isMD ? styles.fs17 : styles.fs20),
                    ]}>
                        { colouring.book }
                    </Text>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite, s.mtAuto,
                        portrait ? styles.fs12 : (isSM ? styles.fs16 : isMD ? styles.fs20 : styles.fs24),
                    ]}>
                        { colouring.chapter }
                    </Text>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite,
                        portrait ? styles.fs12 : (isSM ? styles.fs16 : isMD ? styles.fs20 : styles.fs24),
                    ]}>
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
                            height={
                                isSM ? 20
                                : isMD ? 27
                                : 35
                            }
                            onPress={openBook}
                        />
                        {
                            favouritePage &&
                            <ScalableImage source={trashIcon}
                                height={
                                    isSM ? 20
                                    : isMD ? 27
                                    : 35
                                }
                                onPress={removeColouring}
                            />
                            ||
                            <TouchableOpacity onPress={toggleFavourite}>
                                <Image source={favourite ? favouritedIcon : favouriteIcon}
                                    style={{
                                        width: isSM ? 20
                                            : isMD ? 27
                                            : 35,
                                        height: isSM ? 20
                                            : isMD ? 27
                                            : 35
                                    }}
                                />
                            </TouchableOpacity>
                        }
                    </View>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite, styles.textRight, s.mtAuto,
                        isSM ? (portrait ? styles.fs10 : styles.fs12)
                        : isMD ? (portrait ? styles.fs11 : styles.fs16)
                        : (portrait ? styles.fs12 : styles.fs20)
                    ]}>
                        Page#: { colouring.real_page }
                    </Text>
                </View>
            </View>
        </View>
    )
}