import React, { useEffect, useState } from 'react'
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Linking
} from 'react-native'
import ScalableImage from 'react-native-scalable-image'
import Hr from '../Hr'
import store from '../../store'
import db from '../../models/sermonette'
import download from '../../libs/download'

import downloadIcon from '../../assets/images/icons/download2.png'
import favoriteIcon from '../../assets/images/icons/favorite.png'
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
    const [downloaded, setDownloadedVal] = useState(false)
    const [favorite, setFavoriteVal] = useState(!!sermonette.favorite)

    useEffect(() => {
        download.fileExists(sermonette.download).then(exist => setDownloadedVal(exist))
    }, [])

    store.subscribe(() => {
        const sermonettes = store.getState().sermonette,
            v = sermonettes.find(el => el.id == sermonette.id)
        if (v && v.downloading) {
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
            if (!url) return resetDownloading()
            const sermonettePath = download.sermonettePath + `/${sermonette.id}.mp4`
            const downloadTask = download.downloadMedia(url, sermonettePath), taskId = downloadTask.taskId
            store.dispatch({
                type: 'sermonette/download',
                payload: {id: sermonette.id, taskId: taskId}
            })
            downloadTask.progress((received, total) => {
                const progress = Math.floor(received / total * 100)
                store.dispatch({
                    type: 'sermonette/progress',
                    payload: {id: sermonette.id, taskId: taskId, progress: progress}
                })
            })
            .expire(() => resetDownloading())
            .then(res => {
                const sermonettes = store.getState().sermonette,
                    v = sermonettes.find(el => el.id == sermonette.id && el.taskId == taskId),
                    path = res.path()
                if (!v || !v.downloading || !path) return resetDownloading()
                db.update({id: sermonette.id}, {download: path})
                    .then(() => {
                        sermonette.download = path
                        store.dispatch({
                            type: 'sermonette/complete',
                            payload: {id: sermonette.id}
                        })
                    })
            })
            .catch(err => resetDownloading())
        })
    }

    const cancelDownload = () => {
        store.dispatch({
            type: 'sermonette/cancel',
            payload: {id: sermonette.id}
        })
        resetDownloading()
    }

    const resetDownloading = () => {
        setDownloadingVal(false)
        setDownloadingProgressVal(0)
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
                            <TouchableOpacity style={s.mr2}
                                onPress={() => !downloading ? startDownload() : cancelDownload()}
                            >
                                {
                                    downloading &&
                                    <View style={styles.downloadingOverlay}>
                                        <Text style={styles.downloadingText}>{ downloadingProgress }%</Text>
                                    </View>
                                }
                                <Image source={downloadIcon} style={{width: 35, height: 35}} />
                            </TouchableOpacity>
                        }
                        {
                            (favoritePage || downloadPage) &&
                            <ScalableImage source={trashIcon} height={35}
                                onPress={removeSermonette}
                            />
                            ||
                            <TouchableOpacity onPress={toggleFavorite}>
                                <Image source={favorite ? favoritedIcon : favoriteIcon} style={{width: 35, height: 35}} />
                            </TouchableOpacity>
                        }
                    </View>
                    <View style={[s.flexRow, s.justifyContentEnd, s.mtAuto, s.mb1]}>
                        {
                            (downloadPage || downloaded) &&
                            <ScalableImage source={playIcon} width={50}
                                onPress={() => onPlay(sermonette.id)}
                            />
                            ||
                            <ScalableImage source={videoIcon} width={50}
                                onPress={playOnine}
                            />
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}