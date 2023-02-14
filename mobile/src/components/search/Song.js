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
import db from '../../models/song'
import download from '../../libs/download'

import downloadIcon from '../../assets/images/icons/download2.png'
import favoriteIcon from '../../assets/images/icons/favorite.png'
import favoritedIcon from '../../assets/images/icons/favorite3.png'
import trashIcon from '../../assets/images/icons/trash.png'
import songIcon from '../../assets/images/icons/song.png'
import playIcon from '../../assets/images/icons/play.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, song, deleteSong, onPlay }) => {
    const favoritePage = route && route.indexOf('Favorite') === 0
    const downloadPage = route && route.indexOf('Download') === 0
    const [downloading, setDownloadingVal] = useState(false)
    const [downloadingProgress, setDownloadingProgressVal] = useState(0)
    const [downloaded, setDownloadedVal] = useState(false)
    const [favorite, setFavoriteVal] = useState(!!song.favorite)

    useEffect(() => {
        download.fileExists(song.download).then(exist => setDownloadedVal(exist))
    }, [])

    store.subscribe(() => {
        const songs = store.getState().song,
            s = songs.find(el => el.id == song.id)
        if (s && s.downloading) {
            if (s.progress == 100) {
                setDownloadedVal(true)
            } else {
                setDownloadingVal(true)
                setDownloadingProgressVal(s.progress)
            }
        }
    })

    const startDownload = () => {
        setDownloadingVal(true)
        const url = song.link, songPath = download.songPath + `/${song.id}.mp3`
        const downloadTask = download.downloadMedia(url, songPath), taskId = downloadTask.taskId
        store.dispatch({
            type: 'song/download',
            payload: {id: song.id, taskId: taskId}
        })
        downloadTask.progress((received, total) => {
            const progress = Math.floor(received / total * 100)
            store.dispatch({
                type: 'song/progress',
                payload: {id: song.id, taskId: taskId, progress: progress}
            })
        })
        .expire(() => resetDownloading())
        .then(res => {
            const songs = store.getState().song,
                s = songs.find(el => el.id == song.id && el.taskId == taskId),
                path = res.path()
            if (!s || !s.downloading || !path) return resetDownloading()
            db.update({id: song.id}, {download: path})
                .then(() => {
                    song.download = path
                    store.dispatch({
                        type: 'song/complete',
                        payload: {id: song.id}
                    })
                })
        })
        .catch(err => resetDownloading())
    }

    const cancelDownload = () => {
        store.dispatch({
            type: 'song/cancel',
            payload: {id: song.id}
        })
        resetDownloading()
    }

    const resetDownloading = () => {
        setDownloadingVal(false)
        setDownloadingProgressVal(0)
    }

    const toggleFavorite = () => {
        db.update({id: song.id}, {favorite: favorite ? 0 : 1})
            .then(() => setFavoriteVal(!favorite))
    }

    const removeSong = () => {
        if (favoritePage) {
            db.update({id: song.id}, {favorite: 0})
                .then(() => deleteSong(song.id))
        } else if (downloadPage) {
            db.update({id: song.id}, {download: null})
                .then(() => {
                    download.deleteDownload(song.download)
                    deleteSong(song.id)
                })
        }
    }

    const playOnine = () => {
        Linking.openURL(song.link)
    }

    return (
        <View>
            <Hr />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[s.h6, styles.fontGilroyExtraBold, styles.textActive, s.mb0]}>
                        { song.lesson }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.small, s.textWhite]}>
                        { song.book }
                    </Text>
                    <Text style={[s.h5, styles.fontGilroyBold, s.textWhite]}>
                        { song.title }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.textWhite, s.mt2, s.mb0]}>
                        { song.chapter }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.textWhite, s.mb0]}>
                        { song.section }
                    </Text>
                </View>
                <View style={[s.col2]}>
                    <View style={[s.flexRow, s.justifyContentEnd]}>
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
                                onPress={removeSong}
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
                                onPress={() => onPlay(song.id)}
                            />
                            ||
                            <ScalableImage source={songIcon} width={50}
                                onPress={playOnine}
                            />
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}