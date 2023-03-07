import React, { useEffect, useState } from 'react'
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Linking
} from 'react-native'
import { useNetInfo } from '@react-native-community/netinfo'
import { useConfirm } from 'react-native-confirm-dialog'
import ScalableImage from 'react-native-scalable-image'
import Hr from '../Hr'
import Button from '../Button'
import store from '../../store'
import db from '../../models/video'
import download from '../../libs/download'
import { byteFormat } from '../../libs/utils'
import { isSM, isMD } from '../../libs/constants'

import downloadIcon from '../../assets/images/icons/download2.png'
import favouriteIcon from '../../assets/images/icons/favourite.png'
import favouritedIcon from '../../assets/images/icons/favourite3.png'
import trashIcon from '../../assets/images/icons/trash.png'
import videoIcon from '../../assets/images/icons/video.png'
import playIcon from '../../assets/images/icons/play.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, video, deleteVideo, onPlay }) => {
    const favouritePage = route && route.indexOf('Favourite') === 0,
        downloadPage = route && route.indexOf('Download') === 0,
        netInfo = useNetInfo(),
        confirm = useConfirm()
    const [downloading, setDownloadingVal] = useState(false)
    const [downloadingProgress, setDownloadingProgressVal] = useState(0)
    const [downloaded, setDownloadedVal] = useState(false)
    const [favourite, setFavouriteVal] = useState(!!video.favourite)

    useEffect(() => {
        download.fileExists(video.downloaded).then(exist => setDownloadedVal(exist))

        const unsubscribe = store.subscribe(() => {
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

        return () => {
            setDownloadingVal(false)
            setDownloadingProgressVal(0)
            unsubscribe()
        }
    }, [video])

    const confirmDownload = () => {
        if (netInfo.type != 'wifi' || !netInfo.isConnected || !netInfo.isInternetReachable) {
            confirm({
                title: 'ALERT!',
                titleStyle: {textAlign: 'center'},
                body: 'You are about to download a large file - Please connect to WiFi on your device.',
                bodyStyle: {textAlign: 'center'},
                actions: dismiss => (
                    <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentCenter]}>
                        <Button key={0} title="Proceed" active={true} onPress={() => {confirmLargeFile(); dismiss()}} />
                        <Button key={1} title="Cancel" style={[s.ml3]} onPress={dismiss} />
                    </View>
                )
            })
            return
        }
        confirmLargeFile()
    }

    const confirmLargeFile = () => {
        confirm({
            title: 'ALERT!',
            titleStyle: {textAlign: 'center'},
            body: 'You are about to download a large file that will take a large space on your device',
            bodyStyle: {textAlign: 'center'},
            actions: dismiss => (
                <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentCenter]}>
                    <Button key={0} title="Proceed" active={true} onPress={() => {startDownload(); dismiss()}} />
                    <Button key={1} title="Cancel" style={[s.ml3]} onPress={dismiss} />
                </View>
            )
        })
    }

    const startDownload = () => {
        setDownloadingVal(true)
        download.youtubeLinks(video.link).then(url => {
            if (!url) return resetDownloading()
            const videoPath = download.videoPath + `/${video.id}.mp4`
            const downloadTask = download.downloadMedia(url, videoPath), taskId = downloadTask.taskId
            download.freeSpace().then(free => {
                if (free !== null) toast.show(`Available space ${byteFormat(free)}`)
            })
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
                if (!v || !v.downloading || !path) {
                    download.deleteDownload(path)
                    return resetDownloading()
                }
                db.update({id: video.id}, {downloaded: path, favourite: 1})
                    .then(() => {
                        video.downloaded = path
                        video.favourite = 1
                        setFavouriteVal(true)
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

    const toggleFavourite = () => {
        db.update({id: video.id}, {favourite: favourite ? 0 : 1})
            .then(() => setFavouriteVal(!favourite))        
    }

    const removeVideo = () => {
        if (favouritePage) {
            db.update({id: video.id}, {favourite: 0})
                .then(() => deleteVideo(video.id))
        } else if (downloadPage) {
            db.update({id: video.id}, {downloaded: null})
                .then(() => {
                    download.deleteDownload(video.downloaded)
                    deleteVideo(video.id)
                })
        }
    }

    const playOnine = () => {
        Linking.openURL(video.link)
    }

    return (
        <View>
            <Hr style={[isSM && s.my2]} />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[styles.fs14, styles.fontGilroyExtraBold, styles.textActive, s.mb0]}>
                        { video.lesson }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.small, s.textWhite]}>
                        { video.book }
                    </Text>
                    <Text style={[
                        styles.fontGilroyBold, s.textWhite,
                        (
                            isSM ? styles.fs14
                            : styles.fs16
                        )
                    ]}>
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
                            <TouchableOpacity
                                style={isSM || isMD ? s.mr1 : s.mr2}
                                onPress={() => !downloading ? confirmDownload() : cancelDownload()}
                            >
                                {
                                    downloading &&
                                    <View style={styles.downloadingOverlay}>
                                        <Text style={[
                                            styles.downloadingText,
                                            isSM ? styles.fs8 : styles.fs12
                                        ]}>
                                            { downloadingProgress }%
                                        </Text>
                                    </View>
                                }
                                <Image source={downloadIcon}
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
                        {
                            (favouritePage || downloadPage) &&
                            <ScalableImage source={trashIcon}
                                height={
                                    isSM ? 20
                                    : isMD ? 27
                                    : 35
                                }
                                onPress={removeVideo}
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
                    <View style={[s.flexRow, s.justifyContentEnd, s.mtAuto, s.mb1]}>
                        {
                            (downloadPage || downloaded) &&
                            <ScalableImage source={playIcon}
                                width={
                                    isSM ? 35
                                    : isMD ? 40
                                    : 50
                                }
                                onPress={() => onPlay(video.id)}
                            />
                            ||
                            <ScalableImage source={videoIcon}
                                width={
                                    isSM ? 35
                                    : isMD ? 40
                                    : 50
                                }
                                onPress={playOnine}
                            />
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}