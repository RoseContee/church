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
            setting = arrToObj(await this.select({meta_key: key}), 'meta_key', 'meta_value')
            key.map(el => setting[el] = setting[el] || null)
        } else if (typeof key === 'string') {
            setting = ((await this.first({meta_key: key})) || {}).meta_value || value || null
        } else {
            setting = arrToObj(await this.select(), 'meta_key', 'meta_value')
        }
        return setting
    }
    async saveSetting(setting, value) {
        if (typeof setting === 'object') {
            for (const key in setting) {
                await this.updateOrCreate({meta_key: key}, {meta_value: setting[key]})
            }
        } else if (typeof setting === 'string') {
            await this.updateOrCreate({meta_key: setting}, {meta_value: value})
        }
    }
}

export default new Setting()