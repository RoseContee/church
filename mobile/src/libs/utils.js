import { useEffect, useState } from 'react'
import { Dimensions } from 'react-native'

export const sleep = async time => {
    return await new Promise(resolve => {
        setTimeout(resolve, time)
    })
}

export const timeFormat = number => {
    number = Math.floor(number)
    const second = ('0' + (number % 60)).slice(-2)
    number = Math.floor(number / 60)
    const minute = ('0' + (number % 60)).slice(-2)
    const hour = Math.floor(number / 60)
    return (hour ? `${hour}:` : '') + `${minute}:${second}`
}