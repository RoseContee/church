import Database from './base'

export class Coloring extends Database {
    constructor() {
        super()
        this.table = 'colorings'
    }
}

export default new Coloring()