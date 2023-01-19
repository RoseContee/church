import Database from './base'

export class Video extends Database {
    constructor() {
        super()
        this.table = 'videos'
    }
}

export default new Video()