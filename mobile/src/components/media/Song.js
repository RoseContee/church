import React, { useEffect, useRef, useState } from 'react'
import {
    Platform,
    useWindowDimensions,
    View,
    Image,
    TouchableOpacity,
    Text
} from 'react-native'
import { useConfirm } from 'react-native-confirm-dialog'
import SoundPlayer from 'react-native-video'
import ScalableImage from 'react-native-scalable-image'
import Button from '../Button'
import Playbar from './Playbar'
import download from '../../libs/download'
import { isSM, isMD } from '../../libs/constants'

import playBackground from '../../assets/images/icons/audio/background.png'
import prevIcon from '../../assets/images/icons/audio/prev.png'
import playIcon from '../../assets/images/icons/audio/play.png'
import pauseIcon from '../../assets/images/icons/audio/pause.png'
import nextIcon from '../../assets/images/icons/audio/next.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let stopEvent, preventSeeking = false, duration = 0

export default ({ song, playList }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        backgroundWidth = (portrait ? vw100 : (vw100 - (isSM ? c.SPACERS[3] : isMD ? c.SPACERS[4] : c.SPACERS[5]) * 2) / 2),
        confirm = useConfirm(),
        playerRef = useRef()
    const [playingSong, setPlayingSongVal] = useState(song)
    const [path, setPathVal] = useState(path)
    const [pause, setPauseVal] = useState(1)        //0 - playing, 1 - paused, 2 -stopped
    const [currentPosition, setCurrentPositionVal] = useState(0)

    useEffect(() => {
        const checkFile = async () => {
            setPauseVal(0)
            if (await download.fileExists(playingSong.downloaded)) {
                return setPathVal(playingSong.downloaded)
            }
            confirm({
                title: 'ALERT!',
                titleStyle: {textAlign: 'center'},
                body: 'This song cannot be played. File does not exist.',
                bodyStyle: {textAlign: 'center'},
                actions: dismiss => (
                    <View style={[s.flexRow, s.alignItemsCenter, s.justifyContentCenter]}>
                        <Button key={0} title="OK" active={true} onPress={dismiss} />
                    </View>
                )
            })
        }
        checkFile()
    }, [playingSong])

    useEffect(() => {
        if (pause == 2) {
            if (stopEvent === 'onEnd') onNext()
            else if (stopEvent === 'onPrev') onPrev()
            else if (stopEvent === 'onNext') onNext()
        }
    }, [pause])

    const onLoad = e => {
        duration = e.duration
        setCurrentPositionVal(0)
    }

    const onProgress = e => {
        if (preventSeeking) return
        setCurrentPositionVal(e.currentTime / duration)
    }

    const onSeek = e => {
        preventSeeking = false
    }

    const onEnd = () => {
        if (pause === 2) return
        stopPlay('onEnd')
    }

    const stopPlay = e => {
        stopEvent = e, preventSeeking = true
        setPauseVal(2)
        setCurrentPositionVal(0)
        playerRef.current.seek(0)
    }

    const seekTime = pos => {
        preventSeeking = true
        setCurrentPositionVal(pos)
        playerRef.current.seek(pos * duration)
    }

    const prevSong = () => {
        if (playList.length > 1) stopPlay('onPrev')
    }

    const togglePlay = () => {
        setPauseVal(pause ? 0 : 1)
    }

    const nextSong = () => {
        if (playList.length > 1) stopPlay('onNext')
    }

    const onPrev = () => {
        const len = playList.length,
            currentIndex = playList.findIndex(el => el.id == playingSong.id),
            prevIndex = (currentIndex - 1 + len) % len
        setPlayingSongVal({...playList[prevIndex]})
    }

    const onNext = () => {
        const len = playList.length,
            currentIndex = playList.findIndex(el => el.id == playingSong.id),
            nextIndex = (currentIndex + 1) % len
        setPlayingSongVal({...playList[nextIndex]})
    }

    return (
        <View style={[!portrait && s.flexRow]}>
            {
                path &&
                <SoundPlayer style={[s.dNone]}
                    source={{uri: (Platform.OS === 'ios' ? 'ipod-library://' : 'file://') + path}}
                    ref={playerRef} controls={false}
                    paused={!!pause}
                    onLoad={onLoad}
                    onProgress={onProgress}
                    onSeek={onSeek}
                    onEnd={onEnd}
                />
            }
            <View style={[!portrait && [s.col, s.pl0, s.pr0, s.py2], s.flexRow, s.justifyContentCenter, s.alignItemsCenter]}>
                <ScalableImage source={playBackground} width={backgroundWidth} />
            </View>
            <View style={[!portrait && [s.col, s.pr0, s.alignItemsCenter], s.flexRow]}>
                <View style={[s.py2, s.w100]}>
                    <View style={[
                        s.flexRow, s.justifyContentBetween,
                        (
                            isSM ? s.mt0
                            : isMD ? s.mt2
                            : s.mt3
                        )
                    ]}>
                        <View style={[s.col6, s.pl0, s.pr1]}>
                            <Text style={[
                                styles.fontGilroyExtraBold, portrait ? styles.textActive : s.textWhite, s.pr2, s.mb0,
                                isSM ? styles.fs12 : styles.fs14
                            ]}>
                                { playingSong.lesson }
                            </Text>
                            <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                isSM ? styles.fs12 : styles.fs14
                            ]}>
                                { playingSong.book }
                            </Text>
                        </View>
                        <View style={[s.col4, s.pl0, s.pr0]}>
                            <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                isSM ? styles.fs12 : styles.fs14
                            ]}>
                                { playingSong.chapter }
                            </Text>
                            <Text style={[
                                styles.fontGilroySemiBold, s.textWhite,
                                isSM ? styles.fs12 : styles.fs14
                            ]}>
                                { playingSong.section }
                            </Text>
                        </View>
                    </View>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite, s.textCenter,
                        isSM ? [s.mt2, s.mb1]
                        : isMD ? [s.mt3, s.mb3]
                        : [s.mt4, s.mb3],
                        (
                            isSM ? styles.fs20
                            : isMD ? styles.fs24
                            : styles.fs28
                        )
                    ]}>
                        { playingSong.title }
                    </Text>
                    <Playbar value={currentPosition} onChange={seekTime} />
                    <View style={[
                        s.flexRow, s.justifyContentCenter, s.alignItemsCenter,
                        isSM ? s.mt1 : s.mt3
                    ]}>
                        {
                            playList.length > 1 &&
                            <View style={[s.flexRow, s.justifyContentCenter, {width: 60, height: 20}]}>
                                <ScalableImage source={prevIcon} height={20} onPress={prevSong} />
                            </View>
                        }
                        <View style={[
                            s.flexRow, s.justifyContentCenter,
                            {
                                width: isSM ? 40 : 70,
                                height: isSM ? 40
                                    : isMD ? 50
                                    : 60
                            }
                        ]}>
                            <TouchableOpacity
                                style={[{
                                    width: isSM ? 40
                                        : isMD ? 50
                                        : 60,
                                    height: isSM ? 40
                                        : isMD ? 50
                                        : 60
                                }]}
                                onPress={togglePlay}
                            >
                                <Image source={pause ? playIcon : pauseIcon} style={[s.w100, s.h100]} />
                            </TouchableOpacity>
                        </View>
                        {
                            playList.length > 1 &&
                            <View style={[s.flexRow, s.justifyContentCenter, {width: 60, height: 20}]}>
                                <ScalableImage source={nextIcon} height={20} onPress={nextSong} />
                            </View>
                        }
                    </View>
                </View>
            </View>
        </View>
    )
}