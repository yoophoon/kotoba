import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { Box, Button, ButtonGroup, Chip, Divider, TextField } from '@mui/material';

const configData = await window.kotoba.getConfigData()

export default function UserManager() {

  const [selected, select] = React.useState(configData.user.current);
  const [entered, enter] = React.useState('');

  /** 选择用户 */
  const handleSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    select((event.target as HTMLInputElement).value);
  };
  /** 输入用户名 */
  const handleEnter = (event: React.ChangeEvent<HTMLInputElement>) => {
    enter((event.target as HTMLInputElement).value);
  };
  /** 切换用户 */
  const handleSwitch = ()=>{
    if(selected!=configData.user.current){
      configData.user.current = selected
      //TODO:
      window.kotoba.updateConfigData(configData)
      window.kotoba.relanuchApp()
    }
  }
  /** 修改用户名 */
  const handleRename = ()=>{
    if(entered!=selected && configData.user.users.includes(entered)){
      window.alert('已存在该用户，无法将选中用户修改为已存在用户名')
      return
    }
    // 处理是否重命名当前用户
    configData.user.current = selected ==configData.user.current? entered : configData.user.current
    // 处理重命名其他用户
    // 处理 config 文件中的数据
    configData.user.users.filter((user,index,array)=>{
      if(user!=selected)
        return true
      array[index] = entered
    })
    // 处理数据顶层目录信息    
    window.kotoba.updateConfigData(configData)
    window.kotoba.relanuchApp()
  }
  /** 新建用户 */
  const handleAdd = ()=>{
    if(configData.user.users.includes(entered)){
      window.alert('已存在该用户，请勿输入重复值！')
      return 
    }

    configData.user.current = entered
    configData.user.users.push(entered)
    //TODO:
    window.kotoba.updateConfigData(configData)
    window.kotoba.relanuchApp()
  }
  /** 删除用户 */
  const handleDelete = ()=>{
    if(selected!=entered){
      return
    }

    configData.user.users.filter((value,index,array)=>{
      if(value!=entered)
        return true
      array.splice(index,1)
    })

    if(!configData.user.users.includes(configData.user.current)){
      configData.user.current = configData.user.users.slice(-1)[0]
    }

    //TODO:
    window.kotoba.updateConfigData(configData)
    window.kotoba.relanuchApp()
  }


  return (<>
  <FormControl>
      <FormLabel id="demo-row-radio-buttons-group-label">已有用户</FormLabel>
      <RadioGroup
        row
        aria-labelledby="demo-row-radio-buttons-group-label"
        name="row-radio-buttons-group"
        value={selected}
        onChange={handleSelect}
        // value={configData.user.current}
      >
        {configData.user.users.map(user=>(<FormControlLabel key={user} value={user} control={<Radio />} label={user} checked={user==selected}></FormControlLabel>))}
      </RadioGroup>
    </FormControl>
    <Divider component="li" ><Chip label="小小分割线" size="small" /></Divider>
    <TextField fullWidth id="outlined-basic" label="输入用户名新建用户" helperText variant="outlined" sx={{mt:2,mb:2}} onChange={handleEnter}/>
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup variant="text" aria-label="Basic button group">
        <Button onClick={handleSwitch} title='选中目标用户后点击切换用户按钮'>切换用户</Button>
        <Button onClick={handleRename} title='修该选中用户的用户名，修改用户会重启 app'>修改用户</Button>
        <Button onClick={handleAdd} title='输入新建用户后点击新建用户按钮，新建用户会重启 app'>新建用户</Button>
        <Button onClick={handleDelete} title='输入并选中用户点击删除用户按钮，该操作会删除用户目录下的所有媒体文件及数据文件且无法撤销'>删除用户</Button>
      </ButtonGroup>
    </Box>
  </>
    
  );
  // const [value, setValue] = React.useState('female');

  // const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   setValue((event.target as HTMLInputElement).value);
  // };

  // return (
  //   <FormControl>
  //     <FormLabel id="demo-controlled-radio-buttons-group">Gender</FormLabel>
  //     <RadioGroup
  //       aria-labelledby="demo-controlled-radio-buttons-group"
  //       name="controlled-radio-buttons-group"
  //       value={value}
  //       onChange={handleChange}
  //     >
  //       <FormControlLabel value="female" control={<Radio />} label="Female" />
  //       <FormControlLabel value="male" control={<Radio />} label="Male" />
  //     </RadioGroup>
  //   </FormControl>
  // );
}