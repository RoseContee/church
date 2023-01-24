import React, { useEffect, useRef, useState } from 'react'
import {
    Platform,
    useWindowDimensions,
    View,
    Image,
    TouchableOpacity,
    Text
} from 'react-native'
import SoundPlayer from 'react-native-video'
import ImageIcon from 'react-native-scalable-image'

import playBackground from '../../assets/images/icons/audio/background.png'
import shuffleIcon from '../../assets/images/icons/audio/shuffle.png'
import shuffleActiveIcon from '../../assets/images/icons/audio/shuffle-active.png'
import prevIcon from '../../assets/images/icons/audio/prev.png'
import playIcon from '../../assets/images/icons/audio/play.png'
import pauseIcon from '../../assets/images/icons/audio/pause.png'
import nextIcon from '../../assets/images/icons/audio/next.png'
import repeatIcon from '../../assets/images/icons/audio/repeat.png'
import repeatActiveIcon from '../../assets/images/icons/audio/repeat-active.png'
import repeatActiveOneIcon from '../../assets/images/icons/audio/repeat-active-one.png'

import BootstrapStyleSheet from 'react-native-bootstrap-styles'
const bootstrapStyleSheet = new BootstrapStyleSheet()
const { styles: s, constants: c } = bootstrapStyleSheet
import styles from '../../libs/styles'

let stopEvent, preventSeeking = false

export default ({ song, onShuffle, onPrev, onNext }) => {
    const {width: vw100, height: vh100} = useWindowDimensions(), portrait = vh100 > vw100,
        backgroundWidth = (portrait ? vw100 : (vw100 - c.SPACERS[5] * 2) / 2) - c.SPACERS[4] * 2,
        playerRef = useRef()
    const [pause, setPauseVal] = useState(1)        //0 - playing, 1 - paused, 2 -stopped
    const [shuffle, setShuffleVal] = useState(false)
    const [repeat, setRepeatVal] = useState(0)      //0 - no repeat, 1 - all repeat, 2 - one repeat
    const [duration, setDurationVal] = useState(0)
    const [currentPosition, setCurrentPositionVal] = useState(0)
    const [timeLength, setTimeLengthVal] = useState(0)

    useEffect(() => setPauseVal(0), [song])

    useEffect(() => {
        if (pause == 2) {
            if (stopEvent === 'onEnd') onNext(shuffle, repeat)
            else if (stopEvent === 'onPrev') onPrev(shuffle, true)
            else if (stopEvent === 'onNext') onNext(shuffle, true)
        }
    }, [pause])

    const onLoad = e => {
        setDurationVal(e.duration)
    }

    const onProgress = e => {
        if (preventSeeking) return
        setCurrentPositionVal(e.currentTime / e.seekableDuration * 100)
        setDurationVal(e.seekableDuration)
    }

    const onSeek = e => {
        preventSeeking = false
    }

    const onEnd = () => {
        if (pause === 2 || repeat === 2) return
        stopPlay('onEnd')
    }

    const stopPlay = e => {
        stopEvent = e, preventSeeking = true
        setPauseVal(2)
        setCurrentPositionVal(0)
        playerRef.current.seek(0)
    }

    const seekTime = e => {
        if (timeLength === undefined) return
        preventSeeking = true
        const pos = e.nativeEvent.locationX / timeLength
        setCurrentPositionVal(pos * 100)
        playerRef.current.seek(pos * duration)
    }

    const toggleShuffle = () => {
        if (!shuffle) onShuffle()
        setShuffleVal(!shuffle)
    }

    const prevSong = () => {
        stopPlay('onPrev')
    }

    const togglePlay = () => {
        setPauseVal(pause ? 0 : 1)
    }

    const nextSong = () => {
        stopPlay('onNext')
    }

    return (
        <View style={[s.mt4, !portrait && [s.row, s.flexRow]]}>
            <SoundPlayer style={[s.dNone]}
                source={{
                    uri: Platform.OS === 'ios' &&
                    `ipod-library://${song.download}`
                    ||
                    `file://${song.download}`
                }}
                ref={playerRef} controls={false}
                paused={!!pause} repeat={repeat === 2}
                onLoad={onLoad}
                onProgress={onProgress}
                onSeek={onSeek}
                onEnd={onEnd}
            />
            <View style={[!portrait && [s.col, s.py2], s.flexRow, s.justifyContentCenter]}>
                <ImageIcon source={playBackground} width={backgroundWidth} />
            </View>
            <View style={[!portrait && [s.col, s.alignItemsCenter], s.flexRow]}>
                <View style={s.py2}>
                    <View style={[s.flexRow, s.justifyContentBetween, s.mt3, {marginLeft: -c.SPACERS[2], marginRight: -c.SPACERS[2]}]}>
                        <View style={s.col8}>
                            <Text style={[s.h6, styles.fontGilroyExtraBold, styles.textActive, s.pr2, s.mb0]}>
                                { song.lesson }
                            </Text>
                            <Text style={[styles.fontGilroySemiBold, s.textWhite]}>{ song.book }</Text>
                        </View>
                        <View style={s.col4}>
                            <Text style={[styles.fontGilroySemiBold, s.textWhite]}>{ song.chapter }</Text>
                            <Text style={[styles.fontGilroySemiBold, s.textWhite]}>{ song.section }</Text>
                        </View>
                    </View>
                    <Text style={[s.h3, styles.fontGilroySemiBold, s.textWhite, s.textCenter, s.mt4, s.mb3]}>
                        { song.title }
                    </Text>
                    <View style={[{height: 10, width: vw100 - (portrait ? c.SPACERS[4] * 2 : c.SPACERS[5] * 3 + backgroundWidth)}]}>
                        <View style={[styles.songPlaySlider]}
                            onLayout={e => setTimeLengthVal(e.nativeEvent.layout.width)}
                            onTouchEnd={seekTime}
                        />
                        <View style={[styles.songPlayProgressSlider, {width: `${currentPosition}%`}]}
                            onTouchEnd={seekTime}
                        />
                        <View style={[styles.songPlayProgress, {left: `${currentPosition}%`}]} />
                    </View>
                    <View style={[s.flexRow, s.justifyContentCenter, s.alignItemsCenter, s.mt3]}>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 50, height: 20}]}>
                            <TouchableOpacity style={[{width: 30, height: 20}]} onPress={toggleShuffle}>
                                <Image source={shuffle ? shuffleActiveIcon : shuffleIcon} style={[s.w100, s.h100]} />
                            </TouchableOpacity>
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 60, height: 20}]}>
                            <ImageIcon source={prevIcon} height={20} onPress={prevSong} />
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 70, height: 60}]}>
                            <TouchableOpacity style={[{width: 60, height: 60}]} onPress={togglePlay}>
                                <Image source={pause ? playIcon : pauseIcon} style={[s.w100, s.h100]} />
                            </TouchableOpacity>
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 60, height: 20}]}>
                            <ImageIcon source={nextIcon} height={20} onPress={nextSong} />
                        </View>
                        <View style={[s.flexRow, s.justifyContentCenter, {width: 50, height: 20}]}>
                            <TouchableOpacity style={[{width: 40, height: 20}]} onPress={() => setRepeatVal((repeat + 1) % 3)}>
                                <Image source={!repeat && repeatIcon || repeat === 1 && repeatActiveIcon || repeatActiveOneIcon}
                                    style={[s.w100, s.h100]}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}