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

export const arrToObj = (arr, key, value) => {
    const obj = {}
    arr.map(el => {
        obj[el[key]] = el[value]
    })
    return obj
}

export const open_tag = '*=*=*=*=*='
export const close_tag = '=*=*=*=*=*'

const pregProcess = keyword => {
    const open_bracket = 'OPEN_BRACKET', close_bracket = 'CLOSE_BRACKET';
    keyword = keyword.replace(/\[/g, open_bracket)
    keyword = keyword.replace(/\]/g, close_bracket)
    keyword = keyword.replace(/\./g, '[.]')
    keyword = keyword.replace(/\|/g, '[|]')
    keyword = keyword.replace(/\^/g, '[\\^]')
    keyword = keyword.replace(/\$/g, '[$]')
    keyword = keyword.replace(/\+/g, '[+]')
    keyword = keyword.replace(/\*/g, '[*]')
    keyword = keyword.replace(/\?/g, '[?]')
    keyword = keyword.replace(/\{/g, '[{]')
    keyword = keyword.replace(/\}/g, '[}]')
    keyword = keyword.replace(new RegExp(open_bracket, 'g'), '[\\[]')
    keyword = keyword.replace(new RegExp(close_bracket, 'g'), '[]]')
    keyword = keyword.replace(/\s+/g,'\\s+')
    return keyword + '(\\s+|$)'
}

const highlightWord = (paragraph, key) => {
    let query = pregProcess(key), found = false
    paragraph = paragraph.replace(
        new RegExp(`^${query}|\\s+${query}`, 'mgi'),
        match => {
            found = true
            return ` ${open_tag}${match}${close_tag} `
        }
    )
    return {paragraph, found}
}

export const searchParagraph = (keyword, paragraph) => {
    keyword = keyword.replace(/\s+/g, ' ')
    let keywords = keyword.split(/\s+or\s+/gi), cond = 'or'
    if (keywords.length <= 1) {
        keywords = keyword.split(/\s+and\s+/gi), cond = 'and'
    }
    let array = [], found = 0, key
    for (let i = 0; i < keywords.length; i++) {
        if (array.includes(key = keywords[i].trim())) continue
        array.push(key)
        let temp = highlightWord(paragraph, key)
        if (temp.found && (paragraph = temp.paragraph)) {
            found++
            if (cond == 'or') break
            continue
        }
        if (key.includes('.')) {
            temp = highlightWord(paragraph, key.replace(/\./g, ''))
            if (temp.found && (paragraph = temp.paragraph)) {
                found++
                if (cond == 'or') break
                continue
            }
        } else {
            let exists = false
            key = key.replace(/(^St\s+|\s+St\s+)/gi, () => {
                exists = true
                return 'St. '
            })
            if (exists) {
                temp = highlightWord(paragraph, key)
                if (temp.found && (paragraph = temp.paragraph)) {
                    found++
                    if (cond == 'or') break
                    continue
                }
            }
        }
    }
    if ((cond == 'or' && found) || (cond == 'and' && found == array.length)) {
        return paragraph
    }
    return null
}

export const searchString = (string, searchString) => {
    return (string || '').toLowerCase().includes((searchString || '').toLowerCase())
}

export const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
    const paddingToBottom = 5
    return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
}

export const byteFormat = byte => {
    byte /= 1024
    if (byte < 1024) return `${Math.floor(byte)}KB`
    byte /= 1024
    if (byte < 1024) return `${Math.floor(byte)}MB`
    byte /= 1024
    return `${Math.floor(byte)}GB`
}