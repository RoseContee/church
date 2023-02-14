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
import db from '../../models/video'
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

export default ({ navigation, route, video, deleteVideo, onPlay }) => {
    const favoritePage = route && route.indexOf('Favorite') === 0
    const downloadPage = route && route.indexOf('Download') === 0
    const [downloading, setDownloadingVal] = useState(false)
    const [downloadingProgress, setDownloadingProgressVal] = useState(0)
    const [downloaded, setDownloadedVal] = useState(false)
    const [favorite, setFavoriteVal] = useState(!!video.favorite)

    useEffect(() => {
        download.fileExists(video.download).then(exist => setDownloadedVal(exist))
    }, [])

    store.subscribe(() => {
        const videos = store.getState().video,
            v = videos.find(el => el.id == video.id)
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
        download.youtubeLinks(video.link).then(url => {
            if (!url) return resetDownloading()
            const videoPath = download.videoPath + `/${video.id}.mp4`
            const downloadTask = download.downloadMedia(url, videoPath), taskId = downloadTask.taskId
            store.dispatch({
                type: 'video/download',
                payload: {id: video.id, taskId: taskId}
            })
            downloadTask.progress((received, total) => {
                const progress = Math.floor(received / total * 100)
                store.dispatch({
                    type: 'video/progress',
                    payload: {id: video.id, taskId: taskId, progress: progress}
                })
            })
            .expire(() => resetDownloading())
            .then(res => {
                const videos = store.getState().video,
                    v = videos.find(el => el.id == video.id && el.taskId == taskId),
                    path = res.path()
                if (!v || !v.downloading || !path) return resetDownloading()
                db.update({id: video.id}, {download: path})
                    .then(() => {
                        video.download = path
                        store.dispatch({
                            type: 'video/complete',
                            payload: {id: video.id}
                        })
                    })
            })
            .catch(err => resetDownloading())
        })
    }

    const cancelDownload = () => {
        store.dispatch({
            type: 'video/cancel',
            payload: {id: video.id}
        })
        resetDownloading()
    }

    const resetDownloading = () => {
        setDownloadingVal(false)
        setDownloadingProgressVal(0)
    }

    const toggleFavorite = () => {
        db.update({id: video.id}, {favorite: favorite ? 0 : 1})
            .then(() => setFavoriteVal(!favorite))        
    }

    const removeVideo = () => {
        if (favoritePage) {
            db.update({id: video.id}, {favorite: 0})
                .then(() => deleteVideo(video.id))
        } else if (downloadPage) {
            db.update({id: video.id}, {download: null})
                .then(() => {
                    download.deleteDownload(video.download)
                    deleteVideo(video.id)
                })
        }
    }

    const playOnine = () => {
        Linking.openURL(video.link)
    }

    return (
        <View>
            <Hr />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[s.h6, styles.fontGilroyExtraBold, styles.textActive, s.mb0]}>
                        { video.lesson }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.small, s.textWhite]}>
                        { video.book }
                    </Text>
                    <Text style={[s.h5, styles.fontGilroyBold, s.textWhite]}>
                        { video.title }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.textWhite, s.mt2, s.mb0]}>
                        { video.chapter }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.textWhite, s.mb0]}>
                        { video.section }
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
                                onPress={removeVideo}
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
                                onPress={() => onPlay(video.id)}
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