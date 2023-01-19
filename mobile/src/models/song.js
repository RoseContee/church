import Database from './base'

export class Song extends Database {
    constructor() {
        super()
        this.table = 'songs'
    }
}

export default new Song()