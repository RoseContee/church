import React, { useEffect, useRef, useState } from 'react'
import {
    Platform,
    useWindowDimensions,
    View,
    Text
} from 'react-native'
import VideoPlayer from 'react-native-video'
import ScalableImage from 'react-native-scalable-image'
import { timeFormat } from '../../libs/utils'

import prevIcon from '../../assets/images/icons/video/prev.png'
import playIcon from '../../assets/images/icons/video/play.png'
import pauseIcon from '../../assets/images/icons/video/pause.png'
import nextIcon from '../../assets/images/icons/video/next.png'
import volumnMaxIcon from '../../assets/images/icons/video/volumn-max.png'
import volumnMuteIcon from '../../assets/images/icons/video/mute.png'
import fullscreenIcon from '../../assets/images/icons/video/fullscreen.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let stopEvent, preventSeeking = false

export default ({ videos, video }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        playerRef = useRef()
    const [playingVideo, setPlayingVideoVal] = useState(video)
    const [pause, setPauseVal] = useState(1) //0 - playing, 1 - paused, 2 -stopped
    const [muted, setMutedVal] = useState(false)
    const [currentTime, setCurrentTimeVal] = useState(0)
    const [duration, setDurationVal] = useState(0)
    const [playablePosition, setPlayablePositionVal] = useState(0)
    const [currentPosition, setCurrentPositionVal] = useState(0)
    const [fullscreen, setFullscreenVal] = useState(false)
    const [timeLength, setTimeLengthVal] = useState(0)

    useEffect(() => setPauseVal(0), [playingVideo])

    useEffect(() => {
        if (pause == 2) {
            if (stopEvent === 'onEnd') onNext()
            else if (stopEvent === 'onPrev') onPrev(true)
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
        stopPlay('onPrev')
    }

    const togglePlay = () => {
        setPauseVal(pause ? 0 : 1)
    }

    const nextVideo = () => {
        stopPlay('onNext')
    }

    const toggleFullscreen = () => {
        if (fullscreen) playerRef.current.dismissFullscreenPlayer()
        else playerRef.current.presentFullscreenPlayer()
        setFullscreenVal(!fullscreen)
    }

    const onPrev = repeat => {
        let len = videos.length,
            currentIndex = videos.findIndex(el => el.id == playingVideo.id),
            prevIndex = (currentIndex - 1 + len) % len
        setPlayingVideoVal({...videos[prevIndex]})
    }

    const onNext = repeat => {
        let len = videos.length,
            currentIndex = videos.findIndex(el => el.id == playingVideo.id),
            nextIndex = (currentIndex + 1) % len
        if (nextIndex == 0 && !repeat) return
        setPlayingVideoVal({...videos[nextIndex]})
    }

    return (
        <View>
            <View style={[s.p3, s.pb1, styles.bgBlack]}>
                <VideoPlayer style={[{width: '100%', height: 300}, styles.bgBlack]}
                    source={{
                        uri: Platform.OS === 'ios' &&
                        `ipod-library://${playingVideo.download}`
                        ||
                        `file://${playingVideo.download}`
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
            <View style={[s.flexRow, s.justifyContentBetween, s.p2, s.pb3, styles.bgBlack]}>
                <View style={[s.flexRow]}>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 34, height: 20}]}>
                        <ScalableImage source={prevIcon} height={20} onPress={prevVideo} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 34, height: 20}]}>
                        <ScalableImage source={pause ? playIcon : pauseIcon} height={20} onPress={togglePlay} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 34, height: 20}]}>
                        <ScalableImage source={nextIcon} height={20} onPress={nextVideo} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 40, height: 20}]}>
                        <ScalableImage source={muted ? volumnMuteIcon : volumnMaxIcon} height={20} onPress={() => setMutedVal(!muted)} />
                    </View>
                    <Text style={[s.textWhite, s.small, s.ml3]}>
                        <Text>{ timeFormat(currentTime) }</Text> / <Text>{ timeFormat(duration) }</Text>
                    </Text>
                </View>
                <View style={[]}>
                    <View style={[s.flexRow, s.justifyContentCenter, {width: 40, height: 20}]}>
                        <ScalableImage source={fullscreenIcon} height={20} onPress={toggleFullscreen} />
                    </View>
                </View>
            </View>
            <Text style={[s.h3, styles.fontGilroySemiBold, s.textWhite, s.mt3]}>
                { playingVideo.title }
            </Text>
            <View style={[s.flexRow, s.justifyContentBetween, {marginLeft: -c.SPACERS[2], marginRight: -c.SPACERS[2]}]}>
                <View style={s.col8}>
                    <Text style={[s.h6, styles.fontGilroyExtraBold, styles.textActive, s.mb0]}>
                        { playingVideo.lesson }
                    </Text>
                    <Text style={[s.textWhite, styles.fontGilroySemiBold]}>
                        { playingVideo.book }
                    </Text>
                </View>
                <View style={s.col4}>
                    <Text style={[s.textWhite, styles.fontGilroySemiBold]}>
                        { playingVideo.chapter }
                    </Text>
                    <Text style={[s.textWhite, styles.fontGilroySemiBold]}>
                        { playingVideo.section }
                    </Text>
                </View>
            </View>
        </View>
    )
}