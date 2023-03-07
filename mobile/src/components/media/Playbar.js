import React, { PureComponent } from 'react'
import {
    Animated,
    PanResponder,
    View,
} from 'react-native'
import { ViewPropTypes } from 'deprecated-react-native-prop-types'
import PropTypes from 'prop-types'

import styles from '../../libs/styles'

export default class Slider extends PureComponent {
    static propTypes = {
        style: ViewPropTypes.style,
        trackStyle: ViewPropTypes.style,
        thumbStyle: ViewPropTypes.style,
        minimumTrackTintColor: PropTypes.string,
        maximumTrackTintColor: PropTypes.string,
        video: PropTypes.bool,
        playablePosition: PropTypes.number,
        value: PropTypes.number,
        minimumValue: PropTypes.number,
        maximumValue: PropTypes.number,
        onChange: PropTypes.func,
    }

    static defaultProps = {
        minimumTrackTintColor: '#c8ac7a',
        maximumTrackTintColor: '#57585a',
        video: false,
        playablePosition: 0,
        value: 0,
        minimumValue: 0,
        maximumValue: 1
    }

    state = {
        containerSize: {width: 0, height: 0},
        trackSize: {width: 0, height: 0},
        thumbSize: {width: 0, height: 0},
        allMeasured: false,
        value: new Animated.Value(this.props.value),
        playablePosition: new Animated.Value(this.props.playablePosition)
    }

    _getCurrentValue = () => {
        return this.state.value.__getValue()
    }

    _setCurrentValue = value => {
        this.state.value.setValue(value)
    }

    componentDidMount() {
        this._panResponder = PanResponder.create({
            onStartShouldSetPanResponder: this.onStartShouldSetPanResponder,
            onMoveShouldSetPanResponder: this.onMoveShouldSetPanResponder,
            onPanResponderGrant: this.onPanResponderGrant,
            onPanResponderMove: this.onPanResponderMove,
            onPanResponderTerminationRequest: this.onPanResponderRequestEnd
        })
    }

    componentDidUpdate({ value, playablePosition }) {
        if (this.props.value !== value) {
            this._setCurrentValue(value)
        }
        if (this.props.playablePosition !== playablePosition) {
            this.state.playablePosition.setValue(playablePosition)
        }
    }

    onStartShouldSetPanResponder = () => {
        return true
    }

    onMoveShouldSetPanResponder() {
        return false
    }

    onPanResponderGrant = () => {
        this._previousLeft = this._getThumbLeft(this._getCurrentValue())
    }

    onPanResponderMove = (e, gestureState) => {
        const value = this._getValue(gestureState)
        this._setCurrentValue(value)
        this.props.onChange(value)
    }

    onPanResponderRequestEnd = () => {
        return false
    }

    onMeasure = (name, { nativeEvent: { layout: { width, height } }}) => {
        const size = {width: width, height: height},
            storeName = `_${name}`,
            currentSize = this[storeName]
        if (currentSize && width === currentSize.width && height === currentSize.height) {
            return
        }
        this[storeName] = size

        if (this._containerSize && this._trackSize && this._thumbSize) {
            this.setState({
                containerSize: this._containerSize,
                trackSize: this._trackSize,
                thumbSize: this._thumbSize,
                allMeasured: true,
            })
        }
    }

    _getThumbLeft = value => {
        return (value - this.props.minimumValue) / (this.props.maximumValue - this.props.minimumValue)
            * (this.state.containerSize.width - this.state.thumbSize.width)
    }

    _getValue = gestureState => {
        const length = this.state.containerSize.width - this.state.thumbSize.width,
            thumbLeft = this._previousLeft + gestureState.dx,
            ratio = thumbLeft / length
        return Math.max(this.props.minimumValue,
            Math.min(this.props.maximumValue,
                ratio * (this.props.maximumValue - this.props.minimumValue) + this.props.minimumValue
            )
        )
    }

    render() {
        const {
                props: { style, trackStyle, thumbStyle, minimumTrackTintColor, maximumTrackTintColor, minimumValue, maximumValue, video },
                state: { value, containerSize, trackSize, thumbSize, playablePosition, allMeasured }
            } = this,
            thumbLeft = value.interpolate({
                inputRange: [minimumValue, maximumValue],
                outputRange: [0, containerSize.width - thumbSize.width]
            }),
            minimuTrackLength = video ? playablePosition.interpolate({
                                            inputRange: [minimumValue, maximumValue],
                                            outputRange: [0, containerSize.width]
                                        })
                                : thumbLeft,
            minimumTrackStyle = {
                position: 'absolute',
                width: Animated.add(minimuTrackLength, video ? 0 : thumbSize.width / 2),
                backgroundColor: minimumTrackTintColor,
                ...(allMeasured ? {} : {opacity: 0})
            }

        return (
            <View style={[styles.playbarContainer, style]}
                onLayout={e => this.onMeasure('containerSize', e)}
            >
                <View renderToHardwareTextureAndroid={true}
                    style={[
                        styles.playbarTrack,
                        {backgroundColor: maximumTrackTintColor},
                        trackStyle
                    ]}
                    onLayout={e => this.onMeasure('trackSize', e)}
                />
                <Animated.View renderToHardwareTextureAndroid={true}
                    style={[styles.playbarTrack, trackStyle, minimumTrackStyle]}
                />
                <Animated.View renderToHardwareTextureAndroid={true}
                    style={[
                        styles.playbarThumb, thumbStyle,
                        {
                            transform: [
                                { translateX: thumbLeft },
                                { translateY: 0 }
                            ]
                        }
                    ]}
                    onLayout={e => this.onMeasure('thumbSize', e)}
                />
                <View renderToHardwareTextureAndroid={true}
                    style={[styles.playbarTouchArea]}
                    {...(this._panResponder ? this._panResponder.panHandlers : {})}
                />
            </View>
        )
    }
}
