import React, { useState } from 'react'
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Linking
} from 'react-native'
import store from '../../store'
import db from '../../models/sermonette'
import download from '../../libs/download'
import ImageIcon from 'react-native-scalable-image'
import Hr from '../Hr'

import downloadIcon from '../../assets/images/icons/download2.png'
import favoritIcon from '../../assets/images/icons/favorite.png'
import favoritedIcon from '../../assets/images/icons/favorite3.png'
import trashIcon from '../../assets/images/icons/trash.png'
import videoIcon from '../../assets/images/icons/video.png'
import playIcon from '../../assets/images/icons/play.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, sermonette, deleteSermonette, onPlay }) => {
    const favoritePage = route && route.indexOf('Favorite') === 0
    const downloadPage = route && route.indexOf('Download') === 0
    const [downloading, setDownloadingVal] = useState(false)
    const [downloadingProgress, setDownloadingProgressVal] = useState(0)
    const [downloaded, setDownloadedVal] = useState(!!sermonette.download)
    const [favorite, setFavoriteVal] = useState(!!sermonette.favorite)

    store.subscribe(() => {
        const sermonette = store.getState().sermonette
        const v = sermonette.find(el => el.id == sermonette.id)
        if (v) {
            if (v.progress == 100) {
                setDownloadedVal(true)
            } else {
                setDownloadingVal(true)
                setDownloadingProgressVal(v.progress)
            }
        }
    })

    const startDownload = () => {
        setDownloadingVal(true)
        download.youtubeLinks(sermonette.link).then(url => {
            if (!url) return setDownloadingVal(false)
            const sermonettePath = download.sermonettePath + `/${sermonette.id}.mp4`
            download.downloadFile(url, sermonettePath, onDownloadProgress)
                .then(downloadPath => {
                    if (!downloadPath) return setDownloadingVal(false)
                    db.update({id: sermonette.id}, {download: downloadPath})
                        .then(() => {
                            store.dispatch({
                                type: 'sermonette/progress',
                                payload: { id: sermonette.id, progress: 100 }
                            })
                        })
                })
        })
    }

    const onDownloadProgress = (received, total) => {
        const progress = Math.floor(received / total * 100)
        store.dispatch({
            type: 'sermonette/progress',
            payload: { id: sermonette.id, progress: progress }
        })
    }

    const toggleFavorite = () => {
        db.update({id: sermonette.id}, {favorite: favorite ? 0 : 1})
            .then(() => setFavoriteVal(!favorite))
    }

    const removeSermonette = () => {
        if (favoritePage) {
            db.update({id: sermonette.id}, {favorite: 0})
                .then(() => deleteSermonette(sermonette.id))
        } else if (downloadPage) {
            db.update({id: sermonette.id}, {download: null})
                .then(() => {
                    download.deleteDownload(sermonette.download)
                    deleteSermonette(sermonette.id)
                })
        }
    }

    const playOnine = () => {
        Linking.openURL(sermonette.link)
    }

    return (
        <View>
            <Hr />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[s.h4, styles.fontGilroyExtraBold, styles.textActive]}>{ sermonette.title }</Text>
                    <Text style={[s.h6, styles.fontGilroySemiBold, s.textWhite, s.mtAuto, s.mb0]}>{ sermonette.created_at }</Text>
                </View>
                <View style={[s.col2]}>
                    <View style={[s.flexRow, s.justifyContentEnd, s.mb4]}>
                        {
                            !downloadPage && !downloaded &&
                            <View style={s.mr2}>
                                {
                                    downloading &&
                                    <View style={styles.downloadingOverlay}>
                                        <Text style={styles.downloadingText}>{ downloadingProgress }%</Text>
                                    </View>
                                }
                                <ImageIcon source={downloadIcon} height={35}
                                    onPress={startDownload}
                                />
                            </View>
                        }
                        {
                            (favoritePage || downloadPage) &&
                            <ImageIcon source={trashIcon} height={35}
                                onPress={removeSermonette}
                            />
                            ||
                            <TouchableOpacity onPress={toggleFavorite}>
                                <Image source={favorite ? favoritedIcon : favoritIcon} style={{width: 35, height: 35}} />
                            </TouchableOpacity>
                        }
                    </View>
                    <View style={[s.flexRow, s.justifyContentEnd, s.mtAuto, s.mb1]}>
                        {
                            downloadPage &&
                            <ImageIcon source={playIcon} width={50}
                                onPress={() => onPlay(sermonette.id)}
                            />
                            ||
                            <ImageIcon source={videoIcon} width={50}
                                onPress={playOnine}
                            />
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}