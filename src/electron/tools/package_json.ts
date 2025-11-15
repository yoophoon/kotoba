import fs from 'fs'
import path from 'path'

const PACKAGE_JSON_PATH = path.join(import.meta.dirname, '..', 'package.json')
const PACKAGE_JSON:PackageJsonC = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH,'utf8'))

export { PACKAGE_JSON}