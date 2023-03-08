import { arrToObj } from '../libs/utils'
import Database from './base'

export class Setting extends Database {
    constructor() {
        super()
        this.table = 'settings'
    }
    async getSetting(key, value) {
        let setting
        if (Array.isArray(key)) {
            setting = arrToObj(await this.select({key: key}), 'key', 'value')
            key.map(el => setting[el] = setting[el] || null)
        } else if (typeof key === 'string') {
            setting = ((await this.first({key: key})) || {}).value || value || null
        } else {
            setting = arrToObj(await this.select(), 'key', 'value')
        }
        return setting
    }
    async saveSetting(setting, value) {
        if (typeof setting === 'object') {
            for (const key in setting) {
                await this.updateOrCreate({key: key}, {value: setting[key]})
            }
        } else if (typeof setting === 'string') {
            await this.updateOrCreate({key: setting}, {value: value})
        }
    }
}

export default new Setting()