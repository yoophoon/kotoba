import fs from 'fs'
import path from 'path'
// import { compare}

// 所有文件都会编译到 appRoot/dist-electron/ 文件夹
const appRoot = path.join(import.meta.dirname, '..')
const dataRoot = path.join(appRoot,'data')
const originalConfig:I_Config = JSON.parse(fs.readFileSync(path.join(dataRoot,'config.json'),'utf8'))

/**
 * 缓存configData，避免每次都从文件读取
 */
let configData = originalConfig
class Config {
  static getData(){
    return configData
  }
  
  static update(newConfig:I_Config){
    const configFile = path.join(newConfig.dir.appRoot, newConfig.dir.dataRoot, newConfig.file.configFile)
    fs.writeFileSync(configFile, JSON.stringify(newConfig),'utf8')
    checkUser(configData, newConfig)
    configData = newConfig
  }
}

function checkUser(oldConfig:I_Config, newConfig:I_Config ){
  console.log(newConfig,oldConfig)
  if (newConfig.user.users.length != oldConfig.user.users.length) {
    // 新建用户
    if (newConfig.user.users.length > oldConfig.user.users.length) {
      fs.mkdirSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, newConfig.user.users.splice(-1)[0]), {recursive: true})
    }
    // 删除用户
    else {
      for(let index = 0; index < oldConfig.user.users.length; index++){
        if(!newConfig.user.users.includes(oldConfig.user.users[index])){
          fs.rmSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, oldConfig.user.users[index]), {force: true,recursive: true})
        }
      }
    }
  } else {
    // users的位置是一致的
    for (let index = 0; index < newConfig.user.users.length; index++) {
      if(!oldConfig.user.users.includes(newConfig.user.users[index])){
        fs.renameSync(path.join(configData.dir.appRoot, configData.dir.dataRoot, oldConfig.user.users[index]),
                      path.join(configData.dir.appRoot, configData.dir.dataRoot, newConfig.user.users[index]))
        return
      }
    }
  }
}


export {Config, configData, }