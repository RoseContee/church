import Database from './base'

export class Sermonette extends Database {
    constructor() {
        super()
        this.table = 'sermonettes'
    }
}

export default new Sermonette()