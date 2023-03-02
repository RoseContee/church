import React, { useEffect, useRef, useState } from 'react'
import {
    Platform,
    View,
    Text
} from 'react-native'
import VideoPlayer from 'react-native-video'
import ScalableImage from 'react-native-scalable-image'
import { timeFormat } from '../../libs/utils'
import { isSM, isMD } from '../../libs/constants'

import prevIcon from '../../assets/images/icons/video/prev.png'
import playIcon from '../../assets/images/icons/video/play.png'
import pauseIcon from '../../assets/images/icons/video/pause.png'
import nextIcon from '../../assets/images/icons/video/next.png'
import volumnMaxIcon from '../../assets/images/icons/video/volumn-max.png'
import volumnMuteIcon from '../../assets/images/icons/video/mute.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let stopEvent, preventSeeking = false

export default ({ video, playList }) => {
    const playerRef = useRef()
    const [playingVideo, setPlayingVideoVal] = useState(video)
    const [pause, setPauseVal] = useState(1) //0 - playing, 1 - paused, 2 -stopped
    const [muted, setMutedVal] = useState(false)
    const [currentTime, setCurrentTimeVal] = useState(0)
    const [duration, setDurationVal] = useState(0)
    const [playablePosition, setPlayablePositionVal] = useState(0)
    const [currentPosition, setCurrentPositionVal] = useState(0)
    const [timeLength, setTimeLengthVal] = useState(0)

    useEffect(() => setPauseVal(0), [playingVideo])

    useEffect(() => {
        if (pause == 2) {
            if (stopEvent === 'onEnd') onNext()
            else if (stopEvent === 'onPrev') onPrev()
            else if (stopEvent === 'onNext') onNext(true)
        }
    }, [pause])

    const onLoad = e => {
        setCurrentTimeVal(e.currentPosition)
        setDurationVal(e.duration)
    }

    const onProgress = e => {
        if (preventSeeking) return
        setPlayablePositionVal(e.playableDuration / e.seekableDuration * 100)
        setCurrentPositionVal(e.currentTime / e.seekableDuration * 100)
        setCurrentTimeVal(e.currentTime)
        setDurationVal(e.seekableDuration)
    }

    const onSeek = e => {
        preventSeeking = false
        setCurrentTimeVal(e.currentTime)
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
        setCurrentTimeVal(0)
    }

    const seekTime = e => {
        if (timeLength === undefined) return
        preventSeeking = true
        const pos = e.nativeEvent.locationX / timeLength
        setCurrentPositionVal(pos * 100)
        playerRef.current.seek(pos * duration)
        setCurrentTimeVal(pos * duration)
    }

    const prevVideo = () => {
        if (playList.length > 1) stopPlay('onPrev')
    }

    const togglePlay = () => {
        setPauseVal(pause ? 0 : 1)
    }

    const nextVideo = () => {
        if (playList.length > 1) stopPlay('onNext')
    }

    const onPrev = () => {
        let len = playList.length,
            currentIndex = playList.findIndex(el => el.id == playingVideo.id),
            prevIndex = (currentIndex - 1 + len) % len
        setPlayingVideoVal({...playList[prevIndex]})
    }

    const onNext = repeat => {
        let len = playList.length,
            currentIndex = playList.findIndex(el => el.id == playingVideo.id),
            nextIndex = (currentIndex + 1) % len
        if (nextIndex == 0 && !repeat) return
        setPlayingVideoVal({...playList[nextIndex]})
    }

    return (
        <View>
            <View style={[s.p3, s.pb1, styles.bgBlack]}>
                <VideoPlayer
                    style={[
                        styles.bgBlack,
                        {
                            width: '100%',
                            height: isSM ? 150
                                : isMD ? 200
                                : 300
                        }
                    ]}
                    source={{
                        uri: Platform.OS === 'ios' &&
                        `ipod-library://${playingVideo.downloaded}`
                        ||
                        `file://${playingVideo.downloaded}`
                    }}
                    ref={playerRef} controls={false}
                    paused={!!pause} muted={muted}
                    onLoad={onLoad}
                    onProgress={onProgress}
                    onSeek={onSeek}
                    onEnd={onEnd}
                />
                <View style={[{height: 10}]}>
                    <View style={[styles.videoPlaySlider]}
                        onLayout={e => setTimeLengthVal(e.nativeEvent.layout.width)}
                        onTouchEnd={seekTime}
                    />
                    <View style={[styles.videoPlayProgressSlider, {width: `${playablePosition}%`}]}
                        onTouchEnd={seekTime}
                    />
                    <View style={[styles.videoPlayProgress, {left: `${currentPosition}%`}]} />
                </View>
            </View>
            <View style={[s.flexRow, s.justifyContentBetween, s.p3, s.pt0, styles.bgBlack]}>
                <View style={[s.flexRow, s.alignItemsCenter]}>
                    {
                        playList.length > 1 &&
                        <ScalableImage source={prevIcon}
                            height={
                                isSM ? 10
                                : isMD ? 15
                                : 20
                            }
                            style={isSM || isMD ? s.mr2 : s.mr3}
                            onPress={prevVideo}
                        />
                    }
                    <View style={[
                        s.flexRow, s.justifyContentCenter, s.alignItemsCenter,
                        {
                            width: isSM ? 8
                                : isMD ? 12
                                : 16
                        }
                    ]}>
                        <ScalableImage source={pause ? playIcon : pauseIcon}
                            height={
                                isSM ? 10
                                : isMD ? 15
                                : 20
                            }
                            onPress={togglePlay}
                        />
                    </View>
                    {
                        playList.length > 1 &&
                        <ScalableImage source={nextIcon}
                        height={
                            isSM ? 10
                            : isMD ? 15
                            : 20
                        }
                            style={isSM || isMD ? s.ml2 : s.ml3}
                            onPress={nextVideo}
                        />
                    }
                </View>
                <View style={[s.flexRow, s.alignItemsCenter]}>
                    <ScalableImage source={muted ? volumnMuteIcon : volumnMaxIcon}
                            height={
                                isSM ? 10
                                : isMD ? 15
                                : 20
                            }
                        onPress={() => setMutedVal(!muted)}
                    />
                    <Text style={[
                        s.textWhite,
                        (
                            isSM ? [s.ml2, styles.fs10]
                            : isMD ? [s.ml2, styles.fs11]
                            : [s.ml3, styles.fs12]
                        ),
                    ]}>
                        <Text>{ timeFormat(currentTime) }</Text> / <Text>{ timeFormat(duration) }</Text>
                    </Text>
                </View>
            </View>
            <Text style={[
                styles.fontGilroySemiBold, s.textWhite,
                isSM || isMD ? s.mt2 : s.mt3,
                (
                    isSM ? styles.fs20
                    : isMD ? styles.fs24
                    : styles.fs28
                )
            ]}>
                { playingVideo.title }
            </Text>
            <View style={[s.flexRow, s.justifyContentBetween]}>
                <View style={[s.col6, s.pl0, s.pr1]}>
                    <Text style={[
                        styles.fontGilroyExtraBold, styles.textActive, s.mb0,
                        (
                            isSM ? styles.fs12
                            : isMD ? styles.fs13
                            : styles.fs14
                        )
                    ]}>
                        { playingVideo.lesson }
                    </Text>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite,
                        (
                            isSM ? styles.fs12
                            : isMD ? styles.fs13
                            : styles.fs14
                        )
                    ]}>
                        { playingVideo.book }
                    </Text>
                </View>
                <View style={[s.col4, s.pl0, s.pr0]}>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite,
                        (
                            isSM ? styles.fs12
                            : isMD ? styles.fs13
                            : styles.fs14
                        )
                    ]}>
                        { playingVideo.chapter }
                    </Text>
                    <Text style={[
                        styles.fontGilroySemiBold, s.textWhite,
                        (
                            isSM ? styles.fs12
                            : isMD ? styles.fs13
                            : styles.fs14
                        )
                    ]}>
                        { playingVideo.section }
                    </Text>
                </View>
            </View>
        </View>
    )
}