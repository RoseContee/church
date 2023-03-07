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
import db from '../../models/song'
import download from '../../libs/download'
import { byteFormat } from '../../libs/utils'
import { isSM, isMD } from '../../libs/constants'

import downloadIcon from '../../assets/images/icons/download2.png'
import favouriteIcon from '../../assets/images/icons/favourite.png'
import favouritedIcon from '../../assets/images/icons/favourite3.png'
import trashIcon from '../../assets/images/icons/trash.png'
import songIcon from '../../assets/images/icons/song.png'
import playIcon from '../../assets/images/icons/play.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

export default ({ navigation, route, song, deleteSong, onPlay }) => {
    const favouritePage = route && route.indexOf('Favourite') === 0,
        downloadPage = route && route.indexOf('Download') === 0,
        netInfo = useNetInfo(),
        confirm = useConfirm()
    const [downloading, setDownloadingVal] = useState(false)
    const [downloadingProgress, setDownloadingProgressVal] = useState(0)
    const [downloaded, setDownloadedVal] = useState(false)
    const [favourite, setFavouriteVal] = useState(!!song.favourite)

    useEffect(() => {
        download.fileExists(song.downloaded).then(exist => setDownloadedVal(exist))

        const unsubscribe = store.subscribe(() => {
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

        return () => {
            setDownloadingVal(false)
            setDownloadingProgressVal(0)
            unsubscribe()
        }
    }, [])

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
        const url = song.link, songPath = download.songPath + `/${song.id}.mp3`
        const downloadTask = download.downloadMedia(url, songPath), taskId = downloadTask.taskId
        download.freeSpace().then(free => {
            if (free !== null) toast.show(`Available space ${byteFormat(free)}`)
        })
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
            if (!s || !s.downloading || !path) {
                download.deleteDownload(path)
                return resetDownloading()
            }
            db.update({id: song.id}, {downloaded: path, favourite: 1})
                .then(() => {
                    song.downloaded = path
                    song.favourite = 1
                    setFavouriteVal(true)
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

    const toggleFavourite = () => {
        db.update({id: song.id}, {favourite: favourite ? 0 : 1})
            .then(() => setFavouriteVal(!favourite))
    }

    const removeSong = () => {
        if (favouritePage) {
            db.update({id: song.id}, {favourite: 0})
                .then(() => deleteSong(song.id))
        } else if (downloadPage) {
            db.update({id: song.id}, {downloaded: null})
                .then(() => {
                    download.deleteDownload(song.downloaded)
                    deleteSong(song.id)
                })
        }
    }

    const playOnine = () => {
        Linking.openURL(song.link)
    }

    return (
        <View>
            <Hr style={[isSM && s.my2]} />
            <View style={s.row}>
                <View style={[s.col8]}>
                    <Text style={[styles.fs14, styles.fontGilroyExtraBold, styles.textActive, s.mb0]}>
                        { song.lesson }
                    </Text>
                    <Text style={[styles.fs11, styles.fontGilroySemiBold, s.small, s.textWhite]}>
                        { song.book }
                    </Text>
                    <Text style={[
                        styles.fontGilroyBold, s.textWhite,
                        isSM ? styles.fs14 : styles.fs16
                    ]}>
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
                            <TouchableOpacity
                                style={isSM ? s.mr1 : s.mr2}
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
                                onPress={removeSong}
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
                                onPress={() => onPlay(song.id)}
                            />
                            ||
                            <ScalableImage source={songIcon}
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